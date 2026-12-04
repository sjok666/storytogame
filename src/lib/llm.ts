// OpenAI-compatible chat client used for compilation and judgement calls.
// No key configured means callers fall back to deterministic offline behaviour.

export interface ChatMessage { role: "system" | "user" | "assistant"; content: string; }

export function llmConfigured(): boolean { return Boolean(process.env.LLM_API_KEY?.trim()); }

export class LlmUnavailableError extends Error {
  constructor() { super("LLM_API_KEY is not configured."); this.name = "LlmUnavailableError"; }
}

// Accept fenced JSON and surrounding prose from compatible providers.
export function extractJson(raw: string): unknown {
  const cleaned = raw.replace(/```(?:json)?/gi, "").trim();
  const start = cleaned.indexOf("{"); const end = cleaned.lastIndexOf("}");
  if (start < 0 || end <= start) throw new Error("No JSON object in model response.");
  return JSON.parse(cleaned.slice(start, end + 1));
}

const EFFORTS = new Set(["minimal", "low", "medium", "high"]);

/** Optional request fields driven by env: reasoning effort and JSON mode. */
function extraBody(temperature: number): Record<string, unknown> {
  const extra: Record<string, unknown> = {};
  const effort = process.env.LLM_REASONING_EFFORT?.trim().toLowerCase();
  if (effort && EFFORTS.has(effort)) {
    // Reasoning models reject custom temperatures, so temperature is only sent without an effort.
    extra.reasoning_effort = effort;
  } else {
    extra.temperature = temperature;
  }
  if (process.env.LLM_JSON_MODE === "1") extra.response_format = { type: "json_object" };
  return extra;
}

export async function chatJson<T>(messages: ChatMessage[], opts: { temperature?: number } = {}): Promise<T> {
  if (!llmConfigured()) throw new LlmUnavailableError();
  const configured = Number(process.env.LLM_TIMEOUT_MS ?? 60_000);
  const timeout = Number.isFinite(configured) && configured > 0 ? Math.min(configured, 2_147_483_647) : 60_000;
  const base = (process.env.LLM_BASE_URL ?? "https://api.openai.com/v1").replace(/\/+$/, "");
  const response = await fetch(`${base}/chat/completions`, {
    method: "POST",
    signal: AbortSignal.timeout(timeout),
    headers: { "Content-Type": "application/json", Authorization: `Bearer ${process.env.LLM_API_KEY}` },
    body: JSON.stringify({
      model: process.env.LLM_MODEL ?? "gpt-4o-mini",
      messages,
      ...extraBody(opts.temperature ?? 0.3),
    }),
  });
  if (!response.ok) throw new Error(`Model request failed (HTTP ${response.status}).`);
  const data = await response.json() as { choices?: { message?: { content?: string } }[] };
  const content = data.choices?.[0]?.message?.content;
  if (!content) throw new Error("Model response was empty.");
  return extractJson(content) as T;
}
