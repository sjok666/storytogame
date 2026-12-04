/* stats.mjs — 众生相统计（真实落库 + 明确标注的演示数据）
 * 存储：server/data/stats.json {real:[], demo:[]}，每次写入原子重写。
 * 真实记录不足 3 条时，聚合接口同时返回 demo 聚合并标记 demo:true——首屏不空白且不冒充真实。
 */
import { existsSync, mkdirSync, readFileSync, writeFileSync, renameSync } from "node:fs";
import { resolve } from "node:path";

const DATA = resolve(process.cwd(), "server/data/stats.json");

const DEMO_SEED = [
  { event: "D1_tell_helen", option: "tell", dimensions: [{ side: "Candour" }], endingId: "true" },
  { event: "D1_tell_helen", option: "tell", dimensions: [{ side: "Candour" }], endingId: "true" },
  { event: "D1_tell_helen", option: "tell", dimensions: [{ side: "Candour" }], endingId: "night_wait" },
  { event: "D1_tell_helen", option: "shield", dimensions: [{ side: "Concealment" }], endingId: "night_wait" },
  { event: "D1_tell_helen", option: "shield", dimensions: [{ side: "Concealment" }], endingId: "bad" },
  { event: "D2_gipsy_lead", option: "evidence_first", dimensions: [{ side: "Evidence" }], endingId: "true" },
  { event: "D2_gipsy_lead", option: "evidence_first", dimensions: [{ side: "Evidence" }], endingId: "true" },
  { event: "D2_gipsy_lead", option: "press_camp", dimensions: [{ side: "Instinct" }], endingId: "night_light" },
  { event: "D2_gipsy_lead", option: "press_camp", dimensions: [{ side: "Instinct" }], endingId: "bad" },
  { event: "vigil_beat4", option: "strike", dimensions: [{ side: "Courage" }, { side: "Evidence" }], endingId: "true" },
  { event: "vigil_beat4", option: "strike", dimensions: [{ side: "Courage" }, { side: "Evidence" }], endingId: "true" },
  { event: "vigil_beat4", option: "strike", dimensions: [{ side: "Courage" }, { side: "Evidence" }], endingId: "true" },
  { event: "vigil_beat4", option: "wait", dimensions: [{ side: "Caution" }], endingId: "night_wait" },
  { event: "vigil_beat4", option: "pull", dimensions: [{ side: "Recklessness" }], endingId: "bad" },
  { event: "vigil_beat4", option: "light", dimensions: [{ side: "Instinct" }], endingId: "night_light" }
].map((r, i) => ({ ...r, demo: true, ts: Date.now() - (i + 1) * 3600e3 }));

function load() {
  if (!existsSync(DATA)) return { real: [], demo: DEMO_SEED };
  try {
    const d = JSON.parse(readFileSync(DATA, "utf8"));
    return { real: Array.isArray(d.real) ? d.real : [], demo: Array.isArray(d.demo) ? d.demo : DEMO_SEED };
  } catch { return { real: [], demo: DEMO_SEED }; }
}

function aggregate(records) {
  const byEvent = {}, endings = {};
  let n = 0;
  for (const r of records) {
    n++;
    const e = (byEvent[r.event] = byEvent[r.event] || { options: {}, dimensions: {} });
    e.options[r.option] = (e.options[r.option] || 0) + 1;
    for (const d of r.dimensions || []) e.dimensions[d.side] = (e.dimensions[d.side] || 0) + 1;
    if (r.endingId) endings[r.endingId] = (endings[r.endingId] || 0) + 1;
  }
  return { total: n, byEvent, endings };
}

export function getStats() {
  const { real, demo } = load();
  const realAgg = aggregate(real);
  const useReal = realAgg.total >= 3;
  return {
    primary: useReal ? realAgg : aggregate(demo),
    demoMode: !useReal,
    counts: { real: realAgg.total, demo: demo.length }
  };
}

export function addRecords(records) {
  const { real, demo } = load();
  const clean = (Array.isArray(records) ? records : []).slice(0, 50).map((r) => ({
    event: String(r.event || "").slice(0, 40),
    option: String(r.option || "").slice(0, 40),
    dimensions: (Array.isArray(r.dimensions) ? r.dimensions : []).slice(0, 4)
      .map((d) => ({ side: String(d.side || "").slice(0, 12) })),
    endingId: String(r.endingId || "").slice(0, 20) || null,
    sessionId: String(r.sessionId || "").slice(0, 24) || null,
    ts: Date.now()
  }));
  const next = { real: real.concat(clean).slice(-5000), demo };
  mkdirSync(resolve(DATA, ".."), { recursive: true });
  const tmp = DATA + ".tmp";
  writeFileSync(tmp, JSON.stringify(next, null, 1), "utf8");
  renameSync(tmp, DATA); // 原子重写
  return { added: clean.length, totalReal: next.real.length };
}
