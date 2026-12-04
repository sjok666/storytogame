// The runtime contract is defined here; domain types are inferred from these schemas.
import { z } from "zod";
export const ParagraphIdSchema = z.string();

export const SourceRefSchema = z.object({
  paragraphIds: z.array(ParagraphIdSchema),
  note: z.string().optional(),
});
export const CharacterSchema = z.object({
  id: z.string(),
  name: z.string(),
  role: z.string(),
  personality: z.string(),
  portraitType: z.enum(["man", "woman", "elder", "child", "unknown"]),
  knows: z.array(z.string()),
  secrets: z.array(z.string()),
  mustNotRevealBefore: z.array(z.string()),
  attitude: z.enum(["open", "guarded", "hostile"]),
  presentIn: z.array(z.string()),
  ref: SourceRefSchema,
});
export const HotspotSchema = z.object({
  id: z.string(),
  label: z.string(),
  action: z.enum(["inspect", "interact"]),
  resultText: z.string(),
  unlockClue: z.string().optional(),
  setFlags: z.array(z.string()).optional(),
  requireFlags: z.array(z.string()).optional(),
});

export const SceneSchema = z.object({
  id: z.string(),
  name: z.string(),
  sceneType: z.enum([
    "hotel", "room", "street", "office", "school",
    "apartment", "basement", "forest", "other",
  ]),
  description: z.string(),
  arrivalText: z.string(),
  connections: z.array(z.string()),
  hotspots: z.array(HotspotSchema),
  ref: SourceRefSchema,
});
export const ClueSchema = z.object({
  id: z.string(),
  title: z.string(),
  text: z.string(),
  ref: SourceRefSchema,
  isCore: z.boolean(),
});

export const PuzzleSchema = z.object({
  id: z.string(),
  question: z.string(),
  hint: z.string(),
  requiredClues: z.array(z.string()),
  ref: SourceRefSchema,
});
export const TruthFactSchema = z.object({
  id: z.string(),
  text: z.string(),
  weight: z.number(),
  ref: SourceRefSchema,
});
export const EndingSchema = z.object({
  id: z.string(),
  title: z.string(),
  type: z.enum(["BAD", "NORMAL", "TRUE"]),
  conditions: z.object({
    minTruthHits: z.number().optional(),
    requireFlags: z.array(z.string()).optional(),
  }),
  closing: z.string(),
});
export const InsightsSchema = z.object({
  theme: z.string(),
  motifs: z.array(z.string()),
  foreshadows: z.array(
    z.object({
      text: z.string(),
      ref: SourceRefSchema,
    }),
  ),
});
export const StoryGameSpecSchema = z.object({
  meta: z.object({
    id: z.string(),
    title: z.string(),
    tagline: z.string(),
    genre: z.enum(["mystery", "urban", "horror", "drama"]),
    generatedAt: z.string(),
    sourceKind: z.enum(["paste", "wikisource", "gutenberg", "library"]),
    language: z.enum(["en", "zh"]).default("en"),
    source: z.object({ title: z.string().optional(), author: z.string().optional(), url: z.string().optional(), license: z.string().optional() }).optional(),
  }),
  characters: z.array(CharacterSchema).min(3).max(5),
  scenes: z.array(SceneSchema).min(3).max(5),
  clues: z.array(ClueSchema).min(6).max(10),
  puzzles: z.array(PuzzleSchema).min(2).max(3),
  truthFacts: z.array(TruthFactSchema),
  endings: z.array(EndingSchema).min(2).max(3),
  insights: InsightsSchema,
});
export const StoryDocumentSchema = z.object({
  language: z.enum(["en", "zh"]).default("en"),
  truncated: z.boolean().optional(),
  title: z.string(),
  paragraphs: z.array(
    z.object({
      id: ParagraphIdSchema,
      text: z.string(),
    }),
  ),
  source: z.object({
    kind: z.enum(["paste", "wikisource", "gutenberg", "library"]),
    url: z.string().optional(),
    author: z.string().optional(),
    license: z.string().optional(),
  }),
});
