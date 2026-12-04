/* server/app.mjs — 案卷馆 BFF（唯一持密钥方）
 * 扩展自 hello-world-oauth 模板：Node http（零依赖），认 PORT/HOST。
 * 路由：
 *   GET  /api/health                 健康检查
 *   GET  /api/database/status         数据库连通性（不含凭据）
 *   GET  /api/oauth/status           登录态 + 掩码诊断
 *   GET  /api/oauth/start            302 跳知乎 authorize
 *   GET  /auth/callback              OAuth 回调 → /?oauth=success|error
 *   POST /api/oauth/run-all          拉取用户数据（best-effort）
 *   POST /api/oauth/logout           退出登录
 *   GET  /api/cases                  预烘焙 + 已生成关卡清单
 *   GET  /api/zhihu/search           知乎站内搜索（后端鉴权，缓存/去重/配额）
 *   GET  /api/zhihu/story/list       知乎赛事故事列表（无鉴权，缓存/去重/配额）
 *   GET  /api/zhihu/story/:work_id   故事详情
 *   GET  /api/zhihu/knowledge/list   知识列表
 *   GET  /api/zhihu/knowledge/:id    知识详情
 *   POST /api/generate               选文/上传 → 分阶段提取原文场面、图谱与互动章节并持久化
 *   DELETE /api/cases/:slug           删除当前访客自己的生成案件及其图片
 * 静态：其余路径从 build/app 提供（含 index.html / play.html / cases/*.json）。
 * 安全：密钥只在后端；响应头 no-store + CSP；前端只见掩码诊断。
 */
import { randomBytes } from 'node:crypto';
import { readFile, stat } from 'node:fs/promises';
import { existsSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { writeFile, unlink } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createOAuth } from './lib/oauth.mjs';
import { createZhihuContent } from './lib/zhihu-content.mjs';
import { createDatabase } from './lib/database.mjs';
import { createLocalDatabase } from './lib/local-database.mjs';
import { createVisitor } from './lib/visitor.mjs';
import { generateImage, imageReady } from './lib/image-generator.mjs';
import { act, samplingOptions } from './lib/agent.mjs';
import { previewArticle } from '../scripts/generate-case.mjs';
import { getStats, addRecords } from './lib/stats.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const PUBLIC_DIR = path.join(ROOT, 'build', 'app');
const CASES_DIR = path.join(PUBLIC_DIR, 'cases');
const GENERATOR = path.join(ROOT, 'scripts', 'generate-case.mjs');

// ---- 极简 .env 载入（零依赖，不覆盖已存在的环境变量）----
function loadDotEnv() {
  const envPath = path.join(ROOT, '.env');
  if (!existsSync(envPath)) return;
  const text = readFileSync(envPath, 'utf8');
  for (const line of text.split(/\r?\n/)) {
    const m = /^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/.exec(line);
    if (!m) continue;
    const key = m[1];
    let value = m[2];
    if (/^".*"$/.test(value) || /^'.*'$/.test(value)) value = value.slice(1, -1);
    if (process.env[key] === undefined) process.env[key] = value;
  }
}
loadDotEnv();

// ---- 配置（无密钥）----
function loadConfig() {
  const configPath = path.join(ROOT, 'hackathon.config.json');
  const fallback = { projectName: 'The Case Archive', oauth: {} };
  if (!existsSync(configPath)) return fallback;
  try { return { ...fallback, ...JSON.parse(readFileSync(configPath, 'utf8')) }; }
  catch { return fallback; }
}
const config = loadConfig();
const oauth = createOAuth(config);
const content = createZhihuContent();
const dataRoot = path.resolve(process.env.ARCHIVE_DATA_DIR || path.join(ROOT, 'server', 'data', 'local'));
const useDatabase = Boolean(process.env.DB_HOST && process.env.DB_USER && process.env.DB_PASSWORD && process.env.DB_NAME);
const database = useDatabase ? createDatabase() : createLocalDatabase(path.join(dataRoot, 'visitors'));
function sessionSecret() {
  if (process.env.ANJUANGUAN_SESSION_SECRET) return process.env.ANJUANGUAN_SESSION_SECRET;
  mkdirSync(dataRoot, { recursive: true, mode: 0o700 });
  const file = path.join(dataRoot, 'visitor-secret');
  // 首次启动独占创建密钥；重启后仍能校验访客 Cookie。
  try { writeFileSync(file, randomBytes(32).toString('hex'), { flag: 'wx', mode: 0o600 }); }
  catch (error) { if (error.code !== 'EEXIST') throw error; }
  return readFileSync(file, 'utf8');
}
const visitor = createVisitor({ ANJUANGUAN_SESSION_SECRET: sessionSecret() });
// 多人演示房间：首版使用内存状态，避免引入数据库依赖；重启服务即清空房间。
const rooms = new Map();
// 小说生成会连续调用多个模型阶段；串行执行以避免供应商并发限流和临时文件互相覆盖。
let activeGeneration = null;

