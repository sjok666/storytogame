#!/usr/bin/env node
// novel-relationship-map：从 cast.json 生成稳定、可回查的关系图骨架。
// 语义关系仍需由创作者补充原文锚点，脚本只负责归一化和结构校验。
import { readFileSync } from "node:fs";

function readJson(file) { return JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, "")); }
function charsOf(cast) { return Array.isArray(cast) ? cast : (cast.characters || cast.cast || []); }
function idOf(c, i) { return c.id || c.key || `C${String(i + 1).padStart(2, "0")}`; }

export function buildRelationshipMap(cast) {
  const chars = charsOf(cast);
  const byName = new Map();
  chars.forEach((c, i) => [c.name, ...(c.aliases || [])].forEach((name) => {
    if (name) byName.set(String(name).trim(), idOf(c, i));
  }));
  const byId = new Map(chars.map((c, i) => [idOf(c, i), c]));
  const relations = [];
  const seen = new Set();
  chars.forEach((c, i) => {
    const from = idOf(c, i);
    const entries = Array.isArray(c.persona?.relationships) ? c.persona.relationships : [];
    entries.forEach((entry) => {
      const to = entry.id || byName.get(String(entry.name || "").trim());
      if (!to || !byId.has(to) || to === from) return;
      const key = [from, to].sort().join("/");
      if (seen.has(key)) return;
      seen.add(key);
      relations.push({
        id: `R${String(relations.length + 1).padStart(2, "0")}`,
        from,
        to,
        type: entry.relation || "人物关系",
        direction: entry.direction || "undirected",
        secret: Boolean(entry.secret),
        ...(entry.visibleAfterClue ? { visibleAfterClue: entry.visibleAfterClue } : {}),
        basis: entry.basis || `cast.persona.relationships：${c.name || from} → ${entry.name || to}`,
        changeNote: entry.changeNote || "待补充关系在调查过程中的变化。",
      });
    });
  });
  const graphNodes = {};
  chars.forEach((c, i) => {
    const angle = (Math.PI * 2 * i / Math.max(chars.length, 1)) - Math.PI / 2;
    graphNodes[idOf(c, i)] = { x: Math.round((50 + Math.cos(angle) * 32) * 10) / 10, y: Math.round((48 + Math.sin(angle) * 32) * 10) / 10 };
  });
  return { source: cast.source || "未标注", relations, graphNodes };
}

export function validateRelationshipMap(doc, cast = null) {
  const errors = [];
  const nodes = new Set(Object.keys(doc.graphNodes || {}));
  const allowed = cast ? new Set(charsOf(cast).map((c, i) => idOf(c, i))) : nodes;
  for (const r of doc.relations || []) {
    if (!r.id || !r.from || !r.to || !r.type) errors.push("关系缺少 id/from/to/type");
    if (!allowed.has(r.from) || !allowed.has(r.to)) errors.push(`${r.id || "关系"} 引用了不存在的人物`);
    if (!r.secret && !r.basis) errors.push(`${r.id || "关系"} 缺少依据`);
  }
  for (const [id, point] of Object.entries(doc.graphNodes || {})) {
    if (!point || !Number.isFinite(Number(point.x)) || !Number.isFinite(Number(point.y)) ||
      Number(point.x) < 0 || Number(point.x) > 100 || Number(point.y) < 0 || Number(point.y) > 100) {
      errors.push(`${id} 的 graphNodes 坐标必须在 0 到 100 之间`);
    }
  }
  return errors;
}

const [command, input, extra] = process.argv.slice(2);
if (command === "seed") {
  if (!input) throw new Error("用法：seed <cast.json>");
  console.log(JSON.stringify(buildRelationshipMap(readJson(input)), null, 2));
} else if (command === "validate") {
  if (!input) throw new Error("用法：validate <relations.json> [cast.json]");
  const errors = validateRelationshipMap(readJson(input), extra ? readJson(extra) : null);
  if (errors.length) { console.error(errors.map((x) => `✗ ${x}`).join("\n")); process.exitCode = 1; }
  else console.log("✓ 关系图结构通过校验");
} else {
  console.error("用法：novel-relationship-map.mjs seed <cast.json> | validate <relations.json> [cast.json]");
  process.exitCode = 1;
}
