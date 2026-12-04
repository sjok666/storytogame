import { readdir, mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { randomUUID } from "node:crypto";

// 本地存储沿用原版访客隔离协议，案件元数据和成品通过同一次重命名落盘。
export function createLocalDatabase(root) {
  const segment = (value) => {
    if (!/^[a-zA-Z0-9][a-zA-Z0-9_-]{0,79}$/.test(value)) throw new Error("Invalid storage identifier.");
    return value;
  };
  const owner = (id) => path.join(root, segment(id));
  const folder = (id, slug) => path.join(owner(id), segment(slug));
  const file = (id, slug) => path.join(folder(id, slug), "case.json");

  async function readJson(filename) {
    try { return JSON.parse(await readFile(filename, "utf8")); }
    catch (error) {
      if (error.code === "ENOENT") return null;
      throw error;
    }
  }

  async function atomicWrite(filename, data) {
    const temporary = filename + "." + randomUUID() + ".tmp";
    await mkdir(path.dirname(filename), { recursive: true });
    try {
      await writeFile(temporary, data, { mode: 0o600 });
      await rename(temporary, filename);
    } finally {
      await rm(temporary, { force: true });
    }
  }

  return {
    async status() {
      try {
        await mkdir(root, { recursive: true, mode: 0o700 });
        return { configured: true, available: true, mode: "local", message: "Cases are stored on this server." };
      } catch {
        return { configured: true, available: false, mode: "local", message: "The case storage directory is unavailable." };
      }
    },
    async saveCase(id, record, caseData) {
      try {
        const { slug, title, source, mode, characterCount, sceneCount } = record;
        const entry = { slug, title, source, mode, ready: true, characters: characterCount, scenes: sceneCount,
          updated_at: new Date().toISOString(), play: `play.html?case=${encodeURIComponent(slug)}` };
        await atomicWrite(file(id, slug), JSON.stringify({ entry, caseData }));
        return { persisted: true };
      } catch {
        return { persisted: false, reason: "LOCAL_WRITE_FAILED" };
      }
    },
    async listCases(id) {
      let names;
      try { names = await readdir(owner(id), { withFileTypes: true }); }
      catch (error) { if (error.code === "ENOENT") return []; throw error; }
      const records = await Promise.all(names.filter((entry) => entry.isDirectory()).map(({ name }) => readJson(file(id, name))));
      return records.flatMap((record) => record ? [record.entry] : []).sort((a, b) => b.updated_at.localeCompare(a.updated_at));
    },
    async getCase(id, slug) {
      return (await readJson(file(id, slug)))?.caseData ?? null;
    },
    async deleteCase(id, slug) {
      if (!(await readJson(file(id, slug)))) return { deleted: false };
      // 路径只能由签名访客 ID 和已校验的案件 slug 构造。
      const dir = folder(id, slug);
      const parent = owner(id) + path.sep;
      if (!dir.startsWith(parent)) throw new Error("Invalid case path.");
      await rm(dir, { recursive: true, force: true });
      return { deleted: true };
    },
    async saveAsset(id, slug, key, asset) {
      const filename = path.join(folder(id, slug), segment(key) + ".image.json");
      await atomicWrite(filename, JSON.stringify({ mimeType: asset.mimeType || "image/png", data: asset.data.toString("base64") }));
      return true;
    },
    async getAsset(id, slug, key) {
      const filename = path.join(folder(id, slug), segment(key) + ".image.json");
      const image = await readJson(filename);
      return image ? { mimeType: image.mimeType, data: Buffer.from(image.data, "base64") } : null;
    },
  };
}
