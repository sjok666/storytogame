/* build-pack.mjs — 通用世界包编译器（任意小说包 → 运行时 case）
 * 用法：node scripts/build-pack.mjs worldpacks/lamplighter/pack.json
 * 职责：结构闸门（引擎 schema）+ 世界包交叉校验（维度/原型/知识边界/事件引用）→ 产出 cases/<slug>.json + .js
 * 验收标准：不修改 engine/ui 代码，仅新增世界包，即可玩通第二个故事。
 */
import { readFileSync, writeFileSync } from "node:fs";
import { resolve, dirname, basename } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const HERE = dirname(fileURLToPath(import.meta.url));
const packPath = resolve(HERE, "..", process.argv[2] || "worldpacks/lamplighter/pack.json");
const pack = JSON.parse(readFileSync(packPath, "utf8"));
const slug = basename(dirname(packPath));

/* ---- 1. 引擎 schema 闸门（复用 generate-case 的 validateCase）---- */
const { validateCase } = await import(pathToFileURL(resolve(HERE, "generate-case.mjs")).href);
const gate = validateCase(pack);
if (!gate.ok) {
  console.error("✗ 引擎闸门未过：\n  - " + gate.errors.join("\n  - "));
  process.exit(1);
}

/* ---- 2. 世界包交叉校验 ---- */
const errors = [];
const dims = new Set(pack.decisionDimensions || []);
const charIds = new Set((pack.characters || []).map((c) => c.id));
const factIds = new Set(Object.keys(pack.factLabels || {}));
const clueIds = new Set(Object.keys(pack.clues || {}));

// 认知边界引用的事实必须可读（factLabels 即事实登记表）
for (const c of pack.characters || []) {
  for (const k of ["knownFacts", "suspectedFacts", "unknownFacts", "secrets"]) {
    for (const fid of c.knowledge?.[k] || []) {
      if (!factIds.has(fid) && !clueIds.has(fid)) errors.push(`${c.id}.${k} 引用未登记事实 ${fid}`);
    }
  }
  for (const rid of Object.keys(c.relationships || {})) if (!charIds.has(rid)) errors.push(`${c.id} 关系指向未知人物 ${rid}`);
}
// 决策事件：必须带维度，效果引用合法
for (const dp of pack.decisionPoints || []) {
  for (const o of dp.options) {
    if (!o.dimensions?.length) errors.push(`决策 ${dp.id} 选项 ${o.id} 缺 decisionDimensions`);
    for (const d of o.dimensions || []) if (!dims.has(d.side)) errors.push(`决策 ${dp.id} 选项 ${o.id} 维度 ${d.side} 未登记`);
  }
}
// 守夜选项：维度标签 + 选项文案必须齐
const endings = pack.endings || {};
for (const b of pack.vigil?.beats || []) {
  for (const c of [...(b.choices || []), ...(b.next || [])]) {
    if (!b.choiceMeta?.[c]?.label) errors.push(`守夜第 ${b.beat} 拍选项 ${c} 缺 label（呈现层由包下发）`);
    if (b.choiceMeta?.[c]?.dimensions) for (const d of b.choiceMeta[c].dimensions) if (!dims.has(d.side)) errors.push(`守夜 ${c} 维度 ${d.side} 未登记`);
    const tr = b.transitions && b.transitions[c];
    if (!tr || (typeof tr.goBeat !== "number" && !tr.ending)) errors.push(`守夜第 ${b.beat} 拍选项 ${c} 缺 transitions（goBeat 或 ending）`);
    if (tr && tr.ending && !endings[tr.ending]) errors.push(`守夜 ${c} 指向未知结局 ${tr.ending}`);
  }
}
// 原型：affinity 键已登记，endingAffinity 指向真实结局
for (const a of pack.archetypes || []) {
  for (const k of Object.keys(a.affinity || {})) if (!dims.has(k)) errors.push(`原型 ${a.id} affinity 键 ${k} 未登记`);
  for (const k of Object.keys(a.endingAffinity || {})) if (!(k in endings)) errors.push(`原型 ${a.id} 指向未知结局 ${k}`);
}
// 呈现层完整性（页面零写死的最低要求）
for (const need of ["baker", "explore", "deduce", "bench", "vigil", "ending"]) {
  if (!pack.phaseMeta?.[need]) errors.push(`phaseMeta 缺 ${need} 段`);
}
// 第四阶段的交互必须匹配作品类型，避免把仪式/和解误编译成侦探证据链。
const deduceMode = pack.phaseMeta?.deduce?.mode;
if (deduceMode && !["deduction", "ritual"].includes(deduceMode)) {
  errors.push(`phaseMeta.deduce.mode 仅支持 deduction 或 ritual，当前为 ${deduceMode}`);
}
// 仪式条件可声明自己的候选项；候选必须来自已登记的事实或线索。
for (const slot of pack.chainSlots || []) {
  for (const id of slot.choices || []) {
    if (!factIds.has(id) && !clueIds.has(id)) errors.push(`链槽 ${slot.key} choices 引用未登记证据 ${id}`);
  }
}
// 结局必须有收束文案
for (const [k, e] of Object.entries(endings)) if (!e.closing) errors.push(`结局 ${k} 缺 closing 文案`);
// 知识卡授予事实须能被链槽接受（可空包跳过）
for (const kc of pack.knowledgeCards || []) {
  const slot = (pack.chainSlots || []).find((s) => s.label === kc.appliesTo.chainSlot || s.key === kc.appliesTo.chainSlot);
  if (!slot) errors.push(`知识卡 ${kc.id} 指向未知链槽 ${kc.appliesTo.chainSlot}`);
}
if (errors.length) {
  console.error("✗ 世界包交叉校验未过：\n  - " + errors.join("\n  - "));
  process.exit(1);
}

if (process.argv.includes("--check")) {
  console.log(`Pack validated: ${pack.meta.title}`);
  process.exit(0);
}

/* ---- 3. 落盘 ---- */
const CASES = resolve(HERE, "../build/app/cases");
writeFileSync(resolve(CASES, slug + ".json"), JSON.stringify(pack, null, 2), "utf8");
const js = `/* cases/${slug}.js — 由 scripts/build-pack.mjs 生成（勿手改） */\n(function (root) {\n  "use strict";\n  var CASE = ${JSON.stringify(pack)};\n  if (typeof module !== "undefined" && module.exports) module.exports = CASE;\n  root.__CASE__ = CASE;\n})(typeof globalThis !== "undefined" ? globalThis : this);\n`;
writeFileSync(resolve(CASES, slug + ".js"), js, "utf8");
console.log(`✓ 世界包「${pack.meta.title}」编译通过：${(pack.locations && Object.keys(pack.locations).length) || 0} 场景 / ${(pack.topics && Object.keys(pack.topics).length) || 0} 话题 / ${(pack.decisionPoints || []).length} 决策 / ${(pack.endings && Object.keys(pack.endings).length) || 0} 结局 → cases/${slug}.{json,js}`);