// ---- 响应助手 ----
function headers(extra) {
  return {
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff',
    'Referrer-Policy': 'no-referrer',
    'Content-Security-Policy':
      "default-src 'self'; img-src 'self' https: data:; style-src 'self' 'unsafe-inline'; " +
      "script-src 'self'; connect-src 'self'; base-uri 'none'; frame-ancestors 'none'",
    ...extra,
  };
}
function sendJson(res, status, body, extra) {
  res.writeHead(status, headers({ 'Content-Type': 'application/json; charset=utf-8', ...extra }));
  res.end(JSON.stringify(body));
}
function sendError(res, status, code, message) {
  sendJson(res, status, { ok: false, error: { code, message: String(message).slice(0, 200) } });
}
async function readBody(req, limit = 2 * 1024 * 1024) {
  return new Promise((resolve, reject) => {
    let size = 0; const chunks = [];
    req.on('data', (c) => {
      size += c.length;
      if (size > limit) { reject(Object.assign(new Error("The request is too big."), { code: 'PAYLOAD_TOO_LARGE' })); req.destroy(); return; }
      chunks.push(c);
    });
    req.on('end', () => resolve(Buffer.concat(chunks).toString('utf8')));
    req.on('error', reject);
  });
}

// PDF 只在服务端转成纯文本，前端永远不把二进制文件当 UTF-8 小说内容读取。
async function runTextExtractor(command, args) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { stdio: ['ignore', 'pipe', 'pipe'] });
    let output = ''; let error = '';
    child.stdout.setEncoding('utf8'); child.stderr.setEncoding('utf8');
    child.stdout.on('data', (chunk) => { output += chunk; });
    child.stderr.on('data', (chunk) => { error += chunk; });
    child.on('error', reject);
    child.on('close', (code) => {
      if (code === 0) return resolve(output);
      reject(new Error((error || " PDF Text Ripping Failed").trim().slice(0, 240)));
    });
  });
}

