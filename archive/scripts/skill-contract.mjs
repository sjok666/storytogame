import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";

const reference = new URL("../../.kiro/skills/case-archive-adaptation/references/generation.md", import.meta.url);
const document = readFileSync(reference, "utf8");
const sections = new Map([...document.matchAll(/^## (\w+)\s*\n([\s\S]*?)(?=^## |$(?![\s\S]))/gm)]
  .map(([, stage, rules]) => [stage, rules.trim()]));

// 修改 Skill 规则会产生新的检查点，旧模型结果不能跨规则直接复用。
export const skillRevision = createHash("sha256").update(document).digest("hex");

export function skillInstructions(stage) {
  const rules = sections.get(stage);
  if (!rules || !sections.get("Shared")) throw new Error(`Missing case generation skill stage: ${stage}`);
  return `${sections.get("Shared")}\n\n${rules}`;
}
