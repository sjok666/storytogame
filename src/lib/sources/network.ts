import type { SourceKind } from "./types";

const TTL = 10 * 60_000;
const cache = new Map<string, { expires: number; value: unknown }>();
const circuits = new Map<SourceKind, { failures: number; retryAt: number }>();

export function providerStatus(kind: SourceKind) {
  const circuit = circuits.get(kind);
  return { available: !circuit || circuit.retryAt <= Date.now(), mode: kind === "library" || kind === "paste" ? "offline" : "network", retryAt: circuit?.retryAt || undefined };
}

// Cache successful responses only; one shared circuit covers each provider.
export async function request<T>(kind: SourceKind, url: string, format: "json" | "text" = "json"): Promise<T | null> {
  const key = `${format}:${url}`;
  const saved = cache.get(key);
  if (saved && saved.expires > Date.now()) return saved.value as T;
  if (saved) cache.delete(key);
  if (!providerStatus(kind).available) return null;
  try {
    const timeout = Number(process.env.SOURCE_TIMEOUT_MS) || 15_000;
    const response = await fetch(url, { signal: AbortSignal.timeout(timeout), headers: { "User-Agent": "Casefile/1.0 (hackathon demo)" } });
    if (!response.ok) throw new Error(`Source HTTP ${response.status}`);
    const value = format === "json" ? await response.json() : await response.text();
    circuits.set(kind, { failures: 0, retryAt: 0 });
    if (cache.size >= 256) cache.delete(cache.keys().next().value!);
    cache.set(key, { expires: Date.now() + TTL, value });
    return value as T;
  } catch {
    const failures = (circuits.get(kind)?.failures ?? 0) + 1;
    circuits.set(kind, { failures, retryAt: failures >= 3 ? Date.now() + 60_000 : 0 });
    return null;
  }
}
