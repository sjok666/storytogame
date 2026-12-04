import type { ContentProvider, SourceHit } from "./types";
import { request } from "./network";
import { splitSections } from "./sections";
import { findGenre } from "./genres";

interface Book { id: number; title: string; authors: { name: string; birth_year?: number; death_year?: number }[]; languages: string[]; formats: Record<string, string>; subjects?: string[]; bookshelves?: string[]; summaries?: string[]; }
function hit(book: Book): SourceHit {
  const summary = book.summaries?.[0]?.trim();
  const excerpt = summary && (summary.length > 180 ? summary.slice(0, 179).trimEnd() + "…" : summary);
  return { source: "gutenberg", id: String(book.id), title: book.title, author: book.authors?.map(a => a.name).join(", "), excerpt, language: "en", url: `https://www.gutenberg.org/ebooks/${book.id}` };
}
const plainText = (book: Book) => book.formats?.["text/plain; charset=utf-8"] ?? book.formats?.["text/plain"];
const literarySubject = /\b(?:fiction|short stories|novels|detective|mystery|thrillers?|ghost stories|essays|memoirs|travelogues)\b/i;
export function stripGutenberg(text: string) {
  return text.replace(/^\uFEFF/, "").replace(/^[\s\S]*?\*\*\*\s*START OF[^\n]*(?:\n|$)/i, "").replace(/\*\*\*\s*END OF[\s\S]*$/i, "").trim();
}
async function load(id: string) {
  if (!/^\d+$/.test(id)) return null;
  const book = await request<Book>("gutenberg", `https://gutendex.com/books/${id}/`);
  if (!book || typeof book.title !== "string" || !book.formats) return null;
  const format = plainText(book);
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
      const genre = findGenre(q);
      // Gutendex 的 search 匹配书名和作者，题材词应走 topic。
      const params = new URLSearchParams({ languages: "en", ...(genre ? { topic: genre.topic } : { search: q.trim() }) });
      const data = await request<{ results: Book[] }>("gutenberg", `https://gutendex.com/books/?${params}`);
      return (data?.results ?? []).filter(book => book.languages?.includes("en") && plainText(book) &&
        [...(book.subjects ?? []), ...(book.bookshelves ?? [])].some(subject => literarySubject.test(subject) && !/non[- ]?fiction/i.test(subject))).map(hit);
    } catch { return []; }
  },
  async fetchWork(id) {
    try { const work = await load(id); return work && { hit: work.hit, sections: work.sections.map(s => ({ id: s.id, title: s.title, charCount: s.text.length })) }; } catch { return null; }
  },
  async fetchSection(id, sectionId) {
    try { const work = await load(id); const section = work?.sections.find(s => s.id === sectionId); return section && work ? { title: section.title, text: section.text, url: work.hit.url, author: work.hit.author } : null; } catch { return null; }
  },
};
