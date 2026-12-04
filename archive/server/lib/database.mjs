/* database.mjs — 用户隔离的案件与图片持久化。
 * 访客身份来自服务端签名 Cookie；完整 case JSON 和图像二进制均只允许所属访客读取。
 */
import mysql from 'mysql2/promise';

function port(value) { const n = Number(value || 3306); return Number.isInteger(n) && n > 0 && n <= 65535 ? n : 3306; }
function clean(value, max) { return String(value || '').trim().slice(0, max); }

export function createDatabase(env = process.env) {
  const config = { host: clean(env.DB_HOST, 255), port: port(env.DB_PORT), user: clean(env.DB_USER, 128), password: String(env.DB_PASSWORD || ''), database: clean(env.DB_NAME, 64) };
  const configured = Boolean(config.host && config.user && config.password && config.database);
  const pool = configured ? mysql.createPool({ ...config, waitForConnections: true, connectionLimit: 5, maxIdle: 2, idleTimeout: 60000, enableKeepAlive: true, connectTimeout: 5000, charset: 'utf8mb4' }) : null;
  let prepared = false;

  async function prepare() {
    if (!pool || prepared) return;
    // 独立新表保留旧 generated_cases，避免覆盖此前的演示元数据。
    await pool.query(`CREATE TABLE IF NOT EXISTS app_users (id CHAR(36) PRIMARY KEY, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, last_seen_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);
    await pool.query(`CREATE TABLE IF NOT EXISTS user_cases (id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY, owner_id CHAR(36) NOT NULL, slug VARCHAR(64) NOT NULL, title VARCHAR(160) NOT NULL, source VARCHAR(255) NOT NULL DEFAULT '', source_text LONGTEXT NOT NULL, mode ENUM('faithful','parallel') NOT NULL DEFAULT 'faithful', status ENUM('generating','ready','failed') NOT NULL DEFAULT 'generating', character_count SMALLINT UNSIGNED NOT NULL DEFAULT 0, scene_count SMALLINT UNSIGNED NOT NULL DEFAULT 0, case_json LONGTEXT NOT NULL, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP, UNIQUE KEY uq_user_slug (owner_id, slug), KEY idx_owner_updated (owner_id, updated_at), CONSTRAINT fk_case_owner FOREIGN KEY (owner_id) REFERENCES app_users(id) ON DELETE CASCADE) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);
    // 兼容旧表：MySQL 5.7 不支持 ADD COLUMN IF NOT EXISTS，先查 information_schema 再补列。
    const [cols] = await pool.query("SELECT COUNT(*) AS n FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = ? AND TABLE_NAME = 'user_cases' AND COLUMN_NAME = 'source_text'", [config.database]);
    if (!Number(cols[0].n)) await pool.query("ALTER TABLE user_cases ADD COLUMN source_text LONGTEXT NOT NULL DEFAULT ''");
    await pool.query(`CREATE TABLE IF NOT EXISTS case_assets (id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY, owner_id CHAR(36) NOT NULL, case_slug VARCHAR(64) NOT NULL, asset_key VARCHAR(80) NOT NULL, mime_type VARCHAR(80) NOT NULL, image_data LONGBLOB NOT NULL, prompt TEXT NOT NULL, created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP, UNIQUE KEY uq_case_asset (owner_id, case_slug, asset_key), KEY idx_asset_owner (owner_id, case_slug), CONSTRAINT fk_asset_owner FOREIGN KEY (owner_id) REFERENCES app_users(id) ON DELETE CASCADE) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4`);
    prepared = true;
  }
  async function ensureUser(ownerId) { await prepare(); await pool.execute('INSERT INTO app_users (id) VALUES (?) ON DUPLICATE KEY UPDATE last_seen_at=CURRENT_TIMESTAMP', [ownerId]); }
  async function status() { if (!pool) return { configured:false, available:false, message:"The database has not yet been configured, and cases are still operating in local file mode." }; try { await prepare(); await pool.query('SELECT 1'); return { configured:true, available:true, message:" MariaDB's connected to normal." }; } catch { return { configured:true, available:false, message:" Databases are temporarily unconnected and user cases are not written." }; } }
  async function saveCase(ownerId, record, caseData) { if (!pool) return { persisted:false, reason:'DATABASE_NOT_CONFIGURED' }; try { await ensureUser(ownerId); await pool.execute(`INSERT INTO user_cases (owner_id,slug,title,source,source_text,mode,status,character_count,scene_count,case_json) VALUES (?,?,?,?,?,?,'ready',?,?,?) ON DUPLICATE KEY UPDATE title=VALUES(title),source=VALUES(source),source_text=VALUES(source_text),mode=VALUES(mode),status='ready',character_count=VALUES(character_count),scene_count=VALUES(scene_count),case_json=VALUES(case_json)`, [ownerId,clean(record.slug,64),clean(record.title || record.slug,160),clean(record.source,255),String(record.sourceText || ''),record.mode === 'parallel' ? 'parallel' : 'faithful',Math.max(0,Number(record.characterCount)||0),Math.max(0,Number(record.sceneCount)||0),JSON.stringify(caseData)]); return { persisted:true }; } catch { return { persisted:false, reason:'DATABASE_WRITE_FAILED' }; } }
  async function listCases(ownerId) { if (!pool) return []; try { await ensureUser(ownerId); const [rows] = await pool.execute('SELECT slug,title,source,mode,status,character_count,scene_count,updated_at FROM user_cases WHERE owner_id=? ORDER BY updated_at DESC',[ownerId]); return rows.map((r)=>({slug:r.slug,title:r.title,source:r.source,mode:r.mode,ready:r.status === 'ready',characters:r.character_count,scenes:r.scene_count,play:`play.html?case=${encodeURIComponent(r.slug)}`})); } catch { return []; } }
  async function getCase(ownerId, slug) { if (!pool) return null; try { await ensureUser(ownerId); const [rows] = await pool.execute("SELECT case_json FROM user_cases WHERE owner_id=? AND slug=? AND status='ready' LIMIT 1",[ownerId,clean(slug,64)]); return rows[0] ? JSON.parse(rows[0].case_json) : null; } catch { return null; } }
  // 删除始终以 owner_id + slug 为条件；同名案例不会越过访客边界被误删。
  async function deleteCase(ownerId, slug) {
    if (!pool) return { deleted: false, reason: 'DATABASE_NOT_CONFIGURED' };
    let connection;
    try {
      await ensureUser(ownerId);
      connection = await pool.getConnection();
      await connection.beginTransaction();
      // 图片表没有 case 外键，需和案件记录在同一事务内显式清理。
      await connection.execute('DELETE FROM case_assets WHERE owner_id=? AND case_slug=?', [ownerId, clean(slug, 64)]);
      const [result] = await connection.execute('DELETE FROM user_cases WHERE owner_id=? AND slug=?', [ownerId, clean(slug, 64)]);
      await connection.commit();
      return { deleted: result.affectedRows > 0 };
    } catch {
      if (connection) await connection.rollback().catch(() => {});
      return { deleted: false, reason: 'DATABASE_DELETE_FAILED' };
    } finally { if (connection) connection.release(); }
  }
  async function saveAsset(ownerId,slug,key,asset) { if (!pool) return false; try { await ensureUser(ownerId); await pool.execute(`INSERT INTO case_assets (owner_id,case_slug,asset_key,mime_type,image_data,prompt) VALUES (?,?,?,?,?,?) ON DUPLICATE KEY UPDATE mime_type=VALUES(mime_type),image_data=VALUES(image_data),prompt=VALUES(prompt)`,[ownerId,clean(slug,64),clean(key,80),clean(asset.mimeType || 'image/png',80),asset.data,String(asset.prompt || '')]); return true; } catch { return false; } }
  async function getAsset(ownerId,slug,key) { if (!pool) return null; try { await ensureUser(ownerId); const [rows] = await pool.execute('SELECT mime_type,image_data FROM case_assets WHERE owner_id=? AND case_slug=? AND asset_key=? LIMIT 1',[ownerId,clean(slug,64),clean(key,80)]); return rows[0] ? { mimeType:rows[0].mime_type,data:rows[0].image_data } : null; } catch { return null; } }
  return { status, saveCase, listCases, getCase, deleteCase, saveAsset, getAsset };
}
