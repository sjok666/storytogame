import { getProvider } from "@/lib/sources";
import type { Language, SourceKind } from "@/lib/sources";
import type { StoryDocument } from "./types";
import { StoryError } from "./errors";

export function detectLanguage(text: string): Language {
  const letters = text.match(/\p{L}/gu) ?? [];
  const cjk = text.match(/[\u3400-\u9fff]/g) ?? [];
  return cjk.length / Math.max(1, letters.length) > 0.3 ? "zh" : "en";
}
export function splitParagraphs(text: string): { id: string; text: string }[] {
  return text.replace(/\r\n?/g, "\n").split(/\n\s*\n/).flatMap(b => b.length > 600 ? b.split(/\n/) : [b]).map(b => b.trim()).filter(Boolean).map((text, i) => ({ id: `p${String(i + 1).padStart(3, "0")}`, text }));
}
export function fromPaste(text: string, title?: string): StoryDocument {
  return { title: title?.trim() || text.trim().split("\n")[0].slice(0, 80) || "Untitled story", language: detectLanguage(text), paragraphs: splitParagraphs(text), source: { kind: "paste" } };
}
export interface ImportInput { text?: string; title?: string; source?: SourceKind; id?: string; sectionId?: string; }
export function validateText(text: string) {
  if (text.length > 20_000) throw new StoryError("Story text must not exceed 20,000 characters.", "text_too_long");
  if (text.trim().length < 80) throw new StoryError("Story text must contain at least 80 characters.", "text_too_short", 422);
}
export function truncateSection(text: string) {
  if (text.length <= 20_000) return { text, truncated: false };
  const prefix = text.slice(0, 20_000);
  const boundary = [...prefix.matchAll(/\n\s*\n/g)].at(-1)?.index;
  // An overlong single paragraph has no earlier boundary; keep a bounded excerpt.
  return { text: prefix.slice(0, boundary && boundary > 0 ? boundary : 20_000).trimEnd(), truncated: true };
}
export async function buildDocument(input: ImportInput): Promise<StoryDocument> {
  if (typeof input.text === "string") {
    validateText(input.text);
    return fromPaste(input.text, input.title);
  }
  const provider = input.source && getProvider(input.source);
  if (!provider || !input.id || !input.sectionId) throw new StoryError("Provide text or a source, work ID, and section ID.", "bad_request");
  const section = await provider.fetchSection(input.id, input.sectionId);
  if (!section) throw new StoryError("The requested source section is unavailable.", "source_unavailable", 503);
  const excerpt = truncateSection(section.text);
  validateText(excerpt.text);
  const doc = fromPaste(excerpt.text, section.title);
  doc.source = { kind: provider.kind, url: section.url, author: section.author, license: provider.kind === "library" && doc.language === "zh" ? "Original Casefile story" : "Public domain source; check local terms" };
  if (excerpt.truncated) doc.truncated = true;
  return doc;
}
