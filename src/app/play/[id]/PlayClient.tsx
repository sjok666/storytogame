"use client";

// Investigation screen. The server is stateless: this component owns RuntimeState, sends it with
// every action and replaces it with the server's nextState. Truth facts never reach the browser;
// unlocked clue details arrive with the action that unlocked them and are kept locally.

import { useI18n } from "@/lib/i18n/client";
import { errorMessage, type UiError } from "@/lib/i18n";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Mascot } from "@/components/Brand";
import { Portrait, SceneBackdrop, sceneArtKey } from "@/components/SceneArt";
import {
  loadSpec,
  move,
  triggerHotspot,
  deduce,
  type PublicSpec,
  type RuntimeState,
  type PublicClueDetail,
} from "@/lib/story/client";
import ParagraphViewer from "./ParagraphViewer";
import NpcDialog from "./NpcDialog";
import ReportView from "./ReportView";

type Narration = { kind: "arrival" | "result" | "system" | "clue"; text: string; error?: UiError };
type SideTab = "evidence" | "theory";

export default function PlayClient({ specId }: { specId: string }) {
  const { t } = useI18n();
  const ATTITUDE_LABEL: Record<string, string> = {
    open: t("play.open"),
    guarded: t("play.guarded"),
    hostile: t("play.hostile"),
  };

  const VERDICT_LABEL = {
    on_track: t("play.on_track"),
    partial: t("play.partial"),
    off_track: t("play.off_track"),
  } as const;

  const [spec, setSpec] = useState<PublicSpec | null>(null);
  const [state, setState] = useState<RuntimeState | null>(null);
  const [loadError, setLoadError] = useState<UiError | null>(null);

  const [clueDetails, setClueDetails] = useState<Record<string, PublicClueDetail>>({});
  const [restorePercent, setRestorePercent] = useState(0);
  const [narration, setNarration] = useState<Narration[]>([]);
  const [freshClue, setFreshClue] = useState<string | null>(null);

  const [busy, setBusy] = useState(false);
  const [openNpc, setOpenNpc] = useState<string | null>(null);
  const [viewPids, setViewPids] = useState<string[] | null>(null);
  const [showReport, setShowReport] = useState(false);
  const [sideTab, setSideTab] = useState<SideTab>("evidence");
  const [hypothesis, setHypothesis] = useState("");
  const [puzzleId, setPuzzleId] = useState("");
  const [lastVerdict, setLastVerdict] = useState<{
    verdict: keyof typeof VERDICT_LABEL;
    comment: string;
    newHits: number;
    mock?: boolean;
  } | null>(null);

  const narrRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let alive = true;
    loadSpec(specId)
      .then(({ spec, state }) => {
        if (!alive) return;
        setSpec(spec);
        setState(state);
        const start = spec.scenes.find((s) => s.id === state.currentScene);
        if (start) setNarration([{ kind: "arrival", text: start.arrivalText }]);
      })
      .catch((e) => alive && setLoadError({ cause: e, fallback: "play.loadFailed" }));
    return () => {
      alive = false;
    };
  }, [specId]);

  useEffect(() => {
    narrRef.current?.scrollTo({ top: 1e6, behavior: "smooth" });
  }, [narration]);

  useEffect(() => {
    if (!freshClue) return;
    const t = setTimeout(() => setFreshClue(null), 2400);
    return () => clearTimeout(t);
  }, [freshClue]);

  const scene = useMemo(
    () => spec?.scenes.find((s) => s.id === state?.currentScene) ?? null,
    [spec, state],
  );

  const presentNpcs = useMemo(
    () => (spec && scene ? spec.characters.filter((c) => c.presentIn.includes(scene.id)) : []),
    [spec, scene],
  );

  const pushNarr = useCallback((n: Narration) => setNarration((p) => [...p, n]), []);

  const absorbClue = useCallback(
    (clue?: PublicClueDetail) => {
      if (!clue) return;
      setClueDetails((prev) => ({ ...prev, [clue.id]: clue }));
      setFreshClue(clue.id);
      setSideTab("evidence");
      pushNarr({ kind: "clue", text: clue.title });
    },
    [pushNarr],
  );

  async function onMove(target: string) {
    if (!state || busy) return;
    setBusy(true);
    try {
      const res = await move(specId, state, target);
      setState(res.state);
      pushNarr({ kind: "arrival", text: res.arrivalText });
    } catch (e) {
      pushNarr({ kind: "system", text: "", error: { cause: e, fallback: "play.moveFailed" } });
    } finally {
      setBusy(false);
    }
  }

  async function onHotspot(hotspotId: string) {
    if (!state || busy) return;
    setBusy(true);
    try {
      const res = await triggerHotspot(specId, state, hotspotId);
      setState(res.state);
      pushNarr({ kind: "result", text: res.resultText });
      if (res.unlockedClue) absorbClue(res.unlockedClue);
    } catch (e) {
      pushNarr({ kind: "system", text: "", error: { cause: e, fallback: "play.hotspotFailed" } });
    } finally {
      setBusy(false);
    }
  }

  async function onSubmitDeduce() {
    if (!state || busy || hypothesis.trim().length < 4) return;
    setBusy(true);
    try {
      const res = await deduce(specId, state, hypothesis.trim(), puzzleId || undefined);
      setState(res.state);
      setRestorePercent(res.restorePercent);
      setLastVerdict({ verdict: res.verdict, comment: res.comment, newHits: res.newHits, mock: res.mock });
      setHypothesis("");
    } catch (e) {
      pushNarr({ kind: "system", text: "", error: { cause: e, fallback: "play.deduceFailed" } });
    } finally {
      setBusy(false);
    }
  }

  if (loadError) {
    return (
      <div className="py-20 text-center">
        <Mascot mood="think" size={96} />
        <p className="mt-4 text-fog/70">{errorMessage(loadError.cause, t, loadError.fallback)}</p>
        <Link href="/" className="btn-ghost mt-5 px-5 py-2 text-sm">{t("common.backHome")}</Link>
      </div>
    );
  }

  if (!spec || !state || !scene) {
    return (
      <div className="py-28 text-center text-mist">
        <div className="mx-auto mb-4 size-9 animate-spin rounded-full border-2 border-lamp/25 border-t-lamp" />{t("play.opening")}</div>
    );
  }

  if (showReport) {
    return (
      <>
        <ReportView
          specId={specId}
          spec={spec}
          state={state}
          onViewParagraphs={setViewPids}
          onExit={() => setShowReport(false)}
        />
        {viewPids && <ParagraphViewer specId={specId} pids={viewPids} onClose={() => setViewPids(null)} />}
      </>
    );
  }

  const cluesFound = state.clues.length;

  return (
    <div className="py-5">
      {/* Case header */}
      <div className="panel mb-4 flex flex-wrap items-center justify-between gap-4 px-5 py-4">
        <div className="min-w-0">
          <p className="kicker text-lamp">
            {t("play.caseFile")}{" "}
            {{
              mystery: t("play.genre_mystery"),
              urban: t("play.genre_urban"),
              horror: t("play.genre_horror"),
              drama: t("play.genre_drama"),
            }[spec.meta.genre] ?? spec.meta.genre}
          </p>
          <h1 className="truncate font-serif text-2xl font-bold text-paper">{spec.meta.title}</h1>
          <p className="truncate text-sm text-fog/65">{spec.meta.tagline}</p>
        </div>
        <div className="flex items-center gap-6">
          <Stat label={t("play.truth")} value={`${restorePercent}%`} accent />
          <Stat label={t("play.evidence")} value={`${cluesFound}/${spec.clueCount}`} />
          <Stat label={t("play.scenes")} value={`${state.visitedScenes.length}/${spec.scenes.length}`} />
          <button onClick={() => setShowReport(true)} className="btn-primary hidden px-4 py-2 text-sm sm:inline-flex">{t("play.close")}</button>
        </div>
        <div className="h-1 w-full overflow-hidden rounded-full bg-ink-800">
          <div
            className="progress-fill h-full rounded-full bg-gradient-to-r from-crimson via-lamp-deep to-lamp"
            style={{ width: `${restorePercent}%` }}
          />
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[1.65fr_1fr]">
        {/* Left: scene */}
        <div className="space-y-4">
          <SceneBackdrop key={scene.id} artKey={sceneArtKey(scene)} className="rise-in rounded-[20px] border border-white/5">
            <div className="flex min-h-[260px] flex-col justify-end p-5 sm:min-h-[320px] sm:p-7">
              <p className="kicker text-lamp">{t("play.here")}</p>
              <h2 className="mt-1 font-serif text-3xl font-bold text-paper drop-shadow">{scene.name}</h2>
              <p className="mt-2 max-w-2xl text-sm leading-6 text-fog/90">{scene.description}</p>
            </div>
          </SceneBackdrop>

          <section className="panel p-5">
            <div className="flex items-center justify-between">
              <h3 className="kicker text-mist">{t("play.notes")}</h3>
              {busy && <span className="font-mono text-[11px] text-lamp">{t("play.working")}</span>}
            </div>
            <div ref={narrRef} className="scroll-thin mt-3 max-h-56 space-y-2.5 overflow-y-auto pr-1 text-sm leading-6">
              {narration.map((n, i) => (
                <p
                  key={i}
                  className={`rise-in ${
                    n.kind === "clue"
                      ? "font-semibold text-lamp"
                      : n.kind === "system"
                        ? "text-[#f3b6b0]"
                        : n.kind === "arrival"
                          ? `font-serif text-fog/70 ${spec.meta.language === "zh" ? "" : "italic"}`
                          : "text-fog/90"
                  }`}
                >
                  {n.kind === "clue" ? "◆ " : n.kind === "system" ? "! " : ""}
                  {n.kind === "clue" ? t("play.newEvidence", { name: n.text }) : n.error ? errorMessage(n.error.cause, t, n.error.fallback) : n.text}
                </p>
              ))}
            </div>

            {scene.hotspots.length > 0 && (
              <div className="mt-5">
                <h3 className="kicker mb-2 text-mist">{t("play.inspect")}</h3>
                <div className="flex flex-wrap gap-2">
                  {scene.hotspots.map((h) => (
                    <button
                      key={h.id}
                      onClick={() => onHotspot(h.id)}
                      disabled={busy}
                      className="btn-ghost px-3 py-2 text-sm"
                    >
                      <span className="text-lamp" aria-hidden="true">
                        {h.action === "interact" ? "✋" : "⌕"}
                      </span>
                      {h.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-5">
              <h3 className="kicker mb-2 text-mist">{t("play.go")}</h3>
              <div className="flex flex-wrap gap-2">
                {scene.connections.map((cid) => {
                  const target = spec.scenes.find((s) => s.id === cid);
                  if (!target) return null;
                  const visited = state.visitedScenes.includes(cid);
                  return (
                    <button
                      key={cid}
                      onClick={() => onMove(cid)}
                      disabled={busy}
                      className="inline-flex items-center gap-2 rounded-xl bg-teal/10 px-3 py-2 text-sm font-medium text-teal ring-1 ring-teal/25 transition hover:bg-teal/20 disabled:opacity-50"
                    >
                      → {target.name}
                      {visited && <span className="font-mono text-[10px] text-teal/60">{t("play.visited")}</span>}
                    </button>
                  );
                })}
              </div>
            </div>
          </section>

          {presentNpcs.length > 0 && (
            <section className="panel p-5">
              <h3 className="kicker mb-3 text-mist">{t("play.people")}</h3>
              <div className="grid gap-2 sm:grid-cols-2">
                {presentNpcs.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setOpenNpc(c.id)}
                    className="group flex items-center gap-3 rounded-xl border border-white/5 bg-ink-950/40 p-3 text-left transition hover:border-lamp/40"
                  >
                    <Portrait type={c.portraitType} name={c.name} size={52} />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate font-serif text-base font-bold text-paper">{c.name}</span>
                      <span className="block truncate text-xs text-mist">{c.role}</span>
                      <span className="mt-0.5 block text-xs text-lamp opacity-0 transition group-hover:opacity-100">{t("play.question")}</span>
                    </span>
                    {ATTITUDE_LABEL[c.attitude] && (
                      <span className="shrink-0 rounded-full bg-ink-700 px-2 py-0.5 font-mono text-[10px] text-fog/70">
                        {ATTITUDE_LABEL[c.attitude]}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Right: evidence board + theory */}
        <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          <div className="panel p-1.5">
            <div className="grid grid-cols-2 gap-1 text-sm" role="tablist">
              {(["evidence", "theory"] as const).map((tab) => (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={sideTab === tab}
                  onClick={() => setSideTab(tab)}
                  className={`rounded-xl py-2 font-medium transition ${
                    sideTab === tab ? "bg-ink-700 text-paper" : "text-mist hover:text-fog"
                  }`}
                >
                  {tab === "evidence" ? t("play.evidenceCount", { count: cluesFound }) : t("play.theory")}
                </button>
              ))}
            </div>
          </div>

          {sideTab === "evidence" ? (
            <section className="panel p-4">
              {cluesFound === 0 ? (
                <div className="py-8 text-center">
                  <Mascot size={64} mood="think" />
                  <p className="mt-3 text-sm text-mist">{t("play.empty")}</p>
                </div>
              ) : (
                <ul className="scroll-thin max-h-[60vh] space-y-3 overflow-y-auto pr-1">
                  {state.clues.map((id, i) => {
                    const d = clueDetails[id];
                    return (
                      <li
                        key={id}
                        className={`evidence p-4 transition ${freshClue === id ? "ring-2 ring-lamp" : ""}`}
                        style={{ transform: `rotate(${i % 2 === 0 ? -0.6 : 0.5}deg)` }}
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-[10px] text-paper-ink/45">#{String(i + 1).padStart(2, "0")}</span>
                          <span className="font-serif text-base font-bold">{d?.title ?? t("play.evidence")}</span>
                          {d?.isCore && <span className="stamp ml-auto text-[9px] text-crimson">{t("play.key")}</span>}
                        </div>
                        {d?.text && <p className="mt-1.5 text-sm leading-6 text-paper-ink/80">{d.text}</p>}
                        {d?.paragraphIds?.length ? (
                          <button
                            onClick={() => setViewPids(d.paragraphIds)}
                            className="mt-2 text-xs font-semibold text-crimson hover:underline"
                          >{t("common.original")}</button>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          ) : (
            <section className="panel p-4">
              <p className="text-sm text-fog/75">{t("play.theoryHelp")}</p>
              {spec.puzzles.length > 0 && (
                <select
                  value={puzzleId}
                  onChange={(e) => setPuzzleId(e.target.value)}
                  className="field mt-3 px-3 py-2 text-sm"
                >
                  <option value="">{t("play.openTheory")}</option>
                  {spec.puzzles.map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.question}
                    </option>
                  ))}
                </select>
              )}
              {puzzleId && (
                <p className="mt-2 rounded-lg bg-lamp/10 px-3 py-2 text-xs text-lamp">{t("play.hint")} {spec.puzzles.find((p) => p.id === puzzleId)?.hint}
                </p>
              )}
              <textarea
                value={hypothesis}
                onChange={(e) => setHypothesis(e.target.value)}
                placeholder={t("play.placeholder")}
                rows={5}
                maxLength={500}
                className="field scroll-thin mt-3 resize-y px-3 py-2 text-sm leading-6"
              />
              <button
                onClick={onSubmitDeduce}
                disabled={busy || hypothesis.trim().length < 4}
                className="btn-primary mt-3 w-full py-2.5 text-sm"
              >{t("play.submit")}</button>

              {lastVerdict && (
                <div className="rise-in mt-4 rounded-xl border border-white/5 bg-ink-950/50 p-3 text-sm">
                  <p
                    className={`font-semibold ${
                      lastVerdict.verdict === "on_track"
                        ? "text-teal"
                        : lastVerdict.verdict === "partial"
                          ? "text-lamp"
                          : "text-mist"
                    }`}
                  >
                    {VERDICT_LABEL[lastVerdict.verdict]}
                    {lastVerdict.newHits > 0 && (
                      <span className="ml-2 font-mono text-xs text-teal">{t("play.facts", { count: lastVerdict.newHits })}</span>
                    )}
                  </p>
                  <p className="mt-1 leading-6 text-fog/80">
                    {lastVerdict.comment}
                    {lastVerdict.mock && <span className="ml-1 text-xs text-mist">{t("play.offline")}</span>}
                  </p>
                </div>
              )}
            </section>
          )}

          <button
            onClick={() => setShowReport(true)}
            className="w-full rounded-xl border border-crimson/40 bg-crimson/10 py-3 text-sm font-semibold text-[#f3b6b0] transition hover:bg-crimson/20"
          >{t("play.closeEnough")}</button>
        </aside>
      </div>

      {openNpc && (
        <NpcDialog
          specId={specId}
          character={spec.characters.find((c) => c.id === openNpc)!}
          state={state}
          onState={setState}
          onClue={absorbClue}
          onClose={() => setOpenNpc(null)}
        />
      )}

      {viewPids && <ParagraphViewer specId={specId} pids={viewPids} onClose={() => setViewPids(null)} />}
    </div>
  );
}

function Stat({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className="text-center">
      <div className={`font-serif text-xl font-bold ${accent ? "text-lamp" : "text-paper"}`}>{value}</div>
      <div className="kicker text-[9px] text-mist">{label}</div>
    </div>
  );
}
