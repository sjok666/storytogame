import { z } from "zod";
import { getSpec } from "@/lib/story/spec-store";
import { coerceState } from "@/lib/story/api-helpers";
import { readBody, errorResponse, StoryError } from "@/lib/story/errors";
import { moveTo } from "@/lib/story/runtime";
const Input = z.object({ state: z.unknown().optional(), targetSceneId: z.string().min(1) });
export async function POST(req: Request, { params }: { params: Promise<{ specId: string }> }) {
  try {
    const { specId } = await params;
    const spec = getSpec(specId);
    if (!spec) throw new StoryError("Case not found or expired.", "spec_not_found", 404);
    const body = Input.parse(await readBody(req));
    const state = coerceState(body.state, spec);
    const result = moveTo(spec, state, body.targetSceneId);
    if (!result.ok) throw new StoryError(result.error!, result.code!, 409);
    return Response.json({ state: result.state, arrivalText: result.arrivalText });
  } catch (error) { return errorResponse(error); }
}
