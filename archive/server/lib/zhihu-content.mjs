/* server/lib/zhihu-content.mjs — 知乎黑客松内容 API 客户端
 * 适用活动：zhihu_hackathon_2026_p2；base = https://api.zhihu.com/km-indep-home/hackathon/v2
 * 赛事内容端点：story/list、story/{work_id}、knowledge/list、knowledge/{work_id}
 * 站内搜索端点：developer.zhihu.com/api/v1/content/zhihu_search（Access Secret）
 *   · story 与 knowledge 的详情路径分开，绝不混用 ID / 详情路径。
 *   · 赛事内容接口无需密钥；站内搜索仅由后端携带 ZHIHU_ACCESS_SECRET 调用。
 *   · 只发 Accept: application/json。
 *
 * 计量接口纪律（逐条落地）：
 *   · 应用层缓存 + 请求去重（并发同 key 只打一次）+ 每日配额（超额熔断）。
 *   · 校验 work_id：非空单行，拒 / ? # 及 CR/LF；URL 路径编码。
 *   · 只访问 api.zhihu.com；透传真实 HTTP 状态；失败不循环重试。
 *   · 容忍字段缺失、保留未识别字段、绝不伪造正文；保留 author/source 署名。
 *   · 限制读取/输出长度，尊重版权与社区安全；仅赛事期可用。
 */

// 内容 API 基地址：可在 .env 用 ZHIHU_API_BASE_URL 覆盖（官方默认如下；换版本/代理/联调 mock 时改环境变量即可）
const BASE = String(process.env.ZHIHU_API_BASE_URL || 'https://api.zhihu.com/km-indep-home/hackathon/v2').replace(/\/$/, '');
const DEFAULT_TTL_MS = 10 * 60 * 1000;   // 列表/详情缓存 10 分钟
const DEFAULT_DAILY_QUOTA = 800;         // 每日请求上限（保守，防批量高频）
const MAX_CONTENT_CHARS = 60000;         // 详情正文读取上限（限制输出长度）
const REQUEST_TIMEOUT_MS = 20000;

