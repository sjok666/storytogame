import { chatJson, llmConfigured } from "@/lib/llm";
import { StoryGameSpecSchema } from "./schema";
import type { StoryDocument, StoryGameSpec } from "./types";
import type { Language } from "@/lib/sources/types";
import { detectLanguage } from "./content";
import * as prompts from "./prompts";
import zh from "./fixtures/demo-spec.json";
import en from "./fixtures/demo-spec.en.json";

export type CompileStep = "analyze" | "design" | "compile" | "validate" | "done";
export interface CompileProgress { step: CompileStep; label: string; detail?: string; }
export interface CompileResult { spec: StoryGameSpec; mock: boolean; }

export function checkReferentialIntegrity(spec: StoryGameSpec, doc?: StoryDocument): string[] {
  const errors: string[] = [];
  const scenes = new Set(spec.scenes.map(s => s.id));
  const clues = new Set(spec.clues.map(c => c.id));
  const flags = new Set(spec.scenes.flatMap(s => s.hotspots.flatMap(h => h.setFlags ?? [])));
  const paragraphs = doc && new Set(doc.paragraphs.map(p => p.id));
  const check = (ids: string[], valid: Set<string>, location: string) => { for (const id of ids) if (!valid.has(id)) errors.push(`${location} references missing ID ${id}`); };
  for (const collection of [spec.scenes, spec.characters, spec.clues, spec.puzzles, spec.truthFacts, spec.endings, spec.scenes.flatMap(s => s.hotspots)]) {
    if (new Set(collection.map(e => e.id)).size !== collection.length) errors.push("Duplicate entity IDs");
  }
  for (const s of spec.scenes) {
    check(s.connections, scenes, `scene ${s.id}`);
    for (const h of s.hotspots) {
      if (h.unlockClue) check([h.unlockClue], clues, `hotspot ${h.id}`);
      check(h.requireFlags ?? [], flags, `hotspot ${h.id} flags`);
    }
  }
  for (const c of spec.characters) { check(c.presentIn, scenes, `character ${c.id}`); check(c.mustNotRevealBefore, flags, `character ${c.id} flags`); }
  for (const p of spec.puzzles) check(p.requiredClues, clues, `puzzle ${p.id}`);
  for (const e of spec.endings) check(e.conditions.requireFlags ?? [], flags, `ending ${e.id} flags`);
  if (paragraphs) for (const entry of [...spec.scenes, ...spec.characters, ...spec.clues, ...spec.puzzles, ...spec.truthFacts, ...spec.insights.foreshadows]) check(entry.ref.paragraphIds, paragraphs, "source reference");
  if (!spec.endings.some(e => e.type === "TRUE")) errors.push("Missing TRUE ending");
  // Compute the reachable fixed point, including flag gates, to detect deadlocks.
  const reached = new Set([spec.scenes[0].id]); const available = new Set<string>();
  let changed = true;
  while (changed) {
    const before = reached.size + available.size;
    for (const scene of spec.scenes.filter(s => reached.has(s.id))) {
      for (const id of scene.connections) if (scenes.has(id)) reached.add(id);
      for (const h of scene.hotspots) if ((h.requireFlags ?? []).every(f => available.has(f))) for (const f of h.setFlags ?? []) available.add(f);
    }
    changed = before !== reached.size + available.size;
  }
  if (reached.size !== scenes.size) errors.push("Unreachable scenes");
  for (const f of flags) if (!available.has(f)) errors.push(`Unreachable flag ${f}`);
  return errors;
}
function validate(raw: unknown, doc: StoryDocument) {
  const result = StoryGameSpecSchema.safeParse(raw);
  if (!result.success) throw new Error(result.error.issues.map(i => `${i.path.join(".")}: ${i.message}`).join("\n"));
  const errors = checkReferentialIntegrity(result.data, doc);
  if (errors.length) throw new Error(errors.join("\n"));
  return result.data;
}
export function demoFallback(language: Language = "en"): CompileResult {
  return { spec: StoryGameSpecSchema.parse(language === "zh" ? zh : en), mock: true };
}
export async function compileStory(doc: StoryDocument, opts: { specId: string; language?: Language; onProgress?: (p: CompileProgress) => void } = { specId: "" }): Promise<CompileResult> {
  const language = opts.language ?? detectLanguage(doc.paragraphs.map(p => p.text).join("\n"));
  const emit = (step: CompileStep, label: string, detail?: string) => opts.onProgress?.({ step, label, detail });
  if (!llmConfigured()) { emit("done", "Loaded the bundled demo", "mock"); return demoFallback(language); }
  const ids = { specId: opts.specId || `spec-${crypto.randomUUID()}`, generatedAt: new Date().toISOString() };
  try {
    emit("analyze", "Analyzing characters, timeline, and evidence");
    const analysis = JSON.stringify(await chatJson([{ role: "system", content: prompts.analyzeSystem(language) }, { role: "user", content: prompts.analyzeUser(doc, language) }], { temperature: 0.4 }));
    emit("design", "Designing scenes and investigation paths");
    const design = JSON.stringify(await chatJson([{ role: "system", content: prompts.designSystem(language) }, { role: "user", content: prompts.designUser(analysis, language) }], { temperature: 0.6 }));
    emit("compile", "Compiling the playable case");
    let raw = await chatJson([{ role: "system", content: prompts.compileSystem(language) }, { role: "user", content: prompts.compileUser(analysis, design, doc, ids, language) }]);
    emit("validate", "Validating structure and evidence references");
    let spec: StoryGameSpec;
    try { spec = validate(raw, doc); }
    catch (error) {
      emit("validate", "Repairing case structure");
      raw = await chatJson([{ role: "system", content: prompts.repairSystem(language) }, { role: "user", content: prompts.repairUser(JSON.stringify(raw), error instanceof Error ? error.message : "Invalid spec", language) }], { temperature: 0.2 });
      spec = validate(raw, doc);
    }
    Object.assign(spec.meta, { id: ids.specId, generatedAt: ids.generatedAt, language, sourceKind: doc.source.kind, source: { title: doc.title, author: doc.source.author, url: doc.source.url, license: doc.source.license } });
    emit("done", "Case compiled");
    return { spec, mock: false };
  } catch {
    emit("done", "Compilation unavailable; loaded the bundled demo", "mock");
    return demoFallback(language);
  }
}
