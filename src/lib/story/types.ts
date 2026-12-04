// Domain types derive from zod; public projections explicitly omit private evidence.
import { z } from "zod";
import type {
  CharacterSchema,
  ClueSchema,
  EndingSchema,
  HotspotSchema,
  PuzzleSchema,
  SceneSchema,
  SourceRefSchema,
  StoryDocumentSchema,
  StoryGameSpecSchema,
  TruthFactSchema,
} from "./schema";

export type SourceRef = z.infer<typeof SourceRefSchema>;
export type Character = z.infer<typeof CharacterSchema>;
export type Hotspot = z.infer<typeof HotspotSchema>;
export type Scene = z.infer<typeof SceneSchema>;
export type Clue = z.infer<typeof ClueSchema>;
export type Puzzle = z.infer<typeof PuzzleSchema>;
export type TruthFact = z.infer<typeof TruthFactSchema>;
export type Ending = z.infer<typeof EndingSchema>;
export type StoryGameSpec = z.infer<typeof StoryGameSpecSchema>;
export type StoryDocument = z.infer<typeof StoryDocumentSchema>;

export type PublicCharacter = Pick<
  Character,
  "id" | "name" | "role" | "personality" | "portraitType" | "attitude" | "presentIn"
>;

export type PublicHotspot = Pick<Hotspot, "id" | "label" | "action">;

export type PublicScene = Omit<Scene, "hotspots" | "ref"> & {
  hotspots: PublicHotspot[];
};

export type PublicClue = Pick<Clue, "id" | "title" | "isCore">;

export type PublicPuzzle = Pick<Puzzle, "id" | "question" | "hint" | "requiredClues">;

export type PublicEnding = Pick<Ending, "id" | "title" | "type">;

export interface PublicSpec {
  meta: StoryGameSpec["meta"];
  characters: PublicCharacter[];
  scenes: PublicScene[];
  puzzles: PublicPuzzle[];
  endings: PublicEnding[];
  insights: { theme: string; motifs: string[] };
  clueCount: number;
  coreClueCount: number;
  truthWeightTotal: number;
}

export function toPublicSpec(spec: StoryGameSpec): PublicSpec {
  return {
    meta: spec.meta,
    characters: spec.characters.map((c) => ({
      id: c.id,
      name: c.name,
      role: c.role,
      personality: c.personality,
      portraitType: c.portraitType,
      attitude: c.attitude,
      presentIn: c.presentIn,
    })),
    scenes: spec.scenes.map((s) => ({
      id: s.id,
      name: s.name,
      sceneType: s.sceneType,
      description: s.description,
      arrivalText: s.arrivalText,
      connections: s.connections,
      hotspots: s.hotspots.map((h) => ({ id: h.id, label: h.label, action: h.action })),
    })),
    puzzles: spec.puzzles.map((p) => ({
      id: p.id,
      question: p.question,
      hint: p.hint,
      requiredClues: p.requiredClues,
    })),
    endings: spec.endings.map((e) => ({ id: e.id, title: e.title, type: e.type })),
    insights: { theme: spec.insights.theme, motifs: spec.insights.motifs },
    clueCount: spec.clues.length,
    coreClueCount: spec.clues.filter((c) => c.isCore).length,
    truthWeightTotal: spec.truthFacts.reduce((sum, t) => sum + t.weight, 0),
  };
}
export interface DialogTurn {
  role: "player" | "npc";
  text: string;
  revealedClue?: string;
}

export interface RuntimeState {
  specId: string;
  currentScene: string;
  visitedScenes: string[];
  clues: string[];
  flags: string[];
  dialog: Record<string, DialogTurn[]>;
  truthHits: string[];
  ended?: string;
}
