export type SourceKind = "paste" | "wikisource" | "gutenberg" | "library";
export type Language = "en" | "zh";
export interface SourceHit { source: SourceKind; id: string; title: string; author?: string; year?: string; excerpt?: string; url?: string; language: Language; }
export interface SourceSection { id: string; title: string; charCount: number; }
export interface FetchedWork { hit: SourceHit; sections: SourceSection[]; }
export interface ContentProvider {
  kind: SourceKind;
  search(q: string, lang: Language): Promise<SourceHit[]>;
  fetchWork(id: string): Promise<FetchedWork | null>;
  fetchSection(id: string, sectionId: string): Promise<{ title: string; text: string; url?: string; author?: string } | null>;
}
