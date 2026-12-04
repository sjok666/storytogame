import { z } from "zod";
import { getSpec } from "@/lib/story/spec-store";
import { coerceState } from "@/lib/story/api-helpers";
import { readBody, errorResponse, StoryError } from "@/lib/story/errors";
import { resolveEnding } from "@/lib/story/runtime";
import { buildReport } from "@/lib/story/report";
const Input = z.object({ state: z.unknown().optional(),  });
export async function POST(req: Request, { params }: { params: Promise<{ specId: string }> }) {
  try {
    const { specId } = await params;
    const spec = getSpec(specId);
    if (!spec) throw new StoryError("Case not found or expired.", "spec_not_found", 404);
    const body = Input.parse(await readBody(req));
    const state = coerceState(body.state, spec);
    const { endingId, state: next } = resolveEnding(spec, state);
    return Response.json({ state: next, endingId, report: await buildReport(spec, next) });
  } catch (error) { return errorResponse(error); }
}
