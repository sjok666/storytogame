import { library } from "./library";
import { wikisource } from "./wikisource";
import { gutenberg } from "./gutenberg";
import type { ContentProvider, Language, SourceHit } from "./types";
import { findGenre } from "./genres";
export type * from "./types";
export { providerStatus } from "./network";
export const providers: ContentProvider[] = [library, wikisource, gutenberg];
export function getProvider(kind: string) { return providers.find(p => p.kind === kind); }
export async function searchAll(q: string, lang: Language = "en"): Promise<SourceHit[]> {
  if (!q.trim()) return library.search("", lang);
  const genre = findGenre(q);
  const librarySearch = genre
    ? library.search("", lang).then(hits => hits.filter(hit => (genre.library as readonly string[]).includes(hit.id)))
    : library.search(q, lang);
  const results = await Promise.allSettled([librarySearch, wikisource.search(q, lang), gutenberg.search(q, lang)]);
  const titles = new Set<string>();
  return results.flatMap(r => r.status === "fulfilled" ? r.value : []).filter(hit => {
    const key = hit.title.toLowerCase().replace(/\s*\(abridged\)\s*/g, "").replace(/[^\p{L}\p{N}]/gu, "");
    if (titles.has(key)) return false;
    titles.add(key);
    return true;
  });
}
