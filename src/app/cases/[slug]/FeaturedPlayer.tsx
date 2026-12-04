"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import type { FeaturedAction, FeaturedView } from "@/lib/featured/session";

type PlayAction = (action: FeaturedAction) => void;
type Position = { x: number; y: number; w?: number; h?: number };
const actionStyle = "btn-primary px-4 py-2 text-sm disabled:cursor-not-allowed disabled:opacity-50";
const choiceStyle = "btn-ghost px-4 py-2 text-left text-sm disabled:cursor-not-allowed disabled:opacity-50";

function SceneImage({ src, alt = "", children }: { src: string; alt?: string; children?: ReactNode }) {
  return (
    <div className="relative overflow-hidden rounded-xl border border-white/10 bg-ink-950">
      <Image src={src} alt={alt} width={1440} height={900} unoptimized className="h-auto w-full" />
      {children}
    </div>
  );
}

function SceneSpots({ items, choose }: { items: { label: string; position?: Position; found?: boolean }[]; choose: (index: number) => void }) {
  return items.map(({ label, position, found }, index) => position && (
    <button
      key={index}
      type="button"
      aria-label={label}
      title={label}
      onClick={() => choose(index)}
      className="absolute min-h-6 min-w-6 rounded-md border border-lamp/60 bg-ink-950/25 text-xs text-paper hover:bg-lamp/25 focus-visible:bg-lamp/30"
      style={{ left: `${position.x}%`, top: `${position.y}%`, width: `${position.w ?? 8}%`, height: `${position.h ?? 10}%` }}
    >
      {found ? "✓" : "⌖"}
    </button>
  ));
}

function SourceExcerpt({ reference, passage, url }: { reference?: string | number; passage?: string; url?: string }) {
  if (!reference && !passage) return null;
  return (
    <details className="mt-2 text-sm text-mist">
      <summary className="cursor-pointer text-lamp">Story reference {reference && <span className="font-mono text-xs">· {reference}</span>}</summary>
      {passage && <blockquote className="mt-2 border-l border-lamp/40 pl-3 font-serif text-fog">{passage}</blockquote>}
      {url && <a href={url} className="mt-2 block text-lamp underline" target="_blank" rel="noreferrer">Read the original work</a>}
    </details>
  );
}

function Testimony({ interview, play, explore }: { interview: NonNullable<FeaturedView["interview"]>; play: PlayAction; explore?: boolean }) {
  const [question, setQuestion] = useState("");
  function ask(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (question.trim()) play({ type: "question", id: question.trim() });
    setQuestion("");
  }
  return (
    <section className="space-y-3">
      <h2 className="font-serif text-2xl text-paper">{explore ? "Follow-up questions" : interview.title}</h2>
      {!explore && <p className="text-fog">{interview.intro}</p>}
      <div className="flex flex-wrap gap-2">
        {interview.topics.map((topic) => (
          <button type="button" key={topic.id} className={choiceStyle} onClick={() => play({ type: "ask", id: topic.id })}>
            {topic.heard && <span aria-hidden="true">✓ </span>}{topic.label}
          </button>
        ))}
      </div>
      <form className="flex flex-wrap gap-2" onSubmit={ask}>
        <input aria-label="Ask a question" className="field min-w-40 flex-1 px-3 py-2 text-sm" placeholder={`Ask ${interview.personaName ?? "a witness"} a question…`} maxLength={300} value={question} onChange={(event) => setQuestion(event.target.value)} />
        <button type="submit" className={choiceStyle} disabled={!question.trim()}>Ask</button>
      </form>
      {!explore && <button type="button" className={actionStyle} onClick={() => play({ type: "explore" })}>{interview.depart}</button>}
    </section>
  );
}

