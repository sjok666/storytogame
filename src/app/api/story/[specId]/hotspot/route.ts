import { z } from "zod";
import { getSpec } from "@/lib/story/spec-store";
import { coerceState, toPublicClueDetail } from "@/lib/story/api-helpers";
import { readBody, errorResponse, StoryError } from "@/lib/story/errors";
import { triggerHotspot } from "@/lib/story/runtime";
const Input = z.object({ state: z.unknown().optional(), hotspotId: z.string().min(1) });
export async function POST(req: Request, { params }: { params: Promise<{ specId: string }> }) {
  try {
    const { specId } = await params;
    const spec = getSpec(specId);
    if (!spec) throw new StoryError("Case not found or expired.", "spec_not_found", 404);
    const body = Input.parse(await readBody(req));
    const state = coerceState(body.state, spec);
    const result = triggerHotspot(spec, state, body.hotspotId);
    if (!result.ok) throw new StoryError(result.error!, result.code!, 409);
    const clue = spec.clues.find(c => c.id === result.unlockedClue);
    return Response.json({ state: result.state, resultText: result.resultText, unlockedClue: clue ? toPublicClueDetail(clue) : undefined, newFlags: result.newFlags ?? [] });
  } catch (error) { return errorResponse(error); }
}
