/* server/lib/oauth.mjs — 知乎 OAuth 登录（fetch 版，跨平台）
 * 移植自 hello-world-oauth 模板：去掉 macOS 专属的 /usr/bin/curl 与 /usr/bin/security 钥匙串，
 * 改为 Node 内置 fetch + 环境变量取密钥；其余协议与安全约束逐条保留。
 *
 * 三密钥职责（严禁混用）：
 *   · App ID（oauthConfig.appId）= 公开标识，写 config，可入前端；
 *   · OAuth App Key（ZHIHU_OAUTH_APP_KEY）= 后端换 token 用，绝不作请求头、绝不下发前端；
 *   · Access Secret（ZHIHU_ACCESS_SECRET）= 开放平台鉴权，作 `Authorization: Bearer`。
 * 诊断信息只出 SHA-256 前缀 + 长度（掩码），永不回显明文。
 * token 仅存服务端会话内存，前端只见「是否已登录 + 公开 profile」。
 */
import { createHash, randomBytes, timingSafeEqual } from 'node:crypto';

export const userInterfaces = [
  ['contents', "My creation.", '/api/v1/user/contents'],
  ['followees', "My concern.", '/api/v1/user/followees'],
  ['favlists', " Collection Folder", '/api/v1/user/favlists'],
  ['favlist_contents', " Collection Contents", '/api/v1/user/favlist_contents'],
  ['collections', " Recent Collections", '/api/v1/user/collections'],
].map(([id, name, endpoint]) => ({ id, name, endpoint }));

// 凭证/URL 注入护栏：拒回车换行引号反斜杠
function safe(value) {
  if (!value || /[\r\n"\\]/.test(value)) throw new Error("The certificate format is invalid");
  return value;
}
function fingerprint(value) {
  return value ? createHash('sha256').update(value).digest('hex').slice(0, 12) : null;
}
function payloadError(payload, fallback) {
  const data = payload?.data ?? payload?.Data;
  const message = typeof data === 'string' ? data : data?.message || payload?.message || payload?.Message || fallback;
  const error = new Error(String(message).slice(0, 200));
  error.code = payload?.code ?? payload?.Code ?? 'OAUTH_FAILED';
  return error;
}
function cookieId(request) {
  const value = (request.headers.cookie || '').split(';').map((item) => item.trim())
    .find((item) => item.startsWith('zhihu_hackathon_session='));
  return value ? decodeURIComponent(value.slice(value.indexOf('=') + 1)) : null;
}
function equal(left, right) {
  const a = Buffer.from(String(left || ''));
  const b = Buffer.from(String(right || ''));
  return a.length === b.length && timingSafeEqual(a, b);
}
function firstItem(payload) {
  return Array.isArray(payload?.Data?.Items) ? payload.Data.Items[0] || null : null;
}

// ---- fetch 版：POST 表单换 token ----
async function postForm(url, form, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs || 20000);
  try {
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded', Accept: 'application/json' },
      body: form,
      signal: controller.signal,
    });
    const text = await res.text();
    try { return JSON.parse(text); }
    catch { throw new Error(" Knowing that the open platform returned the unresolved response."); }
  } catch (e) {
    if (e.name === 'AbortError') throw new Error(" Knowing that open platform requests are running out of time");
    throw e;
  } finally { clearTimeout(timer); }
}

// ---- fetch 版：GET 用户数据（三头，App Key 绝不入头）----
async function getUser(accessSecret, oauthToken, url, timeoutMs) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs || 30000);
  try {
    const res = await fetch(url, {
      method: 'GET',
      headers: {
        Authorization: `Bearer ${safe(accessSecret)}`,
        'X-OAuth-Token': safe(oauthToken),
        'X-Request-Timestamp': String(Math.floor(Date.now() / 1000)),
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      signal: controller.signal,
    });
    const text = await res.text();
    try { return JSON.parse(text); }
    catch { throw new Error(" Knowing that the open platform returned the unresolved response."); }
  } catch (e) {
    if (e.name === 'AbortError') throw new Error(" User data request timed out");
    throw e;
  } finally { clearTimeout(timer); }
}