function Story({ story, play }: { story: NonNullable<FeaturedView["story"]>; play: PlayAction }) {
  const choose = (index: number) => play({
    type: story.type === "choice" ? "story-choice" : story.type === "hotspot" ? "story-spot" : "deduction",
    index, id: story.options?.[index]?.id,
  });
  return (
    <section className="space-y-4">
      <div className="flex items-start justify-between gap-4">
        <h2 className="font-serif text-2xl text-paper">{story.chapter ?? (story.type === "dedscene" ? "Observe and deduce" : "Story")}</h2>
        <p className="shrink-0 font-mono text-xs text-mist">{story.progress}</p>
      </div>
      <SceneImage src={story.image}>
        <SceneSpots items={story.options ?? []} choose={choose} />
      </SceneImage>
      {story.lines && <div className="space-y-3 font-serif text-lg leading-relaxed text-fog">
        {story.lines.map((line, index) => (
          <div key={index} className="flex items-start gap-3">
            {line.portrait && <Image src={line.portrait} alt="" width={56} height={56} unoptimized className="size-12 shrink-0 rounded-lg object-cover" />}
            <p>{line.speaker && <strong className="block font-sans text-sm text-lamp">{line.speaker}</strong>}{line.text}</p>
          </div>
        ))}
      </div>}
      {story.prompt && <p className="font-serif text-lg text-paper">{story.prompt}</p>}
      {story.options && <div className="flex flex-wrap gap-2">
        {story.options.map((option) => (
          <button type="button" key={option.index} className={choiceStyle} onClick={() => choose(option.index)}>{option.label}</button>
        ))}
      </div>}
      {story.type === "text" && <button type="button" className={actionStyle} onClick={() => play({ type: "next" })}>Continue →</button>}
    </section>
  );
}

function Investigation({ view, play }: { view: FeaturedView; play: PlayAction }) {
  const scene = view.scene;
  if (!scene) return null;
  const inspect = (index: number) => play({ type: "inspect", id: scene.spots[index].id });
  return (
    <section className="space-y-4">
      <h2 className="font-serif text-2xl text-paper">{scene.title}</h2>
      <p className="text-fog">{scene.text}</p>
      <SceneImage src={scene.image}>
        <SceneSpots items={scene.spots} choose={inspect} />
      </SceneImage>
      <div className="flex flex-wrap gap-2">
        {scene.spots.map((spot, index) => <button key={spot.id} type="button" className={choiceStyle} onClick={() => inspect(index)}>{spot.found && "✓ "}{spot.label}</button>)}
      </div>
      {scene.decision && <div className="rounded-xl border border-lamp/35 bg-ink-950/40 p-4">
        <h3 className="font-serif text-lg text-paper">{scene.decision.prompt}</h3>
        <div className="mt-3 flex flex-wrap gap-2">
          {scene.decision.options.map((option) => <button key={option.id} type="button" className={choiceStyle} onClick={() => play({ type: "decide", id: option.id })}>{option.label}</button>)}
        </div>
      </div>}
      {scene.cards?.map((card) => <div key={card.id} className="rounded-xl border border-white/10 p-3">
        <p className="mb-2 text-sm text-fog">{card.prompt}</p>
        <button type="button" className={choiceStyle} onClick={() => play({ type: "knowledge", id: card.id })}>{card.read && "✓ "}{card.label}</button>
      </div>)}
      <nav className="flex flex-wrap gap-2" aria-label="Scene exits">
        {scene.exits.map((exit) => <button key={exit.id} type="button" className={choiceStyle} onClick={() => play({ type: "move", id: exit.id })}>Go to {exit.label} →</button>)}
        <button type="button" className={actionStyle} disabled={!scene.canReason} onClick={() => play({ type: "reason" })}>{scene.reason}</button>
      </nav>
      {!scene.canReason && <p className="text-sm text-mist">{scene.collectFirst}</p>}
      {view.interview && <details className="border-t border-white/10 pt-3">
        <summary className="mb-3 cursor-pointer text-lamp">Ask a follow-up question</summary>
        <Testimony interview={view.interview} play={play} explore />
      </details>}
    </section>
  );
}

const stances = [["support", "Supports"], ["oppose", "Contradicts"], ["insufficient", "Inconclusive"]] as const;

