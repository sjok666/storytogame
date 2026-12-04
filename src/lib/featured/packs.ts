import band from "./cases/speckled-band.json";
import lamp from "./cases/lamplighter.json";
import ghost from "./cases/canterville.json";
import type { FeaturedSlug } from "./catalog";
import originals from "./original-sources.json";

type Reference = string | number;
type Quote = string | { text: string; line?: Reference };
type ImageSpot = { id?: string; t?: string; label?: string; ok?: boolean; bad?: string; x: number; y: number; w?: number; h?: number };
type Option = { id: string; label: string; line?: string };

export interface CasePack {
  meta: { title: string; subtitle: string; source: string; sourceUrl?: string; license: string };
  intro: { kicker: string; title: string; text: string; button: string };
  storyPages: {
    type: "text" | "choice" | "hotspot" | "dedscene";
    chapter?: string;
    lines?: { t: string; sp?: string | null; pid?: string | null }[];
    bg?: string;
    scene?: string;
    grants?: string[];
    prompt?: string;
    conclusion?: string;
    options?: { t: string; ok: boolean; bad?: string }[];
    hotspots?: ImageSpot[];
  }[];
  assets?: { scenes?: Record<string, string>; characters?: Record<string, string> };
  topics: Record<string, { label: string; fact: string; line?: Reference; answer?: { reply: string; beat?: string } }>;
  locations: Record<string, { name: string; desc: string; arriveText?: string; companion?: string; hotspots: string[]; exits: string[]; hotspotsMeta?: Record<string, ImageSpot> }>;
  clues: Record<string, { title: string; note: string; inspect?: string; line?: Reference; core?: boolean; quote?: Quote }>;
  factLabels?: Record<string, string>;
  phaseMeta: {
    baker: { title: string; intro: string; personaName?: string; personaId?: string; departDone: string; departIncomplete: string };
    explore: { title: string; deduceButton?: string; collectFirst?: string };
    deduce: { title: string; intro?: string; toVigil?: string };
    vigil: { title: string };
    ending: { truthHeader?: string; restart: string };
  };
  decisionPoints?: { id: string; prompt: string; options: Option[] }[];
  deductionScene?: { image: string; hotspots: ImageSpot[] };
  deductions?: { id: string; conclusion: string; prompt: string; answerId: string; fact: string; factLabel: string; line?: Reference; quote?: Quote }[];
  chainSlots: { key: string; label: string }[];
  interrogation?: Record<string, { scene: string; prompt: string; hint: string; confirm: string }>;
  clueMedia?: { props?: Record<string, string> };
  accusation?: { options: Option[] };
  hypotheses?: {
    id: string; statement: string; hint: string; evidence: string[];
    expected: Record<string, string>; feedback: Record<string, Record<string, string>>;
  }[];
  knowledgeCards?: {
    id: string; point: { location: string; requireClue?: string; prompt: string };
    card: { title: string; text: string; source?: string };
    appliesTo: { grantFact: string; factLabel: string };
  }[];
  vigil: { beats: { beat: number; narr: string; ref?: string; lockHint?: string; choiceMeta?: Record<string, { label: string }> }[] };
  sceneRefs?: Record<string, { title: string; image?: string; line?: Reference; quote?: Quote }>;
  endings: Record<string, { title: string; closing: string; type: string }>;
  finale?: { image: string; title: string; death: string[]; reveals: { text: string }[] };
  characters: { id: string; name: string; role: string; portrait: string; voicePrompt?: string }[];
  relations?: { id: string; from: string; to: string; type: string; secret?: boolean; basis?: string; changeNote?: string }[];
  kg?: {
    entities: { id: string; name: string; desc?: string }[];
    relations: { source: string; target: string; type?: string; label?: string }[];
    events: { id: string; name: string; desc?: string }[];
  };
}

// 完整数据只由服务端导入，玩家收到的字段由当前游戏阶段决定。
export const packs = { "speckled-band": band, lamplighter: lamp, canterville: ghost } as unknown as Record<FeaturedSlug, CasePack>;

export function sourcePassage(slug: FeaturedSlug, reference?: Reference, quote?: Quote) {
  if (quote) return typeof quote === "string" ? quote : quote.text;
  if (!reference || slug === "lamplighter") return undefined;
  const match = /^L(\d+)(?:-L?(\d+))?$/.exec(String(reference).replace(/^STY-/, ""));
  if (!match) return undefined;
  const first = Number(match[1]);
  const last = Number(match[2] ?? match[1]);
  return originals[slug].split("\n").slice(first - 1, Math.min(last, first + 25)).join(" ").replace(/\s+/g, " ").trim() || undefined;
}

export const featuredSources = [
  {
    id: "lamplighter", title: "The Lamplighter", author: "The Case Archive contributors", language: "en" as const,
    text: packs.lamplighter.storyPages.flatMap((page) => page.lines ?? [])
      .map((line) => line.sp ? `${line.sp}: ${line.t}` : line.t).join("\n\n"),
  },
  {
    id: "canterville", title: "The Canterville Ghost", author: "Oscar Wilde", year: "1887", language: "en" as const,
    url: ghost.meta.sourceUrl,
    text: originals.canterville.replaceAll("\n\n", "\n"),
  },
];
