/* image-generator.mjs — 动态案件的 OpenAI 兼容生图适配。
 * 返回二进制，调用方直接写入数据库，避免用户之间共享静态图片目录。
 */
function base(value) { return String(value || '').trim().replace(/\/$/, ''); }
function endpoints(value) { const b = base(value); return b.endsWith('/v1') ? [`${b}/images/generations`] : [`${b}/images/generations`, `${b}/v1/images/generations`]; }
function mime(buffer) { if (buffer.subarray(0, 8).equals(Buffer.from([137,80,78,71,13,10,26,10]))) return 'image/png'; if (buffer.subarray(0, 3).equals(Buffer.from([255,216,255]))) return 'image/jpeg'; if (buffer.subarray(0, 4).toString() === 'RIFF') return 'image/webp'; return 'image/png'; }
function imageBase(env) { return base(env.IMAGE_API_BASE_URL || env.IMAGE_API_BASE); }
function usesDashScopeAsync(env) { return /^wan2\.(?:2|5)-t2i|^wanx\d.*-t2i/i.test(String(env.IMAGE_API_MODEL || '')); }
function dashScopeRoot(value) {
  const url = new URL(value);
  let pathname = url.pathname.replace(/\/compatible-mode\/v1\/?$/i, '').replace(/\/+$/, '');
  if (!pathname.endsWith('/api/v1')) pathname += '/api/v1';
  return `${url.origin}${pathname}`;
}
async function request(url, options, timeoutMs = 30000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try { return await fetch(url, { ...options, signal: controller.signal }); }
  finally { clearTimeout(timer); }
}
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// wan2.2/wan2.5 文生图使用百炼异步任务协议，不是 OpenAI 图片接口。
async function generateDashScopeAsync(prompt, env) {
  const root = dashScopeRoot(imageBase(env));
  const headers = { 'Content-Type': 'application/json', Authorization: `Bearer ${env.IMAGE_API_KEY}` };
  const create = await request(`${root}/services/aigc/text2image/image-synthesis`, {
    method: 'POST',
    headers: { ...headers, 'X-DashScope-Async': 'enable' },
    body: JSON.stringify({
      model: env.IMAGE_API_MODEL,
      input: { prompt },
      parameters: { size: '1024*1024', n: 1 },
    }),
  });
  const createText = await create.text();
  if (!create.ok) throw new Error(`DashScope HTTP ${create.status}: ${createText.slice(0, 240)}`);
  let payload;
  try { payload = JSON.parse(createText); } catch { throw new Error(" DashScope returns nonJSON response"); }
  const taskId = payload.output && payload.output.task_id;
  if (!taskId) throw new Error(payload.message || payload.code || " DashScope does not return task_id");

  const timeoutMs = Math.min(900000, Math.max(30000, Number(env.IMAGE_API_TIMEOUT_MS) || 300000));
  const pollIntervalMs = Math.min(15000, Math.max(2000, Number(env.IMAGE_API_POLL_INTERVAL_MS) || 5000));
  const deadline = Date.now() + timeoutMs;
  while (Date.now() < deadline) {
    await delay(pollIntervalMs);
    const response = await request(`${root}/tasks/${encodeURIComponent(taskId)}`, { headers: { Authorization: headers.Authorization } });
    const text = await response.text();
    if (!response.ok) throw new Error(` DashScope Job Query HTTP ${response.status}: ${text.slice(0, 240)}`);
    try { payload = JSON.parse(text); } catch { throw new Error(" DashScope Job Query Returning NonJSON Response"); }
    const output = payload.output || {};
    const status = String(output.task_status || '').toUpperCase();
    if (status === 'FAILED' || status === 'CANCELED') throw new Error(output.message || payload.message || ` DashScope Job${status}`);
    if (status !== 'SUCCEEDED') continue;
    const imageUrl = output.results && output.results[0] && output.results[0].url;
    if (!imageUrl) throw new Error(" DashScope Job Successful without Photo Address");
    const image = await request(imageUrl, {}, 60000);
    if (!image.ok) throw new Error(` Failed to download raw image result: HTTP ${image.status}`);
    const data = Buffer.from(await image.arrayBuffer());
    if (data.length < 100) throw new Error(" DashScope returns empty image");
    return { data, mimeType: mime(data), prompt };
  }
  throw new Error(` DashScop job exceeded ${timeoutMs}ms is not finished`);
}

export function imageReady(env = process.env) { return Boolean(imageBase(env) && String(env.IMAGE_API_KEY || '').trim()); }
export async function generateImage(prompt, env = process.env) {
  if (!imageReady(env)) throw new Error('IMAGE_NOT_CONFIGURED');
  if (usesDashScopeAsync(env)) return generateDashScopeAsync(prompt, env);
  let last;
  for (const endpoint of endpoints(imageBase(env))) {
    try {
      const response = await request(endpoint,{method:'POST',headers:{'Content-Type':'application/json',Authorization:`Bearer ${env.IMAGE_API_KEY}`},body:JSON.stringify({model:env.IMAGE_API_MODEL || 'gpt-image-2',prompt,n:1,size:'1024x1024'})},120000);
      if (!response.ok) { last = new Error(`HTTP ${response.status}`); continue; }
      const json = await response.json(); const item = json.data && json.data[0];
      let data; if (item && item.b64_json) data = Buffer.from(item.b64_json,'base64'); else if (item && item.url) data = Buffer.from(await (await fetch(item.url)).arrayBuffer());
      if (!data || data.length < 100) throw new Error(" Respond to no valid image");
      return { data, mimeType:mime(data), prompt };
    } catch (error) { last = error; }
  }
  throw last || new Error('IMAGE_GENERATION_FAILED');
}