async function extractPdfText(bytes) {
  if (!Buffer.isBuffer(bytes) || bytes.length < 5 || bytes.subarray(0, 5).toString('ascii') !== '%PDF-') {
    throw Object.assign(new Error(" Uploading files is not a valid PDF."), { code: 'PDF_INVALID', status: 400 });
  }
  if (bytes.length > 8 * 1024 * 1024) {
    throw Object.assign(new Error(" PDF over 8MB, please unseparate and upload the chapter."), { code: 'PDF_TOO_LARGE', status: 413 });
  }
  const nonce = `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  const inputPath = path.join(ROOT, `_incoming-${nonce}.pdf`);
  try {
    await writeFile(inputPath, bytes);
    const binary = process.env.PDFTOTEXT_BIN || 'pdftotext';
    const text = await runTextExtractor(binary, ['-enc', 'UTF-8', '-nopgbrk', inputPath, '-']);
    return text.replace(/\u0000/g, '').replace(/\r\n?/g, '\n').trim();
  } catch (error) {
    if (error && error.code === 'ENOENT') {
      throw Object.assign(new Error("The server does not have a PDF text extractor. Please install poppler-utils or configure PDFTOTEXT_BIN to try again."), { code: 'PDF_EXTRACTOR_MISSING', status: 503 });
    }
    throw error;
  } finally {
    await unlink(inputPath).catch(() => {});
  }
}

function roomCode() {
  let code = '';
  do code = Math.random().toString(36).slice(2, 7).toUpperCase(); while (rooms.has(code));
  return code;
}
function roomView(room) {
  return {
    code: room.code,
    caseSlug: room.caseSlug,
    host: room.host,
    players: [...room.players.values()].map((p) => ({ id: p.id, name: p.name })),
    evidence: [...room.evidence],
    votes: [...room.votes.entries()].map(([action, ids]) => ({ action, count: ids.size })),
    createdAt: room.createdAt,
  };
}

function generationStatus() {
  const hasBaseUrl = Boolean(String(process.env.LLM_API_BASE_URL || '').trim());
  const hasApiKey = Boolean(String(process.env.LLM_API_KEY || '').trim());
  return {
    available: hasBaseUrl && hasApiKey,
    busy: Boolean(activeGeneration),
    message: hasBaseUrl && hasApiKey
      ? "The generation service is ready."
      : "The generation service needs a model configuration. Featured cases are ready to play.",
  };
}

function resolveGeneratedSlug(value) {
  const requested = String(value || '').trim();
  if (!requested) return `zhihu-${Date.now().toString(36)}`;
  if (!/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(requested)) {
    throw Object.assign(new Error("The case identifier may contain only letters, numbers, underlineds or hyphens, and not exceed 64 in length."), {
      code: 'SLUG_INVALID', status: 400,
    });
  }
  return requested;
}

function textOption(value, maxLength) {
  return String(value || '').replace(/[\r\n]+/g, ' ').trim().slice(0, maxLength);
}

async function runGenerator(text, slug, options = {}) {
  const tempPath = path.join(ROOT, `_incoming-${slug}.txt`);
  const outputPath = path.join(ROOT, `_generated-${slug}-${Date.now()}.json`);
  await writeFile(tempPath, text, 'utf8');
  let child;
  try {
    const args = [GENERATOR, '--in', tempPath, '--slug', slug, '--out', outputPath, '--no-index'];
    if (options.title) args.push('--title', options.title);
    if (options.source) args.push('--source', options.source);
    if (['full', 'excerpt', 'unknown'].includes(options.scope)) args.push('--scope', options.scope);
    if (options.hint) args.push('--hint', options.hint);
    child = spawn(process.execPath, args, {
      cwd: ROOT, env: process.env, stdio: ['ignore', 'pipe', 'pipe'],
    });
  } catch (error) {
    await unlink(tempPath).catch(() => {});
    throw error;
  }
  return new Promise((resolve, reject) => {
    let output = '';
    let error = '';
    let settled = false;
    // 子进程启动失败、异常退出与正常结束都走同一条清理路径，避免正文残留在项目目录。
    const finish = async (handler, value) => {
      if (settled) return;
      settled = true;
      await unlink(tempPath).catch(() => {});
      handler(value);
    };
    child.stdout.on('data', (chunk) => { output += chunk; });
    child.stderr.on('data', (chunk) => { error += chunk; });
    child.on('error', (spawnError) => { finish(reject, spawnError); });
    child.on('close', async (code) => {
      if (code === 0) return finish(resolve, { output, outputPath });
      finish(reject, new Error((error || output || " Failed to generate").slice(-500)));
    });
  });
}

const MIME = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.webp': 'image/webp', '.ico': 'image/x-icon',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8',
  '.mp3': 'audio/mpeg', '.ogg': 'audio/ogg',
};

async function serveStatic(req, res, pathname) {
  let rel = decodeURIComponent(pathname);
  if (rel === '/' || rel === '') rel = '/index.html';
  const filePath = path.normalize(path.join(PUBLIC_DIR, rel));
  // 路径穿越护栏
  if (!filePath.startsWith(PUBLIC_DIR + path.sep)) return sendError(res, 403, 'FORBIDDEN', 'Invalid path.');
  try {
    const info = await stat(filePath);
    if (info.isDirectory()) return serveStatic(req, res, path.posix.join(rel, 'index.html'));
    const ext = path.extname(filePath).toLowerCase();
    const data = await readFile(filePath);
    // 开发演示默认禁用静态缓存，避免页面迭代后浏览器继续使用旧 JS/CSS；生产环境再缓存图片与字体。
    const cacheable = process.env.NODE_ENV === 'production' &&
      ['.png', '.jpg', '.jpeg', '.svg', '.webp', '.ico', '.woff2'].includes(ext);
    res.writeHead(200, {
      'Content-Type': MIME[ext] || 'application/octet-stream',
      'X-Content-Type-Options': 'nosniff',
      'Cache-Control': cacheable ? 'public, max-age=300' : 'no-store',
    });
    res.end(data);
  } catch {
    // SPA 无路由，缺失即 404（诚实）
    sendError(res, 404, 'NOT_FOUND', "Resource not found.");
  }
}

// ---- /api/cases：合并公共精选清单 + 当前访客的数据库案件 ----
async function listPublicCases() {
  const map = new Map();
  // 静态清单（含内置 speckled-band）
  const indexPath = path.join(CASES_DIR, 'index.json');
  if (existsSync(indexPath)) {
    try {
      const parsed = JSON.parse(await readFile(indexPath, 'utf8'));
      // index.json 只允许精选/内置案件进入公共清单，旧版用户生成项不再被新访客看到。
      for (const c of (parsed.cases || [])) if (c && c.slug && c.builtin === true) map.set(c.slug, c);
    } catch { /* 清单损坏则忽略，公共精选为空 */ }
  }
  return [...map.values()];
}

async function listCases(ownerId) {
  const publicCases = await listPublicCases();
  const privateCases = ownerId ? await database.listCases(ownerId) : [];
  // 用户案件覆盖同 slug 的公共条目，但永远不会反向暴露给其他访客。
  return [...publicCases.filter((c) => !privateCases.some((p) => p.slug === c.slug)), ...privateCases];
}

function assetUrl(slug, key) { return `/api/cases/${encodeURIComponent(slug)}/assets/${encodeURIComponent(key)}`; }
async function materializeAssets(ownerId, slug, caseData) {
  const prompts = caseData.art?.prompts || {};
  const keys = (caseData.art?.sceneKeys || Object.keys(caseData.locations || {})).slice(0, 3);
  caseData.assets = { ...(caseData.assets || {}), scenes: { ...(caseData.assets?.scenes || {}) } };
  if (!imageReady()) return { generated: 0, skipped: keys.length, reason: 'IMAGE_NOT_CONFIGURED' };
  let generated = 0;
  // 串行避免图像服务限流；单张失败不影响已经通过文本结构闸门的案件。
  for (const key of keys) {
    const prompt = String(prompts[key] || prompts[Object.keys(prompts)[generated]] || `A cinematic interactive mystery game scene for ${key}, no text`).slice(0, 4000);
    try {
      const image = await generateImage(prompt);
      if (await database.saveAsset(ownerId, slug, key, image)) {
        caseData.assets.scenes[key] = assetUrl(slug, key);
        generated++;
      }
    } catch { /* 留给 UI 的可见占位提示，不能让单张图拖垮案件生成。 */ }
  }
  return { generated, skipped: keys.length - generated };
}

// ---- 请求分发 ----
async function handle(req, res) {
  const url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
  const { pathname } = url;
  const method = req.method || 'GET';
  let m;

  // ---- API ----
  if (pathname.startsWith('/api/') || pathname === '/auth/callback') {
    try {
      // health
      if (pathname === '/api/health' && method === 'GET')
        return sendJson(res, 200, {
          ok: true,
          project: config.projectName,
          oauthEnabled: Boolean(config.oauth && config.oauth.enabled),
          generation: { ...generationStatus(), imageAvailable: imageReady() },
          database: await database.status(),
        });

      if (pathname === '/api/llm/health' && method === 'GET') {
        const base = String(process.env.LLM_API_BASE_URL || '').replace(/\/$/, '');
        const apiBase = /\/v\d+(?:beta)?$/.test(base) ? base : `${base}/v1`;
        const model = process.env.LLM_API_MODEL || '';
        if (!process.env.LLM_API_KEY || !base || !model)
          return sendJson(res, 200, { ok: false, configured: false, model, apiBase, reason: 'LLM_CONFIG_INCOMPLETE' });
        try {
          const upstream = await fetch(`${apiBase}/chat/completions`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${process.env.LLM_API_KEY}` },
            body: JSON.stringify({
              model,
              messages: [{ role: 'user', content: 'Return JSON only: {"ok":true}' }],
              ...samplingOptions(process.env, 0),
              ...(process.env.LLM_JSON_MODE !== '0' ? { response_format: { type: 'json_object' } } : {}),
            }),
            signal: AbortSignal.timeout(60000),
          });
          const text = await upstream.text();
          return sendJson(res, 200, { ok: upstream.ok, configured: true, model, apiBase, status: upstream.status, response: text.slice(0, 500) });
        } catch (error) {
          return sendJson(res, 200, { ok: false, configured: true, model, apiBase, reason: error.message });
        }
      }

      // OAuth
      if (pathname === '/api/oauth/status' && method === 'GET')
        return sendJson(res, 200, oauth.status(req, res));
      if (pathname === '/api/oauth/start' && method === 'GET') {
        try {
          const target = oauth.start(req, res);
          res.writeHead(302, headers({ Location: target }));
          return res.end();
        } catch (e) {
          oauth.record(req, res, e);
          res.writeHead(302, headers({ Location: '/?oauth=error' }));
          return res.end();
        }
      }
      if (pathname === '/auth/callback' && method === 'GET') {
        try {
          await oauth.callback(req, res, url);
          res.writeHead(302, headers({ Location: '/?oauth=success' }));
          return res.end();
        } catch (e) {
          oauth.record(req, res, e);
          res.writeHead(302, headers({ Location: '/?oauth=error' }));
          return res.end();
        }
      }
      if (pathname === '/api/oauth/run-all' && method === 'POST')
        return sendJson(res, 200, { ok: true, results: await oauth.runAll(req, res) });
      if (pathname === '/api/oauth/logout' && method === 'POST') {
        oauth.logout(req, res);
        return sendJson(res, 200, { ok: true });
      }
      // 便于前端用 <a> 触发退出
      if (pathname === '/api/oauth/logout' && method === 'GET') {
        oauth.logout(req, res);
        res.writeHead(302, headers({ Location: '/' }));
        return res.end();
      }

      // 案卷清单
      if (pathname === '/api/cases' && method === 'GET')
        return sendJson(res, 200, { cases: await listCases(visitor.get(req, res)) });

      // 私人案件与图片均需通过同一访客 Cookie 鉴权，静态 Demo 仍按原路径提供。
      if ((m = /^\/api\/cases\/([A-Za-z0-9][A-Za-z0-9_-]{0,63})$/.exec(pathname)) && method === 'GET') {
        const ownerId = visitor.get(req, res);
        const caseData = await database.getCase(ownerId, m[1]);
        if (!caseData) return sendError(res, 404, 'CASE_NOT_FOUND', "The case does not exist or does not belong to the current visitor.");
        return sendJson(res, 200, caseData);
      }
      if ((m = /^\/api\/cases\/([A-Za-z0-9][A-Za-z0-9_-]{0,63})$/.exec(pathname)) && method === 'DELETE') {
        const result = await database.deleteCase(visitor.get(req, res), m[1]);
        if (!result.deleted) return sendError(res, result.reason === 'DATABASE_NOT_CONFIGURED' ? 503 : 404, result.reason || 'CASE_NOT_FOUND', "The case does not exist or has been deleted.");
        return sendJson(res, 200, { ok: true, slug: m[1], deleted: true });
      }
      if ((m = /^\/api\/cases\/([A-Za-z0-9][A-Za-z0-9_-]{0,63})\/assets\/([A-Za-z0-9][A-Za-z0-9_-]{0,79})$/.exec(pathname)) && method === 'GET') {
        const asset = await database.getAsset(visitor.get(req, res), m[1], m[2]);
        if (!asset) return sendError(res, 404, 'ASSET_NOT_FOUND', "The picture does not exist or does not belong to the current visitor.");
        res.writeHead(200, headers({ 'Content-Type': asset.mimeType, 'Cache-Control': 'private, max-age=300' }));
        return res.end(asset.data);
      }

      // 只公开生成能力状态，不公开模型地址、密钥或服务商信息。
      if (pathname === '/api/generate/status' && method === 'GET')
        return sendJson(res, 200, { ok: true, ...generationStatus() });

      // 上传入口统一把 TXT/PDF 转为正文；提取后仍须经过既有预审和生成闸门。
      if (pathname === '/api/source/extract' && method === 'POST') {
        const body = await readBody(req, 12 * 1024 * 1024).then((t) => { try { return JSON.parse(t || '{}'); } catch { return {}; } });
        const format = String(body.format || '').toLowerCase();
        try {
          let text = '';
          if (format === 'txt') text = String(body.text || '').replace(/\r\n?/g, '\n').trim();
          else if (format === 'pdf') {
            const encoded = String(body.dataBase64 || '').replace(/^data:application\/pdf;base64,/i, '');
            if (!/^[A-Za-z0-9+/=]+$/.test(encoded)) throw Object.assign(new Error("The PDF upload data format is invalid."), { status: 400 });
            text = await extractPdfText(Buffer.from(encoded, 'base64'));
          } else throw Object.assign(new Error(" Only TXT or PDF fiction files are supported."), { status: 400 });
          if (text.length < 200) throw Object.assign(new Error(" Could not extract at least 200 words from the file; scanned version of PDF please do OCR first."), { status: 400 });
          if (text.length > 160000) throw Object.assign(new Error(" Extracts more than 160,000 characters from the body, and then uploads them by chapter."), { status: 413 });
          return sendJson(res, 200, { ok: true, text, characters: text.length, format });
        } catch (error) {
          return sendError(res, error.status || 422, error.code || 'SOURCE_EXTRACT_FAILED', error.message || " File parsing failed");
        }
      }

      // 只暴露数据库是否可用，绝不返回主机、端口、账号或任何凭据。
      if (pathname === '/api/database/status' && method === 'GET')
        return sendJson(res, 200, { ok: true, ...(await database.status()) });

      // 多人房间：玩家共同收集证据，最终仍由同一案卷规则负责结算。
      if (pathname === '/api/rooms' && method === 'POST') {
        const body = await readBody(req).then((t) => { try { return JSON.parse(t || '{}'); } catch { return {}; } });
        const code = roomCode();
        const playerId = Math.random().toString(36).slice(2, 10);
        const room = {
          code, caseSlug: body.caseSlug || 'speckled-band', host: playerId,
          players: new Map([[playerId, { id: playerId, name: String(body.name || " Owner").slice(0, 24) }]]),
          evidence: new Set(), votes: new Map(), createdAt: new Date().toISOString(),
        };
        rooms.set(code, room);
        return sendJson(res, 201, { ok: true, playerId, room: roomView(room) });
      }
      let roomMatch = /^\/api\/rooms\/([A-Z0-9]+)$/.exec(pathname);
      if (roomMatch && method === 'GET') {
        const room = rooms.get(roomMatch[1]);
        if (!room) return sendError(res, 404, 'ROOM_NOT_FOUND', " Rooms do not exist or are closed");
        return sendJson(res, 200, { ok: true, room: roomView(room) });
      }
      if (roomMatch && method === 'POST') {
        const room = rooms.get(roomMatch[1]);
        if (!room) return sendError(res, 404, 'ROOM_NOT_FOUND', " Rooms do not exist or are closed");
        const body = await readBody(req).then((t) => { try { return JSON.parse(t || '{}'); } catch { return {}; } });
        const playerId = Math.random().toString(36).slice(2, 10);
        if (body.action === 'join') {
          room.players.set(playerId, { id: playerId, name: String(body.name || " Investigators").slice(0, 24) });
          return sendJson(res, 200, { ok: true, playerId, room: roomView(room) });
        }
        if (body.action === 'evidence' && body.evidence) {
          room.evidence.add(String(body.evidence).slice(0, 80));
          return sendJson(res, 200, { ok: true, room: roomView(room) });
        }
        if (body.action === 'vote' && body.choice) {
          for (const ids of room.votes.values()) ids.delete(String(body.playerId || 'anonymous'));
          const ids = room.votes.get(String(body.choice)) || new Set();
          ids.add(String(body.playerId || playerId));
          room.votes.set(String(body.choice), ids);
          return sendJson(res, 200, { ok: true, room: roomView(room) });
        }
        return sendError(res, 400, 'INVALID_ROOM_ACTION', " Unsupported room operation");
      }

      // 知乎站内搜索与赛事故事库分开，避免把固定故事列表误当成关键词搜索。
      if (pathname === '/api/zhihu/search' && method === 'GET') {
        const r = await content.searchList(url.searchParams.get('query') || '');
        return sendJson(res, 200, { ok: true, ...r });
      }
      // 知乎赛事内容代理（无鉴权，缓存/去重/配额）
      if (pathname === '/api/zhihu/story/list' && method === 'GET') {
        const r = await content.storyList(url.searchParams.get('keyword') || '');
        return sendJson(res, 200, { ok: true, ...r });
      }
      if (pathname === '/api/zhihu/knowledge/list' && method === 'GET') {
        const r = await content.knowledgeList();
        return sendJson(res, 200, { ok: true, ...r });
      }
      if ((m = /^\/api\/zhihu\/story\/([^/]+)$/.exec(pathname)) && method === 'GET') {
        const r = await content.storyDetail(m[1]);
        return sendJson(res, 200, { ok: true, ...r });
      }
      if ((m = /^\/api\/zhihu\/knowledge\/([^/]+)$/.exec(pathname)) && method === 'GET') {
        const r = await content.knowledgeDetail(m[1]);
        return sendJson(res, 200, { ok: true, ...r });
      }

      // 分阶段生成；来源锚点或章节结构未通过闸门时拒绝保存半成品。
      if (pathname === '/api/generate' && method === 'POST') {
        const body = await readBody(req).then((t) => { try { return JSON.parse(t || '{}'); } catch { return {}; } });
        let slug;
        try {
          slug = resolveGeneratedSlug(body.slug);
        } catch (error) {
          return sendError(res, error.status || 400, error.code || 'SLUG_INVALID', error.message);
        }
        // 已预烘焙的 slug 直接可玩，无需生成
        if (body.slug && body.force !== true) {
          const cases = await listCases(visitor.get(req, res));
          const found = cases.find((c) => c.slug === slug && c.ready !== false);
          if (found) return sendJson(res, 200, { ok: true, slug: found.slug, degraded: false, prebaked: true });
        }
        if (!body.text || String(body.text).trim().length < 200)
          return sendError(res, 400, 'TEXT_TOO_SHORT', "Submit at least 200 characters of story text.");
        if (!generationStatus().available) {
          return sendError(res, 503, 'GENERATOR_NOT_CONFIGURED',
            "Story generation service is not configured. Please try again after the deployment administrator sets the text model service.");
        }
        if (activeGeneration) {
          return sendError(res, 409, 'GENERATION_IN_PROGRESS',
            ` Exists"${activeGeneration.title || activeGeneration.slug}, please wait until it's finished.`);
        }
        const faithHint = body.mode === 'parallel'
          ? "A parallel branch allowing the design to be clearly distinguished from the original facts; all new directions must be marked in the end as a game-to-play exercise."
          : "The original text should be rewritten: no key facts, personal relationships or truth should be added that are not in the original text.";
        activeGeneration = { slug, title: textOption(body.title, 80), startedAt: Date.now() };
        try {
          const ownerId = visitor.get(req, res);
          const generatedRun = await runGenerator(String(body.text), slug, {
            title: textOption(body.title, 80),
            source: textOption(body.source, 180),
            scope: ['full', 'excerpt', 'unknown'].includes(body.sourceScope) ? body.sourceScope : 'unknown',
            hint: faithHint,
          });
          const generated = JSON.parse(await readFile(generatedRun.outputPath, 'utf8'));
          await unlink(generatedRun.outputPath).catch(() => {});
          const images = await materializeAssets(ownerId, slug, generated);
          const persistence = await database.saveCase(ownerId, {
            slug,
            title: generated.meta?.title || body.title,
            source: generated.meta?.source || body.source,
            sourceText: String(body.text),
            mode: body.mode,
            sourceScope: generated.story?.sourceManifest?.scopeStatus || 'unknown',
            characterCount: generated.characters?.length,
            sceneCount: generated.art?.sceneKeys?.length,
          }, generated);
          if (!persistence.persisted) {
            return sendError(res, 503, 'DATABASE_WRITE_FAILED', "The case was generated but could not be saved. Check the storage settings and try again.");
          }
          return sendJson(res, 201, {
            ok: true, slug, degraded: Boolean(generated.meta && generated.meta.degraded),
            characters: generated.characters?.length || 0,
            scenes: generated.art?.sceneKeys?.length || 0,
            images,
            persistence,
            play: `play.html?case=${encodeURIComponent(slug)}`,
          });
        } catch (error) {
          console.warn("Case generation failed:", error.message);
          return sendError(res, 503, 'GENERATOR_FAILED',
            "The case could not be generated. Check the model configuration or submit a more complete source.");
        } finally {
          activeGeneration = null;
        }
      }

      // ---- 受约束的 AI 交互（自由行动 / NPC 对话）：模型出候选，白名单验证，失败走预设回退 ----
      if (pathname === '/api/agent/act' && method === 'POST') {
        const body = await readBody(req).then((t) => { try { return JSON.parse(t || '{}'); } catch { return {}; } });
        const caseSlug = String(body.caseSlug || '').replace(/[^A-Za-z0-9_-]/g, '');
        let caseData = null;
        if (caseSlug) {
          try { caseData = JSON.parse(await readFile(path.join(CASES_DIR, `${caseSlug}.json`), 'utf8')); } catch {}
        }
        const result = await act(ROOT, { ...body, caseData });
        return sendJson(res, 200, result);
      }

      // ---- 改编预览：生成前判定玩法方向/规模/是否适合（不落盘、不生成）----
      if (pathname === '/api/generate/preview' && method === 'POST') {
        const body = await readBody(req).then((t) => { try { return JSON.parse(t || '{}'); } catch { return {}; } });
        const text = String(body.text || '');
        if (text.trim().length < 200) return sendError(res, 400, 'TEXT_TOO_SHORT', " Please submit at least 200 words of the article text");
        try {
          const r = await previewArticle(text, body.hint || '');
          if (!r.ok) return sendJson(res, 200, { ok: false, reason: r.reason });
          return sendJson(res, 200, { ok: true, ...r });
        } catch (e) {
          return sendJson(res, 200, { ok: false, reason: 'PREVIEW_FAILED:' + (e.message || e) });
        }
      }

      // ---- 众生相统计：真实选择落库；不足 3 条时回退演示数据并显式标注 ----
      if (pathname === '/api/stats' && method === 'GET')
        return sendJson(res, 200, { ok: true, ...getStats() });
      if (pathname === '/api/stats' && method === 'POST') {
        const body = await readBody(req).then((t) => { try { return JSON.parse(t || '{}'); } catch { return {}; } });
        return sendJson(res, 200, { ok: true, ...addRecords(body.records) });
      }

      // ---- 知识卡：优先官方知乎知识 API，失败由客户端回退预置池 ----
      if (pathname === '/api/knowledge-cards' && method === 'GET') {
        try {
          const r = await content.knowledgeList();
          return sendJson(res, 200, { ok: true, source: 'zhihu', items: (r.items || []).slice(0, 6), quota: r.quota });
        } catch (e) {
          return sendJson(res, 200, { ok: false, source: 'preset', reason: e.message || 'zhihu unavailable' });
        }
      }

      // 未命中的 API
      if (method !== 'GET' && method !== 'POST') return sendError(res, 405, 'METHOD_NOT_ALLOWED', "Method not allowed.");
      return sendError(res, 404, 'NOT_FOUND', " Interface does not exist");
    } catch (e) {
      const status = Number(e.status) || 400;
      return sendError(res, status, String(e.code || 'REQUEST_FAILED'), e.message || " Request Failed");
    }
  }

  // ---- 静态资源 ----
  if (method !== 'GET') return sendError(res, 405, 'METHOD_NOT_ALLOWED', "Method not allowed.");
  return serveStatic(req, res, pathname);
}

export { handle as handleArchive };
