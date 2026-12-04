import { getProvider } from "@/lib/sources";
export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const provider = getProvider(params.get("source") ?? "");
  const id = params.get("id");
  if (!provider || !id) return Response.json({ error: "Provide a valid source and work ID.", code: "bad_request" }, { status: 400 });
  const work = await provider.fetchWork(id);
  return work ? Response.json({ work }) : Response.json({ error: "Work not found or source unavailable.", code: "source_unavailable" }, { status: 404 });
}
