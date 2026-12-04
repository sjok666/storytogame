// Pure transitions consume client-owned state and never call external services.
import type { RuntimeState, StoryGameSpec } from "./types";

export function initState(spec: StoryGameSpec): RuntimeState {
  const start = spec.scenes[0];
  return {
    specId: spec.meta.id,
    currentScene: start.id,
    visitedScenes: [start.id],
    clues: [],
    flags: [],
    dialog: {},
    truthHits: [],
  };
}

function hasAll(have: string[], need?: string[]): boolean {
  if (!need || need.length === 0) return true;
  return need.every((f) => have.includes(f));
}

function pushUnique(arr: string[], v: string): string[] {
  return arr.includes(v) ? arr : [...arr, v];
}

export interface MoveResult {
  state: RuntimeState;
  ok: boolean;
  arrivalText?: string;
  error?: string;
  code?: string;
}

export function moveTo(spec: StoryGameSpec, state: RuntimeState, targetSceneId: string): MoveResult {
  const current = spec.scenes.find((s) => s.id === state.currentScene);
  const target = spec.scenes.find((s) => s.id === targetSceneId);
  if (!current) return { state, ok: false, error: "The current scene is invalid.", code: "scene_not_found" };
  if (!target) return { state, ok: false, error: "Target scene does not exist.", code: "scene_not_found" };
  if (current && !current.connections.includes(targetSceneId) && targetSceneId !== state.currentScene) {
    return { state, ok: false, error: "The target scene is not connected to the current scene.", code: "scene_not_connected" };
  }
  const next: RuntimeState = {
    ...state,
    currentScene: targetSceneId,
    visitedScenes: pushUnique(state.visitedScenes, targetSceneId),
  };
  return { state: next, ok: true, arrivalText: target.arrivalText };
}

export interface HotspotResult {
  state: RuntimeState;
  ok: boolean;
  resultText?: string;
  unlockedClue?: string;
  newFlags?: string[];
  error?: string;
  code?: string;
}

export function triggerHotspot(spec: StoryGameSpec, state: RuntimeState, hotspotId: string): HotspotResult {
  const scene = spec.scenes.find((s) => s.id === state.currentScene);
  if (!scene) return { state, ok: false, error: "The current scene is invalid.", code: "scene_not_found" };
  const hs = scene.hotspots.find((h) => h.id === hotspotId);
  if (!hs) return { state, ok: false, error: "This hotspot does not exist in the current scene.", code: "hotspot_not_found" };

  if (!hasAll(state.flags, hs.requireFlags)) {
    return { state, ok: false, error: "This hotspot is locked until its prerequisites are met.", code: "hotspot_locked" };
  }

  let clues = state.clues;
  let unlockedClue: string | undefined;
  if (hs.unlockClue && !state.clues.includes(hs.unlockClue)) {
    clues = pushUnique(state.clues, hs.unlockClue);
    unlockedClue = hs.unlockClue;
  }

  let flags = state.flags;
  const newFlags: string[] = [];
  for (const f of hs.setFlags ?? []) {
    if (!flags.includes(f)) {
      flags = pushUnique(flags, f);
      newFlags.push(f);
    }
  }

  return {
    state: { ...state, clues, flags },
    ok: true,
    resultText: hs.resultText,
    unlockedClue,
    newFlags: newFlags.length ? newFlags : undefined,
  };
}

export function commitDialog(
  state: RuntimeState,
  charId: string,
  playerText: string,
  npcText: string,
  revealedClue?: string,
): RuntimeState {
  const prev = state.dialog[charId] ?? [];
  const clues = revealedClue ? pushUnique(state.clues, revealedClue) : state.clues;
  return {
    ...state,
    clues,
    dialog: {
      ...state.dialog,
      [charId]: [
        ...prev,
        { role: "player", text: playerText },
        { role: "npc", text: npcText, revealedClue },
      ],
    },
  };
}

export function commitTruthHits(state: RuntimeState, hitIds: string[]): RuntimeState {
  let truthHits = state.truthHits;
  for (const id of hitIds) truthHits = pushUnique(truthHits, id);
  return { ...state, truthHits };
}

export function truthScore(spec: StoryGameSpec, state: RuntimeState): number {
  return spec.truthFacts
    .filter((t) => state.truthHits.includes(t.id))
    .reduce((sum, t) => sum + t.weight, 0);
}

export function resolveEnding(spec: StoryGameSpec, state: RuntimeState): { endingId: string; state: RuntimeState } {
  const score = truthScore(spec, state);
  const rank: Record<string, number> = { TRUE: 3, NORMAL: 2, BAD: 1 };

  const eligible = spec.endings
    .filter((e) => {
      const okScore = e.conditions.minTruthHits === undefined || score >= e.conditions.minTruthHits;
      const okFlags = hasAll(state.flags, e.conditions.requireFlags);
      return okScore && okFlags;
    })
    .sort((a, b) => (rank[b.type] ?? 0) - (rank[a.type] ?? 0));
  const chosen =
    eligible[0] ??
    [...spec.endings].sort(
      (a, b) => (a.conditions.minTruthHits ?? 0) - (b.conditions.minTruthHits ?? 0),
    )[0];

  return { endingId: chosen.id, state: { ...state, ended: chosen.id } };
}
