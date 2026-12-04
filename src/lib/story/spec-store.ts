import type { StoryDocument, StoryGameSpec } from "./types";
import { StoryGameSpecSchema } from "./schema";
import zh from "./fixtures/demo-spec.json";
import en from "./fixtures/demo-spec.en.json";
import { paragraphs as zhParagraphs, demoSource as zhSource } from "./fixtures/demo-source.zh";
import { paragraphs as enParagraphs, demoSource as enSource } from "./fixtures/demo-source.en";
interface StoredSpec { spec: StoryGameSpec; doc: StoryDocument | null; savedAt: number; }
const store = new Map<string, StoredSpec>();
for (const [raw, paragraphs, source] of [[zh, zhParagraphs, zhSource], [en, enParagraphs, enSource]] as const) {
  const spec = StoryGameSpecSchema.parse(raw);
  store.set(spec.meta.id, { spec, doc: { title: source.title, paragraphs: [...paragraphs], language: source.language, source: { kind: "library", author: source.author, license: "Original Casefile story" } }, savedAt: Date.now() });
}
export function saveSpec(spec: StoryGameSpec, doc: StoryDocument | null) { store.set(spec.meta.id, { spec, doc, savedAt: Date.now() }); }
export function getSpec(id: string) { return store.get(id)?.spec ?? null; }
export function getDoc(id: string) { return store.get(id)?.doc ?? null; }
export function getParagraph(specId: string, paragraphId: string) { return getDoc(specId)?.paragraphs.find(p => p.id === paragraphId) ?? null; }
export function hasSpec(id: string) { return store.has(id); }
