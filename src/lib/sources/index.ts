import { library } from "./library";
import { wikisource } from "./wikisource";
import { gutenberg } from "./gutenberg";
import type { ContentProvider, Language, SourceHit } from "./types";
export type * from "./types";
export { providerStatus } from "./network";
export const providers: ContentProvider[] = [library, wikisource, gutenberg];
export function getProvider(kind: string) { return providers.find(p => p.kind === kind); }
export async function searchAll(q: string, lang: Language = "en"): Promise<SourceHit[]> {
  if (!q.trim()) return library.search("", lang);
  const results = await Promise.allSettled(providers.map(p => p.search(q, lang)));
  const titles = new Set<string>();
  return results.flatMap(r => r.status === "fulfilled" ? r.value : []).filter(hit => {
    const key = hit.title.toLowerCase().replace(/\s*\(abridged\)\s*/g, "").replace(/[^\p{L}\p{N}]/gu, "");
    if (titles.has(key)) return false;
    titles.add(key);
    return true;
  });
}
