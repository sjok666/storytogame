// Accept client-owned state defensively without storing per-player sessions.
import type { Clue, DialogTurn, RuntimeState, StoryGameSpec } from "./types";

export interface PublicClueDetail {
  id: string;
  title: string;
  text: string;
  isCore: boolean;
  paragraphIds: string[];
  note?: string;
}

export function toPublicClueDetail(clue: Clue): PublicClueDetail {
  return {
    id: clue.id,
    title: clue.title,
    text: clue.text,
    isCore: clue.isCore,
    paragraphIds: clue.ref.paragraphIds,
    note: clue.ref.note,
  };
}

function strArr(v: unknown): string[] {
  return Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === "string"))] : [];
}

function coerceDialog(v: unknown): Record<string, DialogTurn[]> {
  if (!v || typeof v !== "object") return {};
  const out: Record<string, DialogTurn[]> = {};
  for (const [k, turns] of Object.entries(v as Record<string, unknown>)) {
    if (!Array.isArray(turns)) continue;
    out[k] = turns
      .filter((t): t is DialogTurn => !!t && typeof t === "object" && "role" in t && "text" in t)
      .map((t) => ({
        role: t.role === "npc" ? "npc" : "player",
        text: String(t.text).slice(0, 500),
        revealedClue: typeof t.revealedClue === "string" ? t.revealedClue : undefined,
      }));
  }
  return out;
}

export function coerceState(raw: unknown, spec: StoryGameSpec): RuntimeState {
  const s = (raw ?? {}) as Partial<RuntimeState>;
  const startId = spec.scenes[0].id;
  const sceneOk = typeof s.currentScene === "string" && spec.scenes.some((sc) => sc.id === s.currentScene);
  const visited = strArr(s.visitedScenes).filter(id => spec.scenes.some(scene => scene.id === id));
  const knownFlags = new Set(spec.scenes.flatMap(scene => scene.hotspots.flatMap(h => h.setFlags ?? [])));
  return {
    specId: spec.meta.id,
    currentScene: sceneOk ? (s.currentScene as string) : startId,
    visitedScenes: visited.length ? visited : [startId],
    clues: strArr(s.clues).filter(id => spec.clues.some(clue => clue.id === id)),
    flags: strArr(s.flags).filter(id => knownFlags.has(id)),
    dialog: coerceDialog(s.dialog),
    truthHits: strArr(s.truthHits).filter(id => spec.truthFacts.some(fact => fact.id === id)),
    ended: spec.endings.some(ending => ending.id === s.ended) ? s.ended : undefined,
  };
}

export function restorePercent(spec: StoryGameSpec, hitWeight: number): number {
  const total = spec.truthFacts.reduce((sum, t) => sum + t.weight, 0);
  return total > 0 ? Math.round((hitWeight / total) * 100) : 0;
}
