import type { ContentProvider, SourceHit } from "./types";
import { request } from "./network";
import { splitSections } from "./sections";

interface Book { id: number; title: string; authors: { name: string; birth_year?: number; death_year?: number }[]; languages: string[]; formats: Record<string, string>; }
function hit(book: Book): SourceHit {
  return { source: "gutenberg", id: String(book.id), title: book.title, author: book.authors?.map(a => a.name).join(", "), language: "en", url: `https://www.gutenberg.org/ebooks/${book.id}` };
}
export function stripGutenberg(text: string) {
  return text.replace(/^\uFEFF/, "").replace(/^[\s\S]*?\*\*\*\s*START OF[^\n]*(?:\n|$)/i, "").replace(/\*\*\*\s*END OF[\s\S]*$/i, "").trim();
}
async function load(id: string) {
  if (!/^\d+$/.test(id)) return null;
  const book = await request<Book>("gutenberg", `https://gutendex.com/books/${id}/`);
  if (!book || typeof book.title !== "string" || !book.formats) return null;
  const format = book.formats["text/plain; charset=utf-8"] ?? book.formats["text/plain"];
  if (!format) return null;
  const url = new URL(format);
  if (!/^https?:$/.test(url.protocol) || !(url.hostname === "gutenberg.org" || url.hostname.endsWith(".gutenberg.org"))) return null;
  const text = await request<string>("gutenberg", url.href, "text");
  if (!text) return null;
  return { hit: hit(book), sections: splitSections(stripGutenberg(text), book.title) };
}
export const gutenberg: ContentProvider = {
  kind: "gutenberg",
  async search(q, lang) {
    if (lang !== "en" || !q.trim()) return [];
    try {
      const url = `https://gutendex.com/books/?search=${encodeURIComponent(q)}&languages=en`;
      let data = await request<{ results: Book[] }>("gutenberg", `${url}&topic=detective`);
      if (data && Array.isArray(data.results) && !data.results.length) data = await request("gutenberg", url);
      return (data?.results ?? []).filter(b => b.languages?.includes("en")).map(hit);
    } catch { return []; }
  },
  async fetchWork(id) {
    try { const work = await load(id); return work && { hit: work.hit, sections: work.sections.map(s => ({ id: s.id, title: s.title, charCount: s.text.length })) }; } catch { return null; }
  },
  async fetchSection(id, sectionId) {
    try { const work = await load(id); const section = work?.sections.find(s => s.id === sectionId); return section && work ? { title: section.title, text: section.text, url: work.hit.url, author: work.hit.author } : null; } catch { return null; }
  },
};