function Reasoning({ view, play }: { view: FeaturedView; play: PlayAction }) {
  const reasoning = view.reasoning;
  if (!reasoning) return null;
  return (
    <section className="space-y-4">
      <h2 className="font-serif text-2xl text-paper">{reasoning.title}</h2>
      {reasoning.intro && <p className="text-fog">{reasoning.intro}</p>}
      {reasoning.hypotheses?.map((hypothesis) => <details key={hypothesis.id} className="rounded-lg border border-white/10 p-3">
        <summary className="cursor-pointer text-paper">{hypothesis.statement}</summary>
        <p className="mt-2 text-sm text-mist">{hypothesis.hint}</p>
        {hypothesis.evidence.map((item) => <div key={item.id} className="mt-3">
          <p className="mb-1 text-sm text-fog">{item.label}</p>
          <div className="flex flex-wrap gap-2">
            {stances.map(([stance, label]) => <button key={stance} type="button" className={choiceStyle} onClick={() => play({ type: "hypothesis", index: hypothesis.index, id: item.id, stance })}>{label}</button>)}
          </div>
        </div>)}
      </details>)}
      <div className="grid gap-3 sm:grid-cols-2">
        {reasoning.slots.map((slot, index) => <div key={slot.key} className="rounded-xl border border-white/10 p-3 text-sm text-paper">
          {slot.interrogation && <details className="mb-3">
            <summary className="cursor-pointer text-lamp">{slot.interrogation.prompt}</summary>
            <div className="mt-2"><SceneImage src={slot.interrogation.scene} /></div>
            <details className="mt-2 text-mist"><summary className="cursor-pointer">Show a hint</summary>{slot.interrogation.hint}</details>
          </details>}
          <label className="mb-2 block" htmlFor={`featured-slot-${index}`}>{slot.label}</label>
          <select id={`featured-slot-${index}`} className="field w-full px-2 py-2" value={slot.current ?? ""} onChange={(event) => {
            const id = event.target.value;
            play({ type: id && slot.interrogation ? "review-clue" : "slot", index, id });
          }}>
            <option value="">Select evidence</option>
            {view.evidence.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
          </select>
          {slot.verdict && <span className="mt-2 block text-lamp">{slot.verdict.ok ? "✓ Fits" : slot.verdict.reason}</span>}
        </div>)}
      </div>
      {reasoning.accusation && <div className="rounded-xl border border-lamp/35 p-4">
        <h3 className="mb-2 font-serif text-lg text-paper">Who is responsible?</h3>
        <div className="flex flex-wrap gap-2">
          {reasoning.accusation.map((suspect) => <button key={suspect.id} type="button" className={choiceStyle} onClick={() => play({ type: "accuse", id: suspect.id })}>{suspect.label}</button>)}
        </div>
      </div>}
      <div className="flex flex-wrap gap-2">
        <button type="button" className={choiceStyle} onClick={() => play({ type: "explore" })}>← Back to the scene</button>
        <button type="button" className={actionStyle} onClick={() => play({ type: "check" })}>Check the evidence</button>
        {reasoning.submitted && !reasoning.accusation && <button type="button" className={actionStyle} onClick={() => play({ type: "vigil" })}>{reasoning.toVigil ?? "Begin the final scene →"}</button>}
      </div>
    </section>
  );
}

function Vigil({ view, play }: { view: FeaturedView; play: PlayAction }) {
  const vigil = view.vigil;
  if (!vigil) return null;
  const quote = vigil.reference?.quote;
  return (
    <section className="space-y-4">
      <h2 className="font-serif text-2xl text-paper">{vigil.title}</h2>
      <p className="font-mono text-xs text-lamp">{vigil.beat} / {vigil.total}</p>
      <SceneImage src={vigil.image} />
      <p className="font-serif text-lg leading-relaxed text-fog">{vigil.text}</p>
      {vigil.reference && <SourceExcerpt reference={vigil.reference.line} passage={typeof quote === "string" ? quote : quote?.text} url={view.meta.sourceUrl} />}
      {vigil.options.some((option) => option.locked) && <p className="text-sm text-mist">{vigil.hint ?? "Investigate more evidence to unlock every choice."}</p>}
      <div className="flex flex-wrap gap-2">
        {vigil.options.map((option) => <button type="button" key={option.id} disabled={option.locked} className={choiceStyle} onClick={() => play({ type: "act", id: option.id })}>{option.label}</button>)}
      </div>
    </section>
  );
}

function CaseReview({ view, restart }: { view: FeaturedView; restart: () => void }) {
  const { ending } = view;
  if (!ending) return null;
  const { report, finale } = ending;
  return (
    <section className="space-y-4">
      <p className="kicker text-lamp">Ending</p>
      <h2 className="font-serif text-3xl text-paper">{ending.title}</h2>
      <SceneImage src={ending.image} />
      <p className="font-serif text-lg leading-relaxed text-fog">{ending.closing}</p>
      {ending.archetype && <div className="rounded-xl border border-white/10 p-4">
        <h3 className="font-serif text-xl text-paper">{ending.archetype.name}</h3>
        <p className="text-fog">{ending.archetype.tagline}</p>
      </div>}
      <h3 className="font-serif text-xl text-paper">{ending.truthTitle}</h3>
      <p className="text-sm text-lamp">{report.restorePercent}% reconstructed · {report.coreCluesFound} / {report.coreCluesTotal} key clues</p>
      {report.accusation?.name && <p className="text-sm text-fog">Responsible: {report.accusation.name}</p>}
      {report.chainSlots?.map((slot) => <p key={slot.key} className="text-sm text-fog">{slot.ok ? "✓" : "○"} {slot.label}{slot.reason && ` · ${slot.reason}`}</p>)}
      <ul className="space-y-3">
        {report.truth.map((truth, index) => <li key={index} className="border-t border-white/10 pt-3 text-sm text-fog">
          {truth.hit ? "✓" : "○"} {truth.text}<SourceExcerpt reference={truth.line} passage={truth.passage} url={view.meta.sourceUrl} />
        </li>)}
      </ul>
      {finale && <details>
        <summary className="mb-3 cursor-pointer text-lamp">{finale.title}</summary>
        <SceneImage src={finale.image} />
        {[...finale.death, ...finale.reveals.map((item) => item.text)].map((line, index) => <p key={index} className="mt-3 text-fog">{line}</p>)}
      </details>}
      <button type="button" className={actionStyle} onClick={restart}>{ending.restart}</button>
    </section>
  );
}

function CaseArchive({ view }: { view: FeaturedView }) {
  const { archive, evidence } = view;
  const names = new Map(archive.characters.map(({ id, name }) => [id, name]));
  const nodes = new Map(archive.graph.entities.map(({ id, name }) => [id, name]));
  return (
    <aside className="panel h-fit space-y-4 p-4 text-sm">
      <details open>
        <summary className="cursor-pointer font-serif text-lg text-paper">Evidence board <span className="font-sans text-xs text-mist">· {evidence.length}</span></summary>
        {!evidence.length && <p className="mt-2 text-mist">Collected facts and findings appear here.</p>}
        {evidence.map((item) => <div key={item.id} className="mt-2 border-t border-white/10 pt-2">
          <p className="font-medium text-paper">{item.label}</p>
          {item.image && <details className="mt-2">
            <summary className="mb-2 cursor-pointer text-lamp">Inspect the object</summary>
            <SceneImage src={item.image} alt={item.label} />
          </details>}
          {item.note && <p className="mt-1 text-fog">{item.note}</p>}
          <SourceExcerpt reference={item.line} passage={item.passage} url={view.meta.sourceUrl} />
        </div>)}
      </details>
      <details>
        <summary className="cursor-pointer font-serif text-lg text-paper">Character files</summary>
        {archive.characters.map((character) => <div key={character.id} className="mt-3 flex gap-3 text-fog">
          {character.image && <Image src={character.image} alt="" width={48} height={64} unoptimized className="h-16 w-12 rounded object-cover" />}
          <div><strong className="text-paper">{character.name}</strong><p className="text-mist">{character.role}</p><p>{character.portrait}</p></div>
        </div>)}
      </details>
      <details>
        <summary className="cursor-pointer font-serif text-lg text-paper">Locations</summary>
        {archive.scenes.map((scene) => <div key={scene.id} className="mt-3 text-fog">
          <strong className="text-paper">{scene.title}</strong><p>{scene.text}</p>
        </div>)}
      </details>
      {!!archive.relations?.length && <details>
        <summary className="cursor-pointer font-serif text-lg text-paper">Relationships</summary>
        {archive.relations.map((relation) => <div key={relation.id} className="mt-3 text-fog">
          <strong>{names.get(relation.from)} · {names.get(relation.to)}</strong><p>{relation.type}</p>
        </div>)}
      </details>}
      {!!(archive.graph.entities.length || archive.graph.events.length) && <details>
        <summary className="cursor-pointer font-serif text-lg text-paper">Discovered connections</summary>
        {archive.graph.entities.map((item) => <p key={item.id} className="mt-2 text-fog">{item.name}</p>)}
        {archive.graph.relations.map((item, index) => <p key={index} className="mt-2 text-fog">{nodes.get(item.source)} · {item.label ?? item.type} · {nodes.get(item.target)}</p>)}
        {archive.graph.events.map((item) => <p key={item.id} className="mt-2 text-fog">{item.name}</p>)}
      </details>}
    </aside>
  );
}

async function loadView(slug: string, history: FeaturedAction[], action?: FeaturedAction, signal?: AbortSignal) {
  const response = await fetch(`/api/featured/${encodeURIComponent(slug)}`, {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ history, action }), signal,
  });
  if (!response.ok) throw new Error("The case could not be loaded. Please try again.");
  return await response.json() as FeaturedView;
}

