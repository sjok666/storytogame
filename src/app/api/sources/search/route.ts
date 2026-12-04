import { searchAll } from "@/lib/sources";
export async function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  const lang = params.get("lang") ?? "en";
  if (lang !== "en" && lang !== "zh") return Response.json({ error: "Language must be en or zh.", code: "bad_request" }, { status: 400 });
  return Response.json({ hits: await searchAll((params.get("q") ?? "").slice(0, 300), lang) });
}
