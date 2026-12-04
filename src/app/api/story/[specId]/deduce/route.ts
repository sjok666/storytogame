import { z } from "zod";
import { getSpec } from "@/lib/story/spec-store";
import { coerceState, restorePercent } from "@/lib/story/api-helpers";
import { readBody, errorResponse, StoryError } from "@/lib/story/errors";
import { judgeDeduction } from "@/lib/story/deduce";
import { commitTruthHits, truthScore } from "@/lib/story/runtime";
const Input = z.object({ state: z.unknown().optional(), hypothesis: z.string().trim().min(1).max(500), puzzleId: z.string().optional() });
export async function POST(req: Request, { params }: { params: Promise<{ specId: string }> }) {
  try {
    const { specId } = await params;
    const spec = getSpec(specId);
    if (!spec) throw new StoryError("Case not found or expired.", "spec_not_found", 404);
    const body = Input.parse(await readBody(req));
    const state = coerceState(body.state, spec);
    if (body.puzzleId && !spec.puzzles.some(p => p.id === body.puzzleId)) throw new StoryError("Puzzle not found.", "puzzle_not_found", 404);
    const result = await judgeDeduction(spec, state, body.hypothesis, body.puzzleId);
    const next = commitTruthHits(state, result.hits);
    return Response.json({ state: next, verdict: result.verdict, comment: result.comment, newHits: result.hits.filter(id => !state.truthHits.includes(id)).length, gainedWeight: result.gainedWeight, restorePercent: restorePercent(spec, truthScore(spec, next)), mock: result.mock });
  } catch (error) { return errorResponse(error); }
}
