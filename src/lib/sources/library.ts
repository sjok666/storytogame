import letter from "./library/purloined-letter";
import band from "./library/speckled-band";
import cross from "./library/blue-cross";
import league from "./library/red-headed-league";
import { demoSource } from "../story/fixtures/demo-source.zh";
import type { ContentProvider, SourceHit } from "./types";
import { splitSections } from "./sections";
import { featuredSources } from "../featured/packs";

// 沿用现有资料库和搜索提供方，精选案件可直接游玩，也可把原文导入工坊。
export const libraryEntries = [letter, band, cross, league, demoSource, ...featuredSources];
export const library: ContentProvider = {
  kind: "library",
  async search(q, lang) {
    const words = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
    return libraryEntries.filter(e => e.language === lang && words.every(w => `${e.title} ${e.author} ${e.text}`.toLowerCase().includes(w))).map(e => ({ source: "library", id: e.id, title: e.title, author: e.author, year: e.year, language: e.language, url: e.url || undefined, excerpt: excerptOf(e.text) } satisfies SourceHit));
  },
  async fetchWork(id) {
    const entry = libraryEntries.find(e => e.id === id);
    if (!entry) return null;
    const { text, ...metadata } = entry;
    return { hit: { ...metadata, source: "library", excerpt: excerptOf(text) }, sections: splitSections(text, entry.title).map(s => ({ id: s.id, title: s.title, charCount: s.text.length })) };
  },
  async fetchSection(id, sectionId) {
    const entry = libraryEntries.find(e => e.id === id);
    if (!entry) return null;
    const section = splitSections(entry.text, entry.title).find(s => s.id === sectionId);
    return section ? { title: section.title, text: section.text, author: entry.author, url: entry.url || undefined } : null;
  },
};

/** 摘要在 180 字符处截断，截断时补省略号。 */
function excerptOf(text: string): string {
  const clean = text.replace(/\s+/g, " ").trim();
  return clean.length > 180 ? clean.slice(0, 179).trimEnd() + "…" : clean;
}
