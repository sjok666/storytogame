import { getParagraph, hasSpec } from "@/lib/story/spec-store";
export async function GET(_req: Request, { params }: { params: Promise<{ specId: string; pid: string }> }) {
  const { specId, pid } = await params;
  if (!hasSpec(specId)) return Response.json({ error: "Case not found or expired.", code: "spec_not_found" }, { status: 404 });
  const paragraph = getParagraph(specId, pid);
  if (!paragraph) return Response.json({ error: "Source paragraph not found.", code: "paragraph_not_found" }, { status: 404 });
  return Response.json({ paragraph });
}
