"use client";

// Interrogation panel. The server lets a character answer only within what they know; secrets stay
// server-side and a clue is returned only when the right question unlocks it. Dialog history lives
// in RuntimeState.dialog[charId] and is accumulated by the server on every turn.

import { useI18n } from "@/lib/i18n/client";
import { errorMessage, type UiError } from "@/lib/i18n";
import { useEffect, useRef, useState } from "react";
import { Portrait } from "@/components/SceneArt";
import {
  askNpc,
  type PublicSpec,
  type RuntimeState,
  type PublicClueDetail,
} from "@/lib/story/client";

type Character = PublicSpec["characters"][number];

export default function NpcDialog({
  specId,
  character,
  state,
  onState,
  onClue,
  onClose,
}: {
  specId: string;
  character: Character;
  state: RuntimeState;
  onState: (s: RuntimeState) => void;
  onClue: (clue: PublicClueDetail) => void;
  onClose: () => void;
}) {
  const { t } = useI18n();
  const ATTITUDE_HINT: Record<string, string> = {
    open: t("npc.open"),
    guarded: t("npc.guarded"),
    hostile: t("npc.hostile"),
  };

  const STARTERS = [t("npc.where"), t("npc.what"), t("npc.who")];

  const [question, setQuestion] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<UiError | null>(null);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const turns = state.dialog[character.id] ?? [];

  useEffect(() => {
    logRef.current?.scrollTo({ top: 1e6, behavior: "smooth" });
  }, [turns.length, busy]);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  async function ask(q: string) {
    q = q.trim();
    if (!q || busy) return;
    setBusy(true);
    setError(null);
    try {
      const res = await askNpc(specId, state, character.id, q);
      onState(res.state);
      if (res.unlockedClue) onClue(res.unlockedClue);
      setQuestion("");
    } catch (e) {
      setError({ cause: e, fallback: "npc.failed" });
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink-950/75 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t("npc.question", { name: character.name })}
    >
      <div
        className="panel rise-in flex h-[88vh] w-full max-w-xl flex-col overflow-hidden rounded-b-none sm:h-[74vh] sm:rounded-b-[18px]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-4 border-b border-white/5 bg-ink-950/40 p-4">
          <Portrait type={character.portraitType} name={character.name} size={64} />
          <div className="min-w-0 flex-1">
            <p className="kicker text-lamp">{t("npc.heading")}</p>
            <p className="truncate font-serif text-xl font-bold text-paper">{character.name}</p>
            <p className="truncate text-xs text-mist">
              {character.role} · {ATTITUDE_HINT[character.attitude] ?? character.personality}
            </p>
          </div>
          <button onClick={onClose} className="btn-ghost size-9 shrink-0 text-sm" aria-label={t("npc.end")}>
            ✕
          </button>
        </div>

        <div ref={logRef} className="scroll-thin flex-1 space-y-3 overflow-y-auto p-4">
          {turns.length === 0 && (
            <div className="py-6 text-center">
              <p className="text-sm text-mist">{t("npc.help")}</p>
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {STARTERS.map((s) => (
                  <button key={s} onClick={() => ask(s)} disabled={busy} className="btn-ghost px-3 py-1.5 text-xs">
                    {s}
                  </button>
                ))}
              </div>
            </div>
          )}
          {turns.map((turn, i) => (
            <div key={i} className={`rise-in flex ${turn.role === "player" ? "justify-end" : "justify-start"}`}>
              <div
                className={`max-w-[82%] rounded-2xl px-3.5 py-2 text-sm leading-6 ${
                  turn.role === "player"
                    ? "rounded-br-md bg-lamp text-ink-950"
                    : "rounded-bl-md bg-ink-700/80 font-serif text-[15px] text-paper"
                }`}
              >
                {turn.text}
                {turn.revealedClue && (
                  <span className="mt-1 block font-sans text-xs font-semibold text-lamp">{t("npc.added")}</span>
                )}
              </div>
            </div>
          ))}
          {busy && (
            <div className="flex justify-start">
              <div className="rounded-2xl rounded-bl-md bg-ink-700/60 px-3.5 py-2 text-sm text-mist">
                {t("npc.thinking", { name: character.name })}
              </div>
            </div>
          )}
        </div>

        {error && <p className="px-4 text-xs text-[#f3b6b0]">{errorMessage(error.cause, t, error.fallback)}</p>}
        <div className="flex items-end gap-2 border-t border-white/5 p-3">
          <textarea
            ref={inputRef}
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                ask(question);
              }
            }}
            placeholder={t("npc.placeholder", { name: character.name })}
            rows={1}
            maxLength={200}
            className="field max-h-28 flex-1 resize-none px-3 py-2 text-sm leading-6"
          />
          <button
            onClick={() => ask(question)}
            disabled={busy || !question.trim()}
            className="btn-primary shrink-0 px-4 py-2 text-sm"
          >{t("npc.ask")}</button>
        </div>
      </div>
    </div>
  );
}
