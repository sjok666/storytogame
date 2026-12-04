import type { SourceKind, SourceHit, FetchedWork, Language } from "@/lib/sources/types";
import type { ImportInput } from "./content";
import type { PublicSpec, RuntimeState, StoryDocument } from "./types";
import type { PublicClueDetail } from "./api-helpers";
import type { StoryReport } from "./report";
import type { CompileProgress } from "./compiler";
export type { PublicSpec, RuntimeState, StoryDocument, PublicClueDetail, StoryReport, CompileProgress, SourceHit, FetchedWork, SourceKind };

async function fetchResponse(url: string, options?: RequestInit): Promise<Response> {
  try { return await fetch(url, options); }
  catch { throw new ApiError("Unable to reach the server.", "network_error"); }
}
async function postJson<T>(url: string, body: unknown): Promise<T> {
  const response = await fetchResponse(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const data = await response.json().catch(() => { throw new ApiError("Invalid server response.", "invalid_response"); }) as T & { error?: string; code?: string };
  if (!response.ok) throw new ApiError(data.error || "Request failed.", data.code || "request_failed");
  return data;
}
export interface ImportResult { document: StoryDocument; }
export function importStory(input: ImportInput) { return postJson<ImportResult>("/api/story/import", input); }
export interface CompileDone { spec: PublicSpec; state: RuntimeState; mock: boolean; specId: string; }

export async function compileStory(
  input: { document?: StoryDocument; text?: string; title?: string; language?: Language },
  onProgress: (p: CompileProgress) => void,
): Promise<CompileDone> {
  const res = await fetchResponse("/api/story/compile", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(input),
  });
  const ctype = res.headers.get("content-type") ?? "";
  if (!ctype.includes("text/event-stream")) {
    const data = (await res.json().catch(() => ({}))) as { error?: string; code?: string };
    throw new ApiError(data.error || "Request failed.", data.code || "request_failed");
  }

  if (!res.body) throw new ApiError("Compilation returned no stream.", "compile_incomplete");
  const reader = res.body.getReader();
  const decoder = new TextDecoder();
  let buffer = "";
  let done: CompileDone | null = null;
  let error: ApiError | null = null;

  const handle = (raw: string) => {
    const lines = raw.split("\n");
    let event = "message";
    let dataLine = "";
    for (const l of lines) {
      if (l.startsWith("event:")) event = l.slice(6).trim();
      else if (l.startsWith("data:")) dataLine += l.slice(5).trim();
    }
    if (!dataLine) return;
    const payload = JSON.parse(dataLine);
    if (event === "progress") onProgress(payload as CompileProgress);
    else if (event === "done") done = payload as CompileDone;
    else if (event === "error") error = new ApiError(payload.error ?? "Compilation failed.", payload.code ?? "compile_failed");
  };

  for (;;) {
    const { value, done: streamDone } = await reader.read().catch(() => { throw new ApiError("Compilation stream was interrupted.", "network_error"); });
    if (streamDone) break;
    buffer += decoder.decode(value, { stream: true });
    let idx: number;
    while ((idx = buffer.indexOf("\n\n")) !== -1) {
      const chunk = buffer.slice(0, idx);
      buffer = buffer.slice(idx + 2);
      if (chunk.trim()) handle(chunk);
    }
  }
  if (buffer.trim()) handle(buffer);

  if (error) throw error;
  if (!done) throw new ApiError("Compilation returned no result.", "compile_incomplete");
  return done;
}
export interface LoadResult {
  spec: PublicSpec;
  state: RuntimeState;
  specId: string;
}
export async function loadSpec(specId: string): Promise<LoadResult> {
  const res = await fetchResponse(`/api/story/${encodeURIComponent(specId)}`);
  const data = (await res.json().catch(() => ({}))) as LoadResult & { error?: string; code?: string };
  if (!res.ok) throw new ApiError(data.error || "Request failed.", data.code || "request_failed");
  return data;
}
export interface MoveResult {
  state: RuntimeState;
  arrivalText: string;
}
export function move(specId: string, state: RuntimeState, targetSceneId: string) {
  return postJson<MoveResult>(`/api/story/${specId}/move`, { state, targetSceneId });
}

export interface HotspotResult {
  state: RuntimeState;
  resultText: string;
  unlockedClue?: PublicClueDetail;
  newFlags: string[];
}
export function triggerHotspot(specId: string, state: RuntimeState, hotspotId: string) {
  return postJson<HotspotResult>(`/api/story/${specId}/hotspot`, { state, hotspotId });
}

export interface NpcResult {
  state: RuntimeState;
  reply: string;
  unlockedClue?: PublicClueDetail;
  mock?: boolean;
}
export function askNpc(specId: string, state: RuntimeState, charId: string, question: string) {
  return postJson<NpcResult>(`/api/story/${specId}/npc`, { state, charId, question });
}

export interface DeduceResult {
  state: RuntimeState;
  verdict: "on_track" | "partial" | "off_track";
  comment: string;
  newHits: number;
  gainedWeight: number;
  restorePercent: number;
  mock?: boolean;
}
export function deduce(specId: string, state: RuntimeState, hypothesis: string, puzzleId?: string) {
  return postJson<DeduceResult>(`/api/story/${specId}/deduce`, { state, hypothesis, puzzleId });
}

export interface ReportResult {
  state: RuntimeState;
  endingId: string;
  report: StoryReport;
}
export function fetchReport(specId: string, state: RuntimeState) {
  return postJson<ReportResult>(`/api/story/${specId}/report`, { state });
}

export interface ParagraphResult {
  paragraph: { id: string; text: string } | null;
  note?: string;
}
export async function fetchParagraph(specId: string, pid: string): Promise<ParagraphResult> {
  const res = await fetchResponse(`/api/story/${encodeURIComponent(specId)}/paragraph/${encodeURIComponent(pid)}`);
  const data = (await res.json().catch(() => ({}))) as ParagraphResult & { error?: string; code?: string };
  if (!res.ok) throw new ApiError(data.error || "Request failed.", data.code || "request_failed");
  return data;
}

export class ApiError extends Error {
  constructor(message: string, public code: string) { super(message); this.name = "ApiError"; }
}
async function getJson<T>(url: string): Promise<T> {
  const res = await fetchResponse(url);
  const data = await res.json().catch(() => { throw new ApiError("Invalid server response.", "invalid_response"); }) as T & { error?: string; code?: string };
  if (!res.ok) throw new ApiError(data.error || "Request failed.", data.code || "request_failed");
  return data;
}
export function searchSources(q = "", lang: Language = "en") {
  return getJson<{ hits: SourceHit[] }>(`/api/sources/search?${new URLSearchParams({ q, lang })}`);
}
export function fetchWork(source: SourceKind, id: string) {
  return getJson<{ work: FetchedWork }>(`/api/sources/work?${new URLSearchParams({ source, id })}`);
}