export function createOAuth(config) {
  const sessions = new Map();
  const oauthConfig = config.oauth || {};

  function session(request, response) {
    let id = cookieId(request);
    let current = id ? sessions.get(id) : null;
    if (!current) {
      id = randomBytes(24).toString('base64url');
      current = { id, state: null, token: null, expiresAt: null, profile: null, stateVerified: null, error: null, debug: null };
      sessions.set(id, current);
      response.setHeader('Set-Cookie', `zhihu_hackathon_session=${id}; HttpOnly; SameSite=Lax; Path=/; Max-Age=28800`);
    }
    return current;
  }

  // 只从环境变量取密钥（向后兼容旧名 ZHIHU_APP_KEY / ZHIHU_APP_SECRET / ZHIHU_ACCESS_TOKEN）
  function credentialDetails() {
    // OAuth 端点基地址：可在 .env 用 ZHIHU_OAUTH_API_BASE_URL 覆盖（官方默认 openapi.zhihu.com）
    const OAUTH_BASE = String(process.env.ZHIHU_OAUTH_API_BASE_URL || 'https://openapi.zhihu.com').replace(/\/$/, '');
    const appKey = process.env.ZHIHU_OAUTH_APP_KEY || process.env.ZHIHU_APP_KEY || '';
    const accessSecret = process.env.ZHIHU_ACCESS_SECRET || process.env.ZHIHU_APP_SECRET || '';
    const appKeySrc = process.env.ZHIHU_OAUTH_APP_KEY ? 'env:ZHIHU_OAUTH_APP_KEY'
      : process.env.ZHIHU_APP_KEY ? "env: ZHIHU_APP_KEY (compatible with old name)" : 'missing';
    const secretSrc = process.env.ZHIHU_ACCESS_SECRET ? 'env:ZHIHU_ACCESS_SECRET'
      : process.env.ZHIHU_APP_SECRET ? "env: ZHIHU_APP_SECRET" : 'missing';
    return {
      appKey,
      accessSecret,
      diagnostics: {
        appKey: { source: appKeySrc, configured: Boolean(appKey), length: appKey.length, sha256Prefix: fingerprint(appKey) },
        accessSecret: { source: secretSrc, configured: Boolean(accessSecret), length: accessSecret.length, sha256Prefix: fingerprint(accessSecret) },
      },
    };
  }
  function credentials() {
    const { appKey, accessSecret } = credentialDetails();
    return { appKey, accessSecret };
  }

  // 三密钥隔离守卫（掩码诊断，不泄明文）
  function credentialWarnings(diagnostics) {
    const warnings = [];
    if (diagnostics.appKey.configured && diagnostics.appKey.length <= 8)
      warnings.push({ code: 'APP_KEY_TOO_SHORT', message: "ZHIHU_OAUTH_APP_KEY looks too short, please confirm that it is not filled in as App ID." });
    if (diagnostics.appKey.configured && oauthConfig.appId &&
        diagnostics.appKey.sha256Prefix === fingerprint(String(oauthConfig.appId)))
      warnings.push({ code: 'APP_ID_USED_AS_APP_KEY', message: "The OAuth app_key seems to be the same as App ID." });
    if (diagnostics.appKey.configured && diagnostics.accessSecret.configured &&
        diagnostics.appKey.sha256Prefix === diagnostics.accessSecret.sha256Prefix)
      warnings.push({ code: 'APP_KEY_USED_AS_ACCESS_SECRET', message: "Zhihu_ACCESS_SECRET appears to be the same as Oouth App Key." });
    return warnings;
  }

  function exchangeDebug(code, diagnostics) {
    return {
      stage: 'callback_received',
      codeReceived: Boolean(code),
      codeLength: String(code || '').length,
      tokenExchange: {
        url: `${OAUTH_BASE}/access_token`, method: 'POST',
        contentType: 'application/x-www-form-urlencoded',
        appId: oauthConfig.appId, appKeySource: diagnostics.appKey.source,
        appKeyLength: diagnostics.appKey.length, appKeySha256Prefix: diagnostics.appKey.sha256Prefix,
        grantType: 'authorization_code', redirectUri: oauthConfig.redirectUri, codeField: 'code',
      },
      accessSecret: diagnostics.accessSecret,
      credentialWarnings: credentialWarnings(diagnostics),
    };
  }

  function status(request, response) {
    const current = session(request, response);
    const { appKey, accessSecret, diagnostics } = credentialDetails();
    if (current.expiresAt && current.expiresAt <= Date.now()) {
      current.token = null; current.profile = null;
      current.error = { code: 'TOKEN_EXPIRED', message: " Could not close temporary folder: %s" };
    }
    return {
      enabled: Boolean(oauthConfig.enabled),
      configured: Boolean(appKey && accessSecret && oauthConfig.redirectUri),
      callbackConfigured: Boolean(oauthConfig.redirectUri),
      authorized: Boolean(current.token),
      loggedIn: Boolean(current.token),
      appId: oauthConfig.appId,
      redirectUri: oauthConfig.redirectUri,
      name: current.profile?.name || null,
      profile: current.profile,
      stateVerified: current.stateVerified,
      expiresAt: current.expiresAt ? new Date(current.expiresAt).toISOString() : null,
      error: current.error,
      debug: current.debug,
      credentialDiagnostics: diagnostics,
      credentialWarnings: credentialWarnings(diagnostics),
      interfaces: userInterfaces,
    };
  }

  function start(request, response) {
    const current = session(request, response);
    if (!oauthConfig.redirectUri)
      throw Object.assign(new Error(" Local address cannot complete the login. Please deploy the application and configure the public network return address."), { code: 'DEPLOYMENT_REQUIRED' });
    const { appKey } = credentials();
    if (!appKey) throw Object.assign(new Error(" Outlook app_key not configured"), { code: 'APP_KEY_REQUIRED' });
    current.state = randomBytes(24).toString('base64url');
    current.error = null;
    const url = new URL(`${OAUTH_BASE}/authorize`);
    url.searchParams.set('redirect_uri', oauthConfig.redirectUri);
    url.searchParams.set('app_id', oauthConfig.appId);
    url.searchParams.set('response_type', 'code');
    url.searchParams.set('state', current.state);
    return url.toString();
  }

  async function callback(request, response, url) {
    const current = session(request, response);
    // 真实回调用 authorization_code；缺失回退 code
    const code = url.searchParams.get('authorization_code') || url.searchParams.get('code');
    const returnedState = url.searchParams.get('state');
    const details = credentialDetails();
    current.debug = exchangeDebug(code, details.diagnostics);
    if (!code) throw Object.assign(new Error(" Callback Missing"), { code: 'CODE_MISSING' });
    // state 可能被知乎省略：仅当返回了 state 才校验（无 state 时不保证 CSRF，计划书已说明）
    if (returnedState && !equal(returnedState, current.state))
      throw Object.assign(new Error(" state verification failed"), { code: 'STATE_MISMATCH' });
    const { appKey, accessSecret } = details;
    if (!appKey || !accessSecret) throw new Error(" Backend voucher configuration incomplete");
    current.debug.stage = 'token_exchange_started';
    const form = new URLSearchParams({
      app_id: oauthConfig.appId,
      app_key: safe(appKey),
      grant_type: 'authorization_code',
      redirect_uri: oauthConfig.redirectUri,
      code: safe(code),
    }).toString();
    const payload = await postForm(`${OAUTH_BASE}/access_token`, form, 20000);
    const token = payload?.access_token || payload?.data?.access_token || payload?.Data?.access_token;
    if (!token) throw payloadError(payload, " Unacquired");
    const expiresIn = Number(payload?.expires_in ?? payload?.data?.expires_in ?? payload?.Data?.expires_in);
    current.debug.stage = 'token_exchange_succeeded';
    current.debug.tokenReceived = Boolean(token);
    current.debug.expiresIn = Number.isFinite(expiresIn) ? expiresIn : null;
    current.token = token;
    current.expiresAt = Number.isFinite(expiresIn) ? Date.now() + expiresIn * 1000 : null;
    current.stateVerified = Boolean(returnedState);
    current.state = null;
    current.error = null;

    // 拉公开 profile（best-effort，失败不阻断登录）
    try {
      current.debug.stage = 'profile_fetch_started';
      const profilePayload = await getUser(accessSecret, token, `${OAUTH_BASE}/user`, 30000);
      const source = profilePayload?.data || profilePayload?.Data || profilePayload?.user || null;
      if (source && typeof source === 'object') {
        current.profile = {
          name: source.name || source.Fullname || source.fullname || null,
          avatarUrl: source.avatar_url || source.AvatarUrl || null,
          headline: source.headline || source.Headline || null,
          url: source.url || source.Url || null,
        };
      }
      current.debug.profileFetched = Boolean(current.profile);
    } catch { current.profile = null; current.debug.profileFetched = false; }
    current.debug.stage = 'authorized';
  }

  async function runAll(request, response) {
    const current = session(request, response);
    if (!current.token) throw Object.assign(new Error(" Please complete the approval of the account."), { code: 'LOGIN_REQUIRED' });
    const { accessSecret } = credentials();
    if (!accessSecret) throw new Error(" Open Platform Access Secret not configured");
    const context = {};
    const results = [];
    for (const definition of userInterfaces) {
      let query = { Limit: '1' };
      if (definition.id === 'contents') query = { ...query, ContentType: 'all', Offset: '0', SortField: 'ts', SortOrder: 'desc' };
      if (definition.id === 'followees') query.Offset = '0';
      if (definition.id === 'favlist_contents') {
        if (!context.favlistToken) { results.push({ ...definition, status: 'empty', item: null, message: "The account number does not have a collection folder that can be used for testing." }); continue; }
        query = { ...query, FavlistUrlToken: String(context.favlistToken), Offset: '0' };
      }
      try {
        const payload = await getUser(accessSecret, current.token,
          `https://developer.zhihu.com${definition.endpoint}?${new URLSearchParams(query)}`, 30000);
        if (payload?.Code !== 0) throw payloadError(payload, " User data interface failed");
        const item = firstItem(payload);
        if (definition.id === 'favlists' && item?.UrlToken) context.favlistToken = item.UrlToken;
        results.push({ ...definition, status: item ? 'success' : 'empty', item, message: item ? null : "The interface was successful without data." });
      } catch (error) {
        results.push({ ...definition, status: 'error', item: null, message: error.message });
      }
    }
    return results;
  }

  function logout(request, response) {
    const current = session(request, response);
    current.token = null; current.expiresAt = null; current.profile = null;
    current.state = null; current.stateVerified = null; current.error = null; current.debug = null;
  }

  function record(request, response, error) {
    const current = session(request, response);
    if (current.debug) current.debug.failedStage = current.debug.stage;
    current.error = { code: String(error.code || 'OAUTH_FAILED'), message: String(error.message).slice(0, 200) };
  }

  return { status, start, callback, runAll, logout, record, credentialDetails, credentialWarnings };
}
