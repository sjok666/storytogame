import { strings } from "./strings";
import { outputLanguage } from "./prompts";

import { chatJson, llmConfigured } from "@/lib/llm";
import { truthScore } from "./runtime";
import type { RuntimeState, StoryGameSpec } from "./types";

export interface TruthReveal {
  id: string;
  text: string;
  weight: number;
  hit: boolean;
}

export interface ForeshadowReveal {
  text: string;
  paragraphIds: string[];
  note?: string;
}

export interface StoryReport {
  endingId: string;
  endingTitle: string;
  endingType: "BAD" | "NORMAL" | "TRUE";
  closing: string;
  restorePercent: number;
  hitWeight: number;
  totalWeight: number;
  cluesFound: number;
  cluesTotal: number;
  coreCluesFound: number;
  coreCluesTotal: number;
  scenesVisited: number;
  scenesTotal: number;
  truths: TruthReveal[];
  theme: string;
  motifs: string[];
  foreshadows: ForeshadowReveal[];
  comment: string;
  mock?: boolean;
}

const REPORT_SYSTEM = `Write a concise closing case note in the second person, two or three sentences. Reflect on the ending, the investigation and the theme without treating unrecognised facts as discoveries. Return only JSON {"comment":"..."}.`;

export async function buildReport(spec: StoryGameSpec, state: RuntimeState): Promise<StoryReport> {
  const ending =
    spec.endings.find((e) => e.id === state.ended) ?? spec.endings[0];

  const totalWeight = spec.truthFacts.reduce((sum, t) => sum + t.weight, 0);
  const hitWeight = truthScore(spec, state);
  const restorePercent = totalWeight > 0 ? Math.round((hitWeight / totalWeight) * 100) : 0;

  const truths: TruthReveal[] = spec.truthFacts.map((t) => ({
    id: t.id,
    text: t.text,
    weight: t.weight,
    hit: state.truthHits.includes(t.id),
  }));

  const coreClues = spec.clues.filter((c) => c.isCore);
  const foreshadows: ForeshadowReveal[] = spec.insights.foreshadows.map((f) => ({
    text: f.text,
    paragraphIds: f.ref.paragraphIds,
    note: f.ref.note,
  }));

  let comment = strings[spec.meta.language].report(ending.type, restorePercent);
  let mock = false;

  if (llmConfigured()) {
    try {
      const hitTexts = truths.filter((t) => t.hit).map((t) => t.text);
      const raw = await chatJson<{ comment: string }>([
        { role: "system", content: REPORT_SYSTEM + " " + outputLanguage(spec.meta.language) },
        {
          role: "user",
          content: JSON.stringify({ ending: ending.title, type: ending.type, restorePercent, theme: spec.insights.theme, discoveredFacts: hitTexts }),
        },
      ]);
      if (typeof raw.comment === "string" && raw.comment.trim()) comment = raw.comment.slice(0, 800);
      else mock = true;
    } catch {
      mock = true;
    }
  } else {
    mock = true;
  }

  return {
    endingId: ending.id,
    endingTitle: ending.title,
    endingType: ending.type,
    closing: ending.closing,
    restorePercent,
    hitWeight,
    totalWeight,
    cluesFound: state.clues.length,
    cluesTotal: spec.clues.length,
    coreCluesFound: state.clues.filter((id) => coreClues.some((c) => c.id === id)).length,
    coreCluesTotal: coreClues.length,
    scenesVisited: state.visitedScenes.length,
    scenesTotal: spec.scenes.length,
    truths,
    theme: spec.insights.theme,
    motifs: spec.insights.motifs,
    foreshadows,
    comment,
    mock,
  };
}