// work_id 护栏：非空、单行、无 / ? # 与 CR/LF
function validateWorkId(workId) {
  const value = String(workId ?? '').trim();
  if (!value) throw Object.assign(new Error(" Work_id cannot be empty"), { code: 'WORK_ID_INVALID' });
  if (/[\r\n\/?#]/.test(value)) throw Object.assign(new Error(" Work_id contains illegal characters"), { code: 'WORK_ID_INVALID' });
  return value;
}

function clip(value, max) {
  if (typeof value !== 'string') return value;
  return value.length > max ? value.slice(0, max) : value;
}

// 只保留会用到的字段但保留原始对象引用不改写：这里做「浅拷贝 + 已知字段规整」，未识别字段一并透传。
function normalizeListItem(item) {
  if (!item || typeof item !== 'object') return item;
  return {
    ...item, // 保留未识别字段
    work_id: item.work_id ?? item.workId ?? null,
    title: item.title ?? null,
    artwork: item.artwork ?? null,
    tab_artwork: item.tab_artwork ?? null,
    description: item.description ?? null,
    labels: Array.isArray(item.labels) ? item.labels : [],
  };
}
function normalizeDetail(payload) {
  if (!payload || typeof payload !== 'object') return payload;
  return {
    ...payload, // 保留未识别字段
    work_id: payload.work_id ?? payload.workId ?? null,
    chapter_name: payload.chapter_name ?? null,
    author_avatar: payload.author_avatar ?? null,
    author_name: payload.author_name ?? null,          // 署名，务必保留
    labels: Array.isArray(payload.labels) ? payload.labels : [],
    introduction: payload.introduction ?? null,
    content: clip(payload.content ?? null, MAX_CONTENT_CHARS), // 限制输出长度
  };
}

// 官方站内搜索结果与赛事故事库字段不同，这里统一成首页可消费的素材卡片。
function normalizeSearchItem(item) {
  if (!item || typeof item !== 'object') return item;
  return {
    ...item,
    work_id: item.ContentID ?? item.content_id ?? item.contentId ?? null,
    title: item.Title ?? item.title ?? null,
    description: item.ContentText ?? item.content_text ?? item.description ?? '',
    artwork: item.AuthorAvatar ?? item.author_avatar ?? '',
    tab_artwork: item.AuthorAvatar ?? item.author_avatar ?? '',
    author_name: item.AuthorName ?? item.author_name ?? "I know the author.",
    source_url: item.Url ?? item.url ?? '',
    content_type: item.ContentType ?? item.content_type ?? 'Content',
    source_type: 'zhihu-search',
    labels: [],
  };
}

export function createZhihuContent(options = {}) {
  const ttlMs = options.ttlMs || DEFAULT_TTL_MS;
  const dailyQuota = options.dailyQuota || DEFAULT_DAILY_QUOTA;
  const cache = new Map();      // key -> { value, expiresAt }
  const inflight = new Map();   // key -> Promise（并发去重）
  let quotaDay = new Date().toISOString().slice(0, 10);
  let quotaUsed = 0;

  function quotaState() {
    const today = new Date().toISOString().slice(0, 10);
    if (today !== quotaDay) { quotaDay = today; quotaUsed = 0; }
    return { day: quotaDay, used: quotaUsed, limit: dailyQuota, remaining: Math.max(0, dailyQuota - quotaUsed) };
  }

  function getCached(key) {
    const hit = cache.get(key);
    if (hit && hit.expiresAt > Date.now()) return hit.value;
    if (hit) cache.delete(key);
    return null;
  }

  // 单次真实请求（无重试）；透传真实 HTTP 状态。
  async function rawFetch(path) {
    const url = `${BASE}${path}`;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    let res;
    try {
      res = await fetch(url, { method: 'GET', headers: { Accept: 'application/json' }, signal: controller.signal });
    } catch (e) {
      if (e.name === 'AbortError') throw Object.assign(new Error(" Timeout for content interface requests"), { code: 'UPSTREAM_TIMEOUT', status: 504 });
      throw Object.assign(new Error(" Knowledge of content interface network error"), { code: 'UPSTREAM_UNREACHABLE', status: 502 });
    } finally { clearTimeout(timer); }

    const text = await res.text();
    if (!res.ok) {
      // 透传真实 HTTP 状态，错误信息安全收窄
      throw Object.assign(new Error(` Knowing Content Interface returns HTTP ${res.status}`), {
        code: 'UPSTREAM_HTTP_ERROR', status: res.status,
        detail: clip(text, 300),
      });
    }
    try { return JSON.parse(text); }
    catch { throw Object.assign(new Error(" Knowing the content interface returns an unresolved response"), { code: 'UPSTREAM_BAD_JSON', status: 502 }); }
  }

  // 缓存 + 去重 + 配额包裹
  async function cachedFetch(key, path) {
    const cached = getCached(key);
    if (cached) return { data: cached, cache: 'hit', quota: quotaState() };

    if (inflight.has(key)) {
      const data = await inflight.get(key);
      return { data, cache: 'coalesced', quota: quotaState() };
    }

    const state = quotaState();
    if (state.remaining <= 0)
      throw Object.assign(new Error("The content interface quota has been exhausted today, so please try again tomorrow."), { code: 'QUOTA_EXCEEDED', status: 429 });

    const promise = (async () => {
      const raw = await rawFetch(path);
      quotaUsed += 1;
      return raw;
    })();
    inflight.set(key, promise);
    try {
      const raw = await promise;
      return { raw };
    } finally {
      inflight.delete(key);
    }
  }

  function store(key, value) {
    cache.set(key, { value, expiresAt: Date.now() + ttlMs });
    return value;
  }

  async function storyList(query = '') {
    const keyword = String(query || '').trim().slice(0, 80);
    // 官方列表接口在部分活动环境会忽略 keyword，因此统一先取列表，再做本地兼容筛选。
    const key = 'story:list:all';
    const result = await cachedFetch(key, '/story/list');
    const allItems = result.data || (Array.isArray(result.raw) ? result.raw : []).map(normalizeListItem);
    const items = keyword
      ? allItems.filter((item) => {
        const haystack = [
          item.title,
          item.description,
          item.introduction,
          ...(Array.isArray(item.labels) ? item.labels : []),
        ].filter(Boolean).join(' ').toLowerCase();
        return haystack.includes(keyword.toLowerCase());
      })
      : allItems;
    store(key, allItems);
    return { items, cache: 'miss', quota: quotaState(), filtered: Boolean(keyword), total: allItems.length };
  }

  // 知乎站内搜索需要 Access Secret；与无鉴权的赛事故事库接口分开，避免误把固定素材当搜索结果。
  async function searchList(query = '') {
    const keyword = String(query || '').trim().slice(0, 100);
    if (!keyword) throw Object.assign(new Error("You can't search for a keyword."), { code: 'SEARCH_QUERY_REQUIRED', status: 400 });
    const secret = process.env.ZHIHU_ACCESS_SECRET || process.env.ZHIHU_APP_SECRET || '';
    if (!secret) throw Object.assign(new Error(" Knowing that site search requires configuration of ZHIHU_ACCESS_SECRET"), { code: 'SEARCH_AUTH_REQUIRED', status: 503 });
    const key = `zhihu:search:${keyword}`;
    const cached = getCached(key);
    if (cached) return { items: cached, cache: 'hit', quota: quotaState(), source: 'zhihu-search' };
    if (inflight.has(key)) {
      const items = await inflight.get(key);
      return { items, cache: 'coalesced', quota: quotaState(), source: 'zhihu-search' };
    }
    const state = quotaState();
    if (state.remaining <= 0)
      throw Object.assign(new Error("The content interface quota has been exhausted today, so please try again tomorrow."), { code: 'QUOTA_EXCEEDED', status: 429 });
    const promise = (async () => {
      const searchBase = String(process.env.ZHIHU_SEARCH_API_BASE_URL || 'https://developer.zhihu.com/api/v1/content/zhihu_search').replace(/\/$/, '');
      const url = `${searchBase}?Query=${encodeURIComponent(keyword)}&Count=10`;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
      try {
        const response = await fetch(url, {
          method: 'GET',
          headers: {
            Authorization: `Bearer ${secret}`,
            'X-Request-Timestamp': String(Math.floor(Date.now() / 1000)),
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          signal: controller.signal,
        });
        const text = await response.text();
        let payload;
        try { payload = JSON.parse(text); } catch { throw Object.assign(new Error(" Knowing that the search interface returned undecipherable responses"), { code: 'SEARCH_BAD_JSON', status: 502 }); }
        const code = payload?.Code ?? payload?.code ?? 0;
        if (!response.ok || (code !== 0 && code !== '0')) {
          throw Object.assign(new Error(` Knowing search interface returns HTTP ${response.status || 502}`), { code: 'SEARCH_UPSTREAM_ERROR', status: response.status || 502, detail: clip(text, 300) });
        }
        quotaUsed += 1;
        const data = payload?.Data ?? payload?.data ?? payload;
        return (Array.isArray(data?.Items) ? data.Items : Array.isArray(data?.items) ? data.items : []).map(normalizeSearchItem);
      } catch (error) {
        if (error.name === 'AbortError') throw Object.assign(new Error(" Knowing that search interface requests timed out"), { code: 'SEARCH_TIMEOUT', status: 504 });
        throw error;
      } finally { clearTimeout(timer); }
    })();
    inflight.set(key, promise);
    try {
      const items = await promise;
      store(key, items);
      return { items, cache: 'miss', quota: quotaState(), source: 'zhihu-search' };
    } finally { inflight.delete(key); }
  }

  async function storyDetail(workId) {
    const id = validateWorkId(workId);
    const key = `story:detail:${id}`;
    const result = await cachedFetch(key, `/story/${encodeURIComponent(id)}`);
    if (result.data) return { detail: result.data, cache: result.cache, quota: result.quota };
    const detail = normalizeDetail(result.raw);
    store(key, detail);
    return { detail, cache: 'miss', quota: quotaState() };
  }

  async function knowledgeList() {
    const key = 'knowledge:list';
    const result = await cachedFetch(key, '/knowledge/list');
    if (result.data) return { items: result.data, cache: result.cache, quota: result.quota };
    const items = (Array.isArray(result.raw) ? result.raw : []).map(normalizeListItem);
    store(key, items);
    return { items, cache: 'miss', quota: quotaState() };
  }

  async function knowledgeDetail(workId) {
    const id = validateWorkId(workId);
    const key = `knowledge:detail:${id}`;
    const result = await cachedFetch(key, `/knowledge/${encodeURIComponent(id)}`);
    if (result.data) return { detail: result.data, cache: result.cache, quota: result.quota };
    const detail = normalizeDetail(result.raw);
    store(key, detail);
    return { detail, cache: 'miss', quota: quotaState() };
  }

  function diagnostics() {
    return { base: BASE, ttlMs, quota: quotaState(), cacheEntries: cache.size };
  }

  return { storyList, searchList, storyDetail, knowledgeList, knowledgeDetail, diagnostics, validateWorkId };
}
