"use client";

// Source viewer. Clues and foreshadowing notes carry paragraphIds; this fetches those paragraphs on
// demand so every piece of the game can be traced back to the original text. Read-only, no truth data.

import { useI18n } from "@/lib/i18n/client";
import { errorMessage, type UiError } from "@/lib/i18n";
import { useEffect, useState } from "react";
import { fetchParagraph } from "@/lib/story/client";

type Loaded = { id: string; text: string | null; note?: string };

export default function ParagraphViewer({
  specId,
  pids,
  onClose,
}: {
  specId: string;
  pids: string[];
  onClose: () => void;
}) {
  const { t } = useI18n();
  const [items, setItems] = useState<Loaded[] | null>(null);
  const [error, setError] = useState<UiError | null>(null);

  useEffect(() => {
    let alive = true;
    Promise.all(
      pids.map(async (pid) => {
        const r = await fetchParagraph(specId, pid);
        return { id: pid, text: r.paragraph?.text ?? null, note: r.note };
      }),
    )
      .then((res) => alive && setItems(res))
      .catch((e) => alive && setError({ cause: e, fallback: "paragraph.failed" }));
    return () => {
      alive = false;
    };
  }, [specId, pids]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink-950/75 p-4 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t("paragraph.original")}
    >
      <div
        className="evidence rise-in scroll-thin max-h-[80vh] w-full max-w-xl overflow-y-auto p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-center justify-between">
          <div>
            <p className="kicker text-crimson">{t("paragraph.from")}</p>
            <h3 className="font-serif text-xl font-bold">{t("paragraph.heading")}</h3>
          </div>
          <button
            onClick={onClose}
            className="grid size-8 place-items-center rounded-full text-paper-ink/50 hover:bg-paper-deep hover:text-paper-ink"
            aria-label={t("paragraph.close")}
          >
            ✕
          </button>
        </div>

        {error ? (
          <p className="text-sm text-crimson">{errorMessage(error.cause, t, error.fallback)}</p>
        ) : !items ? (
          <p className="text-sm text-paper-ink/50">{t("paragraph.loading")}</p>
        ) : (
          <div className="space-y-4">
            {items.map((it) => (
              <blockquote
                key={it.id}
                className="border-l-[3px] border-crimson/60 bg-[#fff7e3] py-2 pr-3 pl-4 font-serif text-[15px] leading-7"
              >
                <span className="mr-2 select-none font-mono text-[10px] text-paper-ink/40">¶ {it.id}</span>
                {it.text ?? <span className="italic text-paper-ink/50">{t("paragraph.unavailable")}</span>}
                {it.note && <span className="mt-1 block font-sans text-xs text-paper-ink/55">{t("paragraph.note")} {it.note}</span>}
              </blockquote>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
