import { featuredRequest, openFeaturedCase } from "@/lib/featured/session";

export async function POST(request: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params;
  const raw = await request.text();
  if (raw.length > 160_000) return Response.json({ error: "This save is too large." }, { status: 413 });

  // 只接受有限的动作类型和历史长度，案件规则及隐藏信息由服务端处理。
  let input: unknown;
  try {
    input = JSON.parse(raw);
  } catch {
    return Response.json({ error: "This save could not be read." }, { status: 400 });
  }
  const parsed = featuredRequest.safeParse(input);
  if (!parsed.success) return Response.json({ error: "This save contains an invalid action." }, { status: 400 });
  const view = openFeaturedCase(slug, parsed.data.history, parsed.data.action);
  if (!view) return Response.json({ error: "Case not found." }, { status: 404 });
  return Response.json(view, { headers: { "Cache-Control": "no-store" } });
}
