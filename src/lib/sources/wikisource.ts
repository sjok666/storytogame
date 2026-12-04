import type { ContentProvider, Language, SourceHit } from "./types";
import { request } from "./network";
import { splitSections } from "./sections";
import { findGenre, wikisourceWorks, type CatalogWork } from "./genres";

export function decodeEntities(text: string): string {
  const named: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " ", mdash: "—", ndash: "–", lsquo: "‘", rsquo: "’", ldquo: "“", rdquo: "”", hellip: "…" };
  return text.replace(/&(#x[\da-f]+|#\d+|\w+);/gi, (all, key: string) => {
    if (!key.startsWith("#")) return named[key] ?? all;
    const n = key[1].toLowerCase() === "x" ? parseInt(key.slice(2), 16) : Number(key.slice(1));
    return n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : "";
  });
}

// Track nested tags so discarded template content cannot leak into the story.
export function htmlToText(html: string): string {
  const stack: { tag: string; hidden: boolean }[] = [];
  let output = "";
  for (const token of html.replace(/<!--[\s\S]*?-->/g, "").match(/<[^>]*>|[^<]+/g) ?? []) {
    if (!token.startsWith("<")) { if (!stack.some(s => s.hidden)) output += token; continue; }
    const match = token.match(/^<\s*(\/?)\s*([\w-]+)/);
    if (!match) continue;
    const [, close, raw] = match;
    const tag = raw.toLowerCase();
    if (close) {
      const index = stack.map(s => s.tag).lastIndexOf(tag);
      if (index >= 0) stack.splice(index);
      if (!stack.some(s => s.hidden) && /^(p|div|h[1-6]|li|section)$/.test(tag)) output += "\n\n";
    } else {
      const hidden = /^(table|script|style|nav|header|footer|sup)$/.test(tag) || /(?:ws-noexport|mw-editsection|reference|reflist|references|navbox|navigation|header-container|ws-header|sis-header|noprint|printfooter|catlinks|toc)/i.test(token) || /(?:role=["']navigation|aria-hidden=["']true)/i.test(token);
      if (!/^(br|hr|img|meta|link|input|wbr)$/.test(tag) && !token.endsWith("/>")) stack.push({ tag, hidden });
      if (tag === "br" && !stack.some(s => s.hidden)) output += "\n";
    }
  }
  return decodeEntities(output).replace(/[\t ]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{3,}/g, "\n\n").trim();
}
function identity(id: string) {
  const match = id.match(/^(en|zh):([\s\S]+)$/);
  return match ? { lang: match[1] as Language, title: match[2] } : null;
}
function makeHit(title: string, lang: Language): SourceHit {
  return { source: "wikisource", id: `${lang}:${title}`, title, language: lang, url: `https://${lang}.wikisource.org/wiki/${encodeURIComponent(title.replace(/ /g, "_"))}` };
}

const literaryCategory = /(?:小[說说]|散文|[筆笔][記记]|[隨随][筆笔]|fiction|(?:short|ghost) stories|novels|novellas|essays|memoirs|travelogues)/iu;
const documentTitle = /(?:判[決决][書书]|裁定[書书]|[調调]解[書书]|行政[處处][罰罚]|通知$|公告$|公[報报]$|法規$|法[规]|條例$|条例$|司法解[釋释]|court (?:decision|judgment)|regulations?$|statutes?$)/iu;

async function searchLiteraryPages(queryText: string, lang: Language) {
  const api = `https://${lang}.wikisource.org/w/api.php`;
  const query = new URLSearchParams({ action: "query", list: "search", srsearch: queryText, srnamespace: "0", srlimit: "20", format: "json", origin: "*" });
  const data = await request<{ query?: { search: { title: string; snippet?: string }[] } }>("wikisource", `${api}?${query}`);
  const candidates = (data?.query?.search ?? []).filter(({ title }) => !documentTitle.test(title) && !/^(Index|Page|Author|索引|頁|页|作者):/i.test(title));
  if (!candidates.length) return [];

  // 查询结果和章节所属作品一起核对。正文偶然提到关键词的公文不能进入故事结果。
  const titles = new Set(candidates.flatMap(({ title }) => [title, title.split("/")[0]]));
  const categories = new URLSearchParams({ action: "query", prop: "categories", titles: [...titles].join("|"), cllimit: "max", format: "json", formatversion: "2", origin: "*" });
  const metadata = await request<{ query?: { pages?: { title: string; categories?: { title: string }[] }[] } }>("wikisource", `${api}?${categories}`);
  const works = new Set(wikisourceWorks[lang].map(({ title }) => title));
  for (const page of metadata?.query?.pages ?? []) {
    if (page.categories?.some(({ title }) => literaryCategory.test(title) && !/non[- ]?fiction/i.test(title))) works.add(page.title);
  }
  return candidates.filter(({ title }) => works.has(title) || works.has(title.split("/")[0]))
    .map(({ title, snippet }) => ({ ...makeHit(title, lang), excerpt: htmlToText(snippet ?? "") }));
}
async function page(id: string) {
  const info = identity(id);
  if (!info) return null;
  const query = new URLSearchParams({ action: "parse", page: info.title, prop: "text|sections", format: "json", redirects: "1" });
  const data = await request<{ parse?: { title: string; text: { "*": string }; sections?: { anchor: string; line: string }[] } }>("wikisource", `https://${info.lang}.wikisource.org/w/api.php?${query}`);
  if (!data?.parse?.text?.["*"]) return null;
  const html = data.parse.text["*"];
  const title = data.parse.title;
  const children = new Map<string, string>();
  // Other main-namespace pages linked from this one; used when the page is a versions/disambiguation stub.
  const related = new Map<string, string>();
  for (const match of html.matchAll(/<a\b[^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)) {
    try {
      const url = new URL(decodeEntities(match[1]), `https://${info.lang}.wikisource.org`);
      const child = decodeURIComponent(url.pathname.replace(/^\/wiki\//, "")).replace(/_/g, " ");
      if (url.hostname !== `${info.lang}.wikisource.org` || !url.pathname.startsWith("/wiki/") || url.hash) continue;
      if (child.startsWith(`${title}/`)) children.set(child, htmlToText(match[2]) || child.slice(title.length + 1));
      else if (!child.includes(":") && child !== title) related.set(child, htmlToText(match[2]) || child);
    } catch { /* Ignore malformed page links. */ }
  }
  const text = htmlToText(html);
  return { hit: makeHit(title, info.lang), children, related, isStub: text.length < STUB_CHARS, sections: splitSections(text, title) };
}

/** Drops Wikisource UI leftovers ("Layout 2") and bare chapter numerals at the top of a story. */
function cleanStoryText(text: string): string {
  const blocks = text.split(/\n{2,}/);
  let start = 0;
  while (start < blocks.length && start < 4 && /^(Layout \d+|[IVXLC]+\.?|\d+\.?)$/i.test(blocks[start].trim())) start++;
  return blocks.slice(start).filter(b => !/^Layout \d+$/i.test(b.trim())).join("\n\n");
}

/** Pages shorter than this with no subpages are treated as link hubs (versions, disambiguation). */
const STUB_CHARS = 1500;

type Page = NonNullable<Awaited<ReturnType<typeof page>>>;

/** Follows single-link stubs (e.g. "Title" -> "Title (1927)") so the reader lands on real content. */
async function resolvePage(id: string, depth = 0): Promise<Page | null> {
  const work = await page(id);
  if (!work) return null;
  if (depth < 2 && !work.children.size && work.isStub && work.related.size === 1) {
    const [only] = work.related.keys();
    return (await resolvePage(`${work.hit.language}:${only}`, depth + 1)) ?? work;
  }
  return work;
}

/** Linked pages a reader can pick from: subpages first, otherwise related pages of a stub. */
function pickable(work: Page): Map<string, string> {
  if (work.children.size) return work.children;
  if (work.isStub && work.related.size) return work.related;
  return new Map();
}
export const wikisource: ContentProvider = {
  kind: "wikisource",
  async search(q, lang) {
    const keyword = q.normalize("NFKC").trim().toLowerCase();
    if (!keyword) return [];
    const genre = findGenre(keyword);
    const titles = (work: CatalogWork) => [work.title, ...(work.titleAliases ?? [])].map(title => title.toLowerCase());
    const works: CatalogWork[] = wikisourceWorks[lang];
    const exactWork = works.find(work => titles(work).includes(keyword));
    const catalog = (exactWork ? [exactWork] : works)
      .filter(work => genre ? genre.id === "fiction" || work.tags.includes(genre.id) : [...titles(work), ...(work.aliases ?? [])].some(title => title.toLowerCase().includes(keyword)))
      .map(work => ({ ...makeHit(work.title, lang), excerpt: work.excerpt }));
    // 确认是书名时直接返回作品首页，点击后再选章，避免把旁引和附录混进搜索结果。
    if (genre || exactWork) return catalog;
    try {
      const remote = await searchLiteraryPages(q.trim(), lang);
      return [...catalog, ...remote.filter(hit => !catalog.some(work => work.id === hit.id))];
    } catch { return catalog; }
  },
  async fetchWork(id) {
    try {
      const work = await resolvePage(id);
      if (!work) return null;
      const lang = work.hit.language;
      const links = pickable(work);
      return { hit: work.hit, sections: links.size ? [...links].map(([title, label]) => ({ id: `${lang}:${title}`, title: label, charCount: 0 })) : work.sections.map(s => ({ id: s.id, title: s.title, charCount: s.text.length })) };
    } catch { return null; }
  },
  async fetchSection(id, sectionId) {
    try {
      const work = await resolvePage(id);
      if (!work) return null;
      const links = pickable(work);
      if (links.size) {
        const child = identity(sectionId);
        if (!child || child.lang !== work.hit.language || !links.has(child.title)) return null;
        const subpage = await resolvePage(sectionId);
        if (!subpage) return null;
        const text = cleanStoryText(subpage.sections.map(s => s.text).join("\n\n"));
        return { title: links.get(child.title) || subpage.hit.title.split("/").pop()!, text, url: subpage.hit.url };
      }
      const section = work.sections.find(s => s.id === sectionId);
      return section ? { title: section.title, text: section.text, url: work.hit.url } : null;
    } catch { return null; }
  },
};