export default function FeaturedPlayer({ slug, initial }: { slug: string; initial: FeaturedView }) {
  const key = `casefile:featured:v1:${slug}`;
  const [view, setView] = useState(initial);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [ready, setReady] = useState(false);
  const history = useRef<FeaturedAction[]>([]);
  const request = useRef(false);

  useEffect(() => {
    const controller = new AbortController();
    async function restore() {
      try {
        const saved: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
        if (Array.isArray(saved) && saved.length) {
          const restored = await loadView(slug, saved, undefined, controller.signal);
          if (controller.signal.aborted) return;
          if (restored.accepted) {
            history.current = saved;
            setView(restored);
          } else {
            setError(restored.message);
          }
        }
      } catch {
        if (!controller.signal.aborted) setError("Saved progress could not be restored. You can start a new playthrough.");
      } finally {
        if (!controller.signal.aborted) setReady(true);
      }
    }
    void restore();
    return () => controller.abort();
  }, [key, slug]);

  const play: PlayAction = async (action) => {
    if (!ready || request.current) return;
    request.current = true;
    setBusy(true);
    setError("");
    try {
      const next = await loadView(slug, history.current, action);
      setView(next);
      if (next.accepted) {
        history.current = [...history.current, action];
        // 存档按案件隔离，本地存储不可用时仍允许在当前会话继续。
        try { localStorage.setItem(key, JSON.stringify(history.current)); } catch {}
      }
    } catch {
      setError("The case could not be updated. Please try again.");
    } finally {
      request.current = false;
      setBusy(false);
    }
  };

  function restart() {
    if (request.current) return;
    history.current = [];
    try { localStorage.removeItem(key); } catch {}
    setError("");
    setView(initial);
  }

  return (
    <div lang="en" className="py-8">
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="kicker text-lamp">{view.meta.subtitle}</p>
          <h1 className="mt-2 font-serif text-4xl font-bold text-paper">{view.meta.title}</h1>
          <p className="mt-2 text-sm text-mist">{view.meta.source}</p>
        </div>
        <Link href="/#featured-cases" className="btn-ghost px-4 py-2 text-sm">← Featured cases</Link>
      </header>
      {error && <p role="alert" className="mb-4 rounded-lg border border-crimson/55 p-3 text-sm text-fog">{error}</p>}
      <div className={view.step === "cover" ? "max-w-3xl" : "grid gap-4 lg:grid-cols-[minmax(0,1fr)_19rem]"}>
        <div className="min-w-0">
          {view.message && <p role="status" className="mb-4 whitespace-pre-line rounded-xl border-l-2 border-lamp bg-ink-900 p-4 font-serif text-lg leading-relaxed text-paper">{view.message}</p>}
          <div className="panel p-4 sm:p-6" aria-busy={busy || !ready}>
            <fieldset className="min-w-0" disabled={busy || !ready}>
              {view.step === "cover" && <section className="space-y-4">
                <p className="font-serif text-xl leading-relaxed text-fog">{view.intro.text}</p>
                <button type="button" className={actionStyle} onClick={() => play({ type: "start" })}>{view.intro.button}</button>
                {view.meta.sourceUrl && <a className="block text-sm text-lamp underline" href={view.meta.sourceUrl} target="_blank" rel="noreferrer">Read the original work</a>}
              </section>}
              {view.story && <Story story={view.story} play={play} />}
              {view.step === "interview" && view.interview && <Testimony interview={view.interview} play={play} />}
              {view.scene && <Investigation view={view} play={play} />}
              {view.reasoning && <Reasoning view={view} play={play} />}
              {view.vigil && <Vigil view={view} play={play} />}
              {view.ending && <CaseReview view={view} restart={restart} />}
            </fieldset>
          </div>
          {view.step !== "cover" && view.step !== "ending" && <button type="button" className="mt-4 text-sm text-mist hover:text-paper" onClick={restart}>Restart case</button>}
        </div>
        {view.step !== "cover" && <CaseArchive view={view} />}
      </div>
    </div>
  );
}
