import { z } from "zod";
import { getSpec } from "@/lib/story/spec-store";
import { coerceState, toPublicClueDetail } from "@/lib/story/api-helpers";
import { readBody, errorResponse, StoryError } from "@/lib/story/errors";
import { talkToNpc } from "@/lib/story/npc";
import { commitDialog } from "@/lib/story/runtime";
const Input = z.object({ state: z.unknown().optional(), charId: z.string().min(1), question: z.string().trim().min(1).max(200) });
export async function POST(req: Request, { params }: { params: Promise<{ specId: string }> }) {
  try {
    const { specId } = await params;
    const spec = getSpec(specId);
    if (!spec) throw new StoryError("Case not found or expired.", "spec_not_found", 404);
    const body = Input.parse(await readBody(req));
    const state = coerceState(body.state, spec);
    const character = spec.characters.find(c => c.id === body.charId);
    if (!character) throw new StoryError("Character not found.", "character_not_found", 404);
    if (!character.presentIn.includes(state.currentScene)) throw new StoryError("Character is not in the current scene.", "character_not_present", 409);
    const reply = await talkToNpc(spec, state, body.charId, body.question);
    const next = commitDialog(state, body.charId, body.question, reply.reply, reply.revealedClue);
    const clue = spec.clues.find(c => c.id === reply.revealedClue);
    return Response.json({ state: next, reply: reply.reply, unlockedClue: clue ? toPublicClueDetail(clue) : undefined, mock: reply.mock });
  } catch (error) { return errorResponse(error); }
}
