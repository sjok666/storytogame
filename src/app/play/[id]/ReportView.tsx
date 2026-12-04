"use client";

// Case report: the only screen that reveals the truth. Truth facts and foreshadowing never reach the
// client during play; closing the case calls /report once and receives the full reveal.

import { useI18n } from "@/lib/i18n/client";
import { errorMessage, type UiError } from "@/lib/i18n";
import { useEffect, useState } from "react";
import Link from "next/link";
import { Mascot } from "@/components/Brand";
import {
  fetchReport,
  type PublicSpec,
  type RuntimeState,
  type StoryReport,
} from "@/lib/story/client";

export default function ReportView({
  specId,
  state,
  onViewParagraphs,
  onExit,
}: {
  specId: string;
  spec: PublicSpec;
  state: RuntimeState;
  onViewParagraphs: (pids: string[]) => void;
  onExit: () => void;
}) {
  const { t } = useI18n();
  const ENDING_STYLE: Record<
    StoryReport["endingType"],
    { label: string; stamp: string; glow: string; mood: "think" | "calm" | "wow" }
  > = {
    BAD: { label: t("report.BAD"), stamp: "text-mist", glow: "from-ink-700/40", mood: "think" },
    NORMAL: { label: t("report.NORMAL"), stamp: "text-lamp", glow: "from-lamp/15", mood: "calm" },
    TRUE: { label: t("report.TRUE"), stamp: "text-crimson", glow: "from-crimson/20", mood: "wow" },
  };

  const [report, setReport] = useState<StoryReport | null>(null);
  const [error, setError] = useState<UiError | null>(null);

  useEffect(() => {
    let alive = true;
    fetchReport(specId, state)
      .then((r) => alive && setReport(r.report))
      .catch((e) => alive && setError({ cause: e, fallback: "report.failed" }));
    return () => {
      alive = false;
    };
    // The report is resolved once, when the case is closed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  if (error) {
    return (
      <div className="py-20 text-center">
        <Mascot mood="think" size={96} />
        <p className="mt-4 text-fog/70">{errorMessage(error.cause, t, error.fallback)}</p>
        <button onClick={onExit} className="btn-ghost mt-5 px-5 py-2 text-sm">{t("report.back")}</button>
      </div>
    );
  }

  if (!report) {
    return (
      <div className="py-28 text-center text-mist">
        <div className="mx-auto mb-4 size-9 animate-spin rounded-full border-2 border-crimson/25 border-t-crimson" />{t("report.loading")}</div>
    );
  }

  const style = ENDING_STYLE[report.endingType];
  const hitTruths = report.truths.filter((t) => t.hit).length;

  return (
    <div className="mx-auto max-w-4xl py-6">
      <section className={`panel relative overflow-hidden bg-gradient-to-b ${style.glow} to-transparent px-6 py-10 text-center`}>
        <div className="flex flex-col items-center gap-3">
          <Mascot mood={style.mood} size={88} />
          <span className={`stamp text-sm ${style.stamp}`}>{style.label}</span>
          <h1 className="mt-2 font-serif text-3xl font-bold text-paper sm:text-4xl">{report.endingTitle}</h1>
          <p className={`max-w-xl font-serif text-base leading-7 text-fog/85 ${/[\u4e00-\u9fff]/.test(report.closing) ? "" : "italic"}`}>{report.closing}</p>
          <div className="mt-3 font-serif text-6xl font-bold text-lamp">{report.restorePercent}%</div>
          <p className="kicker text-mist">{t("report.reconstructed")}</p>
        </div>
      </section>

      <section className="mt-4 grid grid-cols-3 gap-3">
        <Metric label={t("report.facts")} value={`${hitTruths}/${report.truths.length}`} />
        <Metric label={t("report.evidence")} value={`${report.coreCluesFound}/${report.coreCluesTotal}`} />
        <Metric label={t("report.scenes")} value={`${report.scenesVisited}/${report.scenesTotal}`} />
      </section>

      <div className="mt-4 grid gap-4 md:grid-cols-2">
        <section className="evidence p-6 md:col-span-2">
          <p className="kicker text-crimson">{t("report.note")}</p>
          <p className="mt-2 font-serif text-base leading-7">
            {report.comment}
            {report.mock && <span className="ml-1 font-sans text-xs text-paper-ink/45">{t("report.offline")}</span>}
          </p>
        </section>

        <section className="panel p-5 md:col-span-2">
          <h2 className="font-serif text-xl font-bold text-paper">{t("report.truth")}</h2>
          <ul className="mt-3 space-y-2">
            {report.truths.map((truth) => (
              <li
                key={truth.id}
                className={`flex gap-3 rounded-xl p-3 text-sm leading-6 ${
                  truth.hit ? "bg-teal/10 ring-1 ring-teal/20" : "bg-ink-950/50"
                }`}
              >
                <span className={`font-mono ${truth.hit ? "text-teal" : "text-mist/60"}`}>{truth.hit ? "✓" : "○"}</span>
                <span className={truth.hit ? "text-paper" : "text-fog/60"}>{truth.text}</span>
              </li>
            ))}
          </ul>
          <p className="mt-3 text-xs text-mist">{t("report.legend")}</p>
        </section>

        {report.foreshadows.length > 0 && (
          <section className="panel p-5">
            <h2 className="font-serif text-xl font-bold text-paper">{t("report.clues")}</h2>
            <ul className="mt-3 space-y-3">
              {report.foreshadows.map((f, i) => (
                <li key={i} className="rounded-xl bg-ink-950/50 p-3">
                  <p className="text-sm leading-6 text-fog/90">{f.text}</p>
                  {f.note && <p className="mt-1 text-xs text-mist">{f.note}</p>}
                  {f.paragraphIds.length > 0 && (
                    <button
                      onClick={() => onViewParagraphs(f.paragraphIds)}
                      className="mt-1.5 text-xs font-semibold text-lamp hover:underline"
                    >{t("common.original")}</button>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        <section className={`panel p-5 ${report.foreshadows.length > 0 ? "" : "md:col-span-2"}`}>
          <h2 className="font-serif text-xl font-bold text-paper">{t("report.theme")}</h2>
          <p className="mt-2 text-sm leading-7 text-fog/85">{report.theme}</p>
          {report.motifs.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-1.5">
              {report.motifs.map((m, i) => (
                <span key={i} className="rounded-full bg-ink-700 px-2.5 py-0.5 text-xs text-fog/80">
                  {m}
                </span>
              ))}
            </div>
          )}
        </section>
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        <button onClick={onExit} className="btn-ghost px-5 py-2.5 text-sm">{t("report.back")}</button>
        <Link href="/create" className="btn-primary flex-1 py-2.5 text-sm">{t("report.another")}</Link>
      </div>
    </div>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div className="panel p-4 text-center">
      <div className="font-serif text-2xl font-bold text-paper">{value}</div>
      <div className="kicker text-[9px] text-mist">{label}</div>
    </div>
  );
}
