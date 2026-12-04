/* visitor.mjs — 无登录模式下的匿名访客隔离。
 * Cookie 仅保存 UUID 和 HMAC 签名，真实案件数据始终在数据库按 UUID 查询。
 */
import { createHmac, randomUUID, timingSafeEqual } from 'node:crypto';

const NAME = 'aju_visitor';
function parseCookie(value) { return Object.fromEntries(String(value || '').split(';').map((part) => part.trim().split(/=(.*)/s)).filter((pair) => pair[0])); }
function sign(id, secret) { return createHmac('sha256', secret).update(id).digest('base64url'); }
function valid(id, signature, secret) { try { return /^[0-9a-f-]{36}$/i.test(id) && timingSafeEqual(Buffer.from(sign(id, secret)), Buffer.from(signature || '')); } catch { return false; } }

export function createVisitor(env = process.env) {
  // 未配置时仍能开发，但重启后 Cookie 失效；生产必须写入持久环境变量。
  const secret = String(env.ANJUANGUAN_SESSION_SECRET || randomUUID() + randomUUID());
  function get(req, res) {
    const raw = parseCookie(req.headers.cookie || '')[NAME] || '';
    const [id, signature] = raw.split('.');
    if (valid(id, signature, secret)) return id;
    const next = randomUUID();
    const cookie = `${NAME}=${next}.${sign(next, secret)}; Path=/; Max-Age=31536000; HttpOnly; SameSite=Lax`;
    res.setHeader('Set-Cookie', cookie);
    return next;
  }
  return { get };
}
