"use client";

// Case intake: pick a source (library search or paste) -> preview paragraphs -> compile (SSE) -> play.

import { useI18n } from "@/lib/i18n/client";
import { errorMessage, progressKey, type UiError } from "@/lib/i18n";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Mascot } from "@/components/Brand";
import { featuredCases, featuredHref } from "@/lib/featured/catalog";
import {
  importStory,
  searchSources,
  fetchWork,
  type StoryDocument,
  type CompileProgress,
  type SourceHit,
  type FetchedWork,
} from "@/lib/story/client";

type Mode = "search" | "paste";
type Phase = "input" | "preview" | "compiling";

export default function CreatePage() {
  const { locale, t } = useI18n();
  const STEPS: { key: string; label: string; detail: string }[] = [
    { key: "analyze", label: t("create.read"), detail: t("create.readDetail") },
    { key: "design", label: t("create.design"), detail: t("create.designDetail") },
    { key: "compile", label: t("create.compile"), detail: t("create.compileDetail") },
    { key: "validate", label: t("create.validate"), detail: t("create.validateDetail") },
    { key: "done", label: t("create.done"), detail: t("create.doneDetail") },
  ];

  const SOURCE_LABEL: Record<string, string> = {
    library: t("create.library"),
    wikisource: t("create.wikisource"),
    gutenberg: t("create.gutenberg"),
    paste: t("create.pasteSource"),
  };


  const [mode, setMode] = useState<Mode>("search");
  const [phase, setPhase] = useState<Phase>("input");
  const [error, setError] = useState<UiError | null>(null);
  const [busy, setBusy] = useState(false);

  // search
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<SourceHit[] | null>(null);
  const [work, setWork] = useState<FetchedWork | null>(null);

  // paste
  const [title, setTitle] = useState("");
  const [text, setText] = useState("");

  // preview / compile
  const [doc, setDoc] = useState<StoryDocument | null>(null);
  const [progress, setProgress] = useState<CompileProgress[]>([]);

  useEffect(() => {
    let alive = true;
    const initialQuery = new URLSearchParams(window.location.search).get("q")?.trim() ?? "";
    searchSources(initialQuery, locale)
      .then((r) => {
        if (!alive) return;
        setQuery((current) => current || initialQuery);
        setHits(r.hits);
      })
      .catch(() => alive && setHits([]));
    return () => {
      alive = false;
    };
  }, [locale]);

  async function runSearch() {
    setError(null);
    setWork(null);
    setBusy(true);
    try {
      const r = await searchSources(query.trim(), locale);
      setHits(r.hits);
    } catch (e) {
      setError({ cause: e, fallback: "create.searchFailed" });
    } finally {
      setBusy(false);
    }
  }

  async function openWork(hit: SourceHit) {
    setError(null);
    setBusy(true);
    try {
      const r = await fetchWork(hit.source, hit.id);
      if (r.work.sections.length === 1) {
        await importFrom({ source: hit.source, id: hit.id, sectionId: r.work.sections[0].id });
      } else {
        setWork(r.work);
      }
    } catch (e) {
      setError({ cause: e, fallback: "create.openFailed" });
    } finally {
      setBusy(false);
    }
  }

  async function importFrom(input: Parameters<typeof importStory>[0]) {
    setError(null);
    setBusy(true);
    try {
      const { document } = await importStory(input);
      setDoc(document);
      setPhase("preview");
    } catch (e) {
      setError({ cause: e, fallback: "create.importFailed" });
    } finally {
      setBusy(false);
    }
  }

  function onPasteImport() {
    if (text.trim().length < 40) {
      setError({ fallback: "create.short" });
      return;
    }
    importFrom({ text: text.trim(), title: title.trim() || undefined });
  }

  async function onCompile() {
    if (!doc) return;
    setError(null);
    setPhase("compiling");
    setProgress([]);
    const submittedText = doc.paragraphs.map((paragraph) => paragraph.text).join("\n\n");
    const source = doc.source.url ?? doc.source.author ?? "Story Library";
    const sourceScope = doc.source.kind === "paste" && !doc.truncated ? "unknown" : "excerpt";
    try {
      // 搜索工坊和原版上传按钮提交同一种案件格式，由原版播放器打开。
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: doc.title,
          source,
          text: submittedText,
          sourceScope,
          mode: "faithful",
        }),
      });
      const result = await response.json() as { ok?: boolean; slug?: string; error?: { message?: string } };
      if (!response.ok || !result.ok || !result.slug) {
        throw new Error(result.error?.message || "The case could not be generated.");
      }
      // 与原版首页共用生成索引，保留从搜索生成案件的重试入口。
      try {
        const key = "zhiverse-generations-v1";
        const stored = JSON.parse(localStorage.getItem(key) || "[]");
        const records = Array.isArray(stored) ? stored : [];
        const item = {
          slug: result.slug, title: doc.title, source,
          state: "ready", mode: "faithful", sourceScope, ts: Date.now(), text: submittedText,
        };
        localStorage.setItem(key, JSON.stringify([item, ...records.filter((record) => record.slug !== result.slug)].slice(0, 20)));
      } catch { /* 存储不可用时仍可打开服务端生成的案件。 */ }
      setProgress([{ step: "done", label: "Case compiled" }]);
      // 原版播放器是独立 HTML，必须进行整页导航。
      // eslint-disable-next-line @next/next/no-location-assign-relative-destination
      window.location.assign(`/play.html?case=${encodeURIComponent(result.slug)}`);
    } catch (e) {
      setError({ cause: e, fallback: "create.compileFailed" });
      setPhase("preview");
    }
  }

  const currentStep = progress.length ? progress[progress.length - 1].step : "analyze";
  const stepIdx = Math.max(0, STEPS.findIndex((s) => s.key === currentStep));

  return (
    <div className="mx-auto max-w-4xl py-8">
      <header className="mb-6 flex items-center gap-4">
        <Mascot size={60} mood={phase === "compiling" ? "wow" : "think"} />
        <div>
          <p className="kicker text-lamp">{t("create.new")}</p>
          <h1 className="font-serif text-3xl font-bold text-paper">{t("create.heading")}</h1>
          <p className="mt-1 text-sm text-fog/70">{t("create.intro")}</p>
        </div>
      </header>

      {error && (
        <div className="mb-4 rounded-xl border border-crimson/40 bg-crimson/10 px-4 py-3 text-sm text-[#f3b6b0]" role="alert">
          {errorMessage(error.cause, t, error.fallback)}
        </div>
      )}

      {phase === "input" && (
        <section className="panel p-5 sm:p-7">
          <div className="mb-5 inline-flex rounded-xl bg-ink-950/70 p-1 text-sm" role="tablist">
            {(["search", "paste"] as const).map((m) => (
              <button
                key={m}
                role="tab"
                aria-selected={mode === m}
                onClick={() => {
                  setMode(m);
                  setError(null);
                }}
                className={`rounded-lg px-4 py-1.5 font-medium transition ${
                  mode === m ? "bg-ink-700 text-paper" : "text-mist hover:text-fog"
                }`}
              >
                {m === "search" ? t("create.find") : t("create.paste")}
              </button>
            ))}
          </div>

          {mode === "search" ? (
            <div>
              <form
                className="flex gap-2"
                onSubmit={(e) => {
                  e.preventDefault();
                  runSearch();
                }}
              >
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t("create.searchPlaceholder")}
                  className="field px-4 py-2.5 text-sm"
                />
                <button type="submit" disabled={busy} className="btn-primary shrink-0 px-5 text-sm">{t("create.search")}</button>
              </form>
              <p className="mt-2 text-xs text-mist">{t("create.sources")}</p>

              {work ? (
                <div className="mt-5 rise-in">
                  <button onClick={() => setWork(null)} className="text-xs text-mist hover:text-fog">{t("create.back")}</button>
                  <h2 className="mt-2 font-serif text-xl font-bold text-paper">{work.hit.title}</h2>
                  <p className="text-xs text-mist">
                    {work.hit.author} {t("create.pick")}</p>
                  <ul className="scroll-thin mt-3 max-h-96 space-y-1.5 overflow-y-auto pr-1">
                    {work.sections.map((s) => (
                      <li key={s.id}>
                        <button
                          disabled={busy}
                          onClick={() => importFrom({ source: work.hit.source, id: work.hit.id, sectionId: s.id })}
                          className="flex w-full items-center justify-between rounded-lg border border-white/5 bg-ink-950/40 px-3 py-2 text-left text-sm text-fog transition hover:border-lamp/40 hover:text-paper disabled:opacity-50"
                        >
                          <span className="truncate">{s.title}</span>
                          {s.charCount > 0 && (
                            <span className="ml-3 shrink-0 font-mono text-[11px] text-mist">
                              {t("create.chars", { count: Math.max(1, Math.round(s.charCount / 1000)) })}
                            </span>
                          )}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : (
                <div className="mt-5 grid gap-3 sm:grid-cols-2">
                  {hits === null &&
                    Array.from({ length: 4 }).map((_, i) => (
                      <div key={i} className="scanline h-24 rounded-xl bg-ink-950/50" />
                    ))}
                  {hits?.length === 0 && (
                    <p className="text-sm text-mist sm:col-span-2">{t("create.empty")}</p>
                  )}
                  {hits?.map((h) => {
                    const readyCase = h.source === "library" && featuredCases.find((item) => item.sourceId === h.id);
                    return (
                      <div key={`${h.source}:${h.id}`} className="evidence rise-in overflow-hidden transition hover:-translate-y-0.5">
                        <button
                          disabled={busy}
                          onClick={() => openWork(h)}
                          className="group block w-full p-4 text-left transition hover:bg-black/5 disabled:opacity-60"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="kicker text-[10px] text-paper-ink/55">{SOURCE_LABEL[h.source] ?? h.source}</span>
                            {h.year && <span className="font-mono text-[11px] text-paper-ink/50">{h.year}</span>}
                          </div>
                          <h3 className="mt-1 font-serif text-lg leading-snug font-bold">{h.title}</h3>
                          {h.author && <p className="text-xs text-paper-ink/65">{h.author}</p>}
                          {h.excerpt && (
                            <p className="mt-2 line-clamp-2 text-xs leading-5 text-paper-ink/70">{h.excerpt}</p>
                          )}
                          <span className="mt-2 inline-block text-xs font-semibold text-crimson group-hover:underline">{t("create.openFile")}</span>
                        </button>
                        {readyCase && (
                          <Link href={featuredHref(readyCase.slug)} className="block border-t border-black/10 px-4 py-2.5 text-sm font-semibold text-crimson hover:underline">
                            {locale === "zh" ? "游玩英文精选案件" : "Play the featured case"} <span aria-hidden="true">→</span>
                          </Link>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          ) : (
            <div className="space-y-3">
              <input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t("create.titlePlaceholder")}
                className="field px-4 py-2.5 text-sm"
              />
              <textarea
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={t("create.textPlaceholder")}
                rows={12}
                className="field scroll-thin resize-y px-4 py-3 text-sm leading-6"
              />
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-mist">{text.length.toLocaleString()} / 20,000</span>
                <button onClick={onPasteImport} disabled={busy} className="btn-primary px-6 py-2.5 text-sm">
                  {busy ? t("create.importing") : t("create.import")}
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {phase === "preview" && doc && (
        <section className="panel rise-in p-5 sm:p-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-serif text-2xl font-bold text-paper">{doc.title}</h2>
            <span className="font-mono text-xs text-mist">
              {t("create.paragraphs", { count: doc.paragraphs.length })} · {SOURCE_LABEL[doc.source.kind] ?? doc.source.kind}
              {doc.source.author ? ` · ${doc.source.author}` : ""}
            </span>
          </div>
          {doc.truncated && (
            <p className="mt-2 text-xs text-lamp">{t("create.truncated")}</p>
          )}
          <div className="evidence scroll-thin mt-4 max-h-80 space-y-2 overflow-y-auto p-5 font-serif text-[15px] leading-7">
            {doc.paragraphs.map((p) => (
              <p key={p.id}>
                <span className="mr-2 select-none font-mono text-[10px] text-paper-ink/35">{p.id}</span>
                {p.text}
              </p>
            ))}
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3">
            <span className="text-sm text-fog/80">{t("create.playIn")}</span>
            <span className="rounded-lg bg-ink-700 px-3 py-1 text-sm text-paper">{t("create.english")}</span>
          </div>

          <div className="mt-6 flex gap-3">
            <button
              onClick={() => {
                setPhase("input");
                setDoc(null);
              }}
              className="btn-ghost px-5 py-2.5 text-sm"
            >{t("create.another")}</button>
            <button onClick={onCompile} className="btn-primary flex-1 py-2.5 text-sm">{t("create.build")}</button>
          </div>
        </section>
      )}

      {phase === "compiling" && (
        <section className="panel rise-in p-6 sm:p-8">
          <div className="grid gap-8 md:grid-cols-[1fr_1.2fr]">
            <ol className="space-y-4">
              {STEPS.map((s, i) => {
                const state = i < stepIdx ? "done" : i === stepIdx ? "active" : "todo";
                return (
                  <li key={s.key} className="flex gap-3">
                    <span
                      className={`mt-0.5 grid size-7 shrink-0 place-items-center rounded-full font-mono text-xs ${
                        state === "done"
                          ? "bg-lamp text-ink-950"
                          : state === "active"
                            ? "lamp-flicker bg-lamp/15 text-lamp ring-2 ring-lamp"
                            : "bg-ink-800 text-mist"
                      }`}
                    >
                      {state === "done" ? "✓" : i + 1}
                    </span>
                    <div>
                      <p className={`text-sm font-semibold ${state === "todo" ? "text-mist" : "text-paper"}`}>
                        {s.label}
                      </p>
                      <p className="text-xs text-mist">{s.detail}</p>
                    </div>
                  </li>
                );
              })}
            </ol>

            <div className="flex flex-col">
              <div className="flex items-center gap-3">
                <Mascot size={52} mood="wow" />
                <div>
                  <p className="font-serif text-lg font-bold text-paper">{t("create.building")}</p>
                  <p className="text-xs text-mist">{t("create.wait")}</p>
                </div>
              </div>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-ink-800">
                <div
                  className="progress-fill h-full rounded-full bg-gradient-to-r from-lamp-deep to-lamp"
                  style={{ width: `${((stepIdx + 1) / STEPS.length) * 100}%` }}
                />
              </div>
              <div
                className="scroll-thin mt-4 max-h-52 flex-1 space-y-1.5 overflow-y-auto rounded-xl bg-ink-950/60 p-3 font-mono text-xs"
              >
                {progress.map((p, i) => (
                  <div key={i} className="rise-in flex gap-2 text-fog/80">
                    <span className="text-lamp">›</span>
                    <span>
                      {t(progressKey(p.step, p.label))}
                      {p.detail && p.detail !== "mock" && <span className="ml-1 text-mist">({p.detail})</span>}
                    </span>
                  </div>
                ))}
                {progress.length === 0 && <div className="text-mist">{t("create.opening")}</div>}
              </div>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
