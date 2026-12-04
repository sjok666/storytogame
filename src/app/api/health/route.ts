import { llmConfigured } from "@/lib/llm";
import { providerStatus } from "@/lib/sources";
export async function GET() {
  return Response.json({ ok: true, app: "Casefile", llm: llmConfigured() ? "live" : "mock", sources: Object.fromEntries((["paste", "library", "wikisource", "gutenberg"] as const).map(kind => [kind, providerStatus(kind)])) });
}
