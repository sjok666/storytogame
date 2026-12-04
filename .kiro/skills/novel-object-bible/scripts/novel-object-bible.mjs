#!/usr/bin/env node
// novel-object-bible：将 novel-art 的 props 统一成页面和运行时共用的物件档案。
// 图片是否真实存在由资产清单或构建器确认，提示词本身不代表图片已生成。
import { readFileSync } from "node:fs";

function readJson(file) { return JSON.parse(readFileSync(file, "utf8").replace(/^\uFEFF/, "")); }

export function buildObjectBible(art) {
  const props = Array.isArray(art) ? art : (art.props || art.objects || []);
  return {
    source: art.source || "未标注",
    objects: props.map((p, i) => ({
      id: p.id || `P${String(i + 1).padStart(2, "0")}`,
      name: p.name || `未命名物件 ${i + 1}`,
      kind: p.kind || "关键物件",
      asset: p.asset || p.image?.asset || "",
      location: (p.relatedScenes || p.locations || [])[0] || "待绑定场景",
      role: p.role || "线索",
      significance: p.significance || p.summary || "待补充物件在推理中的意义。",
      state: (p.states || []).map((s) => s.state || s).join("、") || "初始状态待补充",
      evidence: (p.evidence || p.anchors || []).map((e) => ({ text: e.text || e.desc || e.name || "", anchor: e.anchor || "待补原文锚点" })),
      core: p.core !== false,
      prompt: p.prompt || p.image?.prompt || "",
      negativePrompt: p.negativePrompt || p.image?.negativePrompt || "",
    })),
  };
}

export function validateObjectBible(doc) {
  const errors = [];
  const ids = new Set();
  for (const object of doc.objects || []) {
    if (!object.id || !object.name) errors.push("物件缺少 id/name");
    if (ids.has(object.id)) errors.push(`${object.id} 重复`);
    ids.add(object.id);
    if (!Array.isArray(object.evidence) || !object.evidence.length) errors.push(`${object.id || object.name} 缺少 evidence`);
  }
  return errors;
}

const [command, input] = process.argv.slice(2);
if (command === "seed") {
  if (!input) throw new Error("用法：seed <art.json>");
  console.log(JSON.stringify(buildObjectBible(readJson(input)), null, 2));
} else if (command === "validate") {
  if (!input) throw new Error("用法：validate <objects.json>");
  const errors = validateObjectBible(readJson(input));
  if (errors.length) { console.error(errors.map((x) => `✗ ${x}`).join("\n")); process.exitCode = 1; }
  else console.log("✓ 核心物件结构通过校验");
} else {
  console.error("用法：novel-object-bible.mjs seed <art.json> | validate <objects.json>");
  process.exitCode = 1;
}
