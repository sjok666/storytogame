import { getSpec } from "@/lib/story/spec-store";
import { initState } from "@/lib/story/runtime";
import { toPublicSpec } from "@/lib/story/types";
export async function GET(_req: Request, { params }: { params: Promise<{ specId: string }> }) {
  const { specId } = await params;
  const spec = getSpec(specId);
  if (!spec) return Response.json({ error: "Case not found or expired.", code: "spec_not_found" }, { status: 404 });
  return Response.json({ spec: toPublicSpec(spec), state: initState(spec), specId });
}
