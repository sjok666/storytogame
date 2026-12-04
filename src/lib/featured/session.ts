import { z } from "zod";
import { overlap, similarity } from "@/lib/similarity";
import { featuredCases } from "./catalog";
import { createEngine } from "../../../archive/build/app/game-core";
import { packs, sourcePassage, type CasePack } from "./packs";

const actions = [
  "start", "next", "story-choice", "story-spot", "deduction", "ask", "question", "explore",
  "move", "inspect", "decide", "knowledge", "reason", "slot", "review-clue", "check", "hypothesis", "accuse",
  "vigil", "act",
] as const;
export const featuredAction = z.object({
  type: z.enum(actions),
  id: z.string().max(300).optional(),
  index: z.number().int().min(0).max(100).optional(),
  stance: z.enum(["support", "oppose", "insufficient"]).optional(),
});
export type FeaturedAction = z.infer<typeof featuredAction>;
type Step = "cover" | "story" | "interview" | "explore" | "reason" | "vigil" | "ending";
type SlotVerdict = { key: string; label: string; ok: boolean; reason: string | null };
type ChainVerdict = { ok: boolean; slots: SlotVerdict[] };
type Report = {
  endingTitle: string; restorePercent: number; coreCluesFound: number; coreCluesTotal: number;
  truth: { text: string; line?: string | number; hit: boolean }[];
  keyEvidence: { id: string; got: boolean }[];
  chainSlots: SlotVerdict[] | null;
  accusation: { picked: string | null; correct: string; right: boolean } | null;
};
type State = {
  phase: string; location: string; facts: string[]; clues: string[];
  chain: (string | null)[]; chainVerdict: ChainVerdict | null; chainSubmitted: boolean;
  vigilBeat: number; endingId: string | null;
};
const MAX_ACTIONS = 400;
export const featuredRequest = z.object({
  history: z.array(featuredAction).max(MAX_ACTIONS),
  action: featuredAction.optional(),
});

export function openFeaturedCase(slug: string, history: FeaturedAction[] = [], current?: FeaturedAction) {
  const item = featuredCases.find((entry) => entry.slug === slug);
  if (!item) return null;
  const caseSlug = item.slug;
  const data = packs[caseSlug];
  const engine = createEngine(data);
  const state: State = engine.createInitialState();
  const session = { step: "cover" as Step, page: 0, deduction: 0, message: "", accepted: true };
  const visited = new Set<string>();
  const replies = new Map<string, string>();
  const at = (...steps: Step[]) => steps.includes(session.step);
  const evidenceName = (id: string) =>
    data.clues[id]?.title ?? data.factLabels?.[id] ??
    Object.values(data.topics).find((topic) => topic.fact === id)?.label ??
    data.knowledgeCards?.find((card) => card.appliesTo.grantFact === id)?.appliesTo.factLabel ??
    data.deductions?.find((deduction) => deduction.fact === id)?.factLabel ?? "Recorded fact";
  const sceneImage = (id: string) => data.assets?.scenes?.[id] ??
    `/art/featured/${id === "vigil" && item.slug === "lamplighter" ? "tower" : id}.webp`;
  const archiveScene = (key: string, scene: CasePack["locations"][string]) =>
    ({ id: key, title: scene.name, text: scene.desc, image: sceneImage(key) });

  function advance() {
    // 原版读到本页末尾才授予剧情事实，跳过交互不会解锁它们。
    for (const fact of data.storyPages[session.page]?.grants ?? []) engine.grantFact(state, fact);
    session.page++;
    session.deduction = 0;
    if (session.page === data.storyPages.length) session.step = "interview";
  }

  function reply(id: string) {
    if (!Object.hasOwn(data.topics, id)) return false;
    const topic = data.topics[id];
    const result = engine.askTopic(state, id) as { text?: string; truthText?: string };
    session.message = result.truthText ?? result.text ?? [topic.answer?.reply, topic.answer?.beat].filter(Boolean).join("\n\n");
    if (session.message) replies.set(topic.fact, session.message);
    return true;
  }

  function apply(action: FeaturedAction) {
    const { id = "", index = -1 } = action;
    const page = data.storyPages[session.page];
    const scene = data.locations[state.location];
    switch (action.type) {
      case "start":
        if (!at("cover")) break;
        engine.discoverKG(state, "intro");
        session.step = data.storyPages.length ? "story" : "interview";
        return true;
      case "next":
        if (!at("story") || page.type !== "text") break;
        advance();
        return true;
      case "story-choice":
      case "story-spot": {
        if (!at("story") || (action.type === "story-choice" ? page.type !== "choice" : page.type !== "hotspot")) break;
        const option = action.type === "story-choice" ? page.options?.[index] : page.hotspots?.[index];
        if (!option) break;
        if (option.ok) {
          advance();
          session.message = page.conclusion ?? "";
        } else {
          session.message = option.bad ?? "Look again and try another answer.";
        }
        return true;
      }
      case "deduction": {
        if (!at("story") || page.type !== "dedscene" || !data.deductionScene?.hotspots.some((spot) => spot.id === id)) break;
        const deduction = data.deductions?.[session.deduction];
        if (!deduction) break;
        if (id !== deduction.answerId) {
          session.message = "That detail does not support the deduction. Look again.";
          return true;
        }
        engine.grantFact(state, deduction.fact);
        session.message = [deduction.conclusion, sourcePassage(caseSlug, deduction.line, deduction.quote)].filter(Boolean).join("\n\n");
        session.deduction++;
        if (session.deduction === data.deductions?.length) advance();
        return true;
      }
      case "ask":
        return at("interview", "explore") && reply(id);
      case "question": {
        if (!at("interview", "explore") || !id.trim()) break;
        const ranked = Object.entries(data.topics).map(([key, topic]) => ({
          key, score: Math.max(similarity(id, topic.label), overlap(id, topic.label) * 0.65, similarity(id, topic.answer?.reply ?? "")),
        })).sort((a, b) => b.score - a.score);
        if (ranked[0]?.score >= 0.24) return reply(ranked[0].key);
        session.message = "Try asking about one of the testimony topics below.";
        return true;
      }
      case "explore":
        if (!at("interview", "reason")) break;
        if (at("interview")) {
          engine.enterExplore(state);
          visited.add(state.location);
        }
        state.phase = "explore";
        session.step = "explore";
        return true;
      case "move":
        if (!at("explore") || !scene?.exits.includes(id)) break;
        engine.moveTo(state, id);
        engine.discoverKG(state, "explore_" + id);
        visited.add(id);
        session.message = data.locations[id].arriveText ?? "";
        return true;
      case "inspect":
        if (!at("explore") || !scene?.hotspots.includes(id)) break;
        engine.examine(state, id);
        session.message = data.clues[id]?.inspect ?? data.clues[id]?.note ?? "";
        return true;
      case "decide": {
        if (!at("explore")) break;
        const decision = engine.pendingDecision(state) as NonNullable<CasePack["decisionPoints"]>[number] | null;
        if (!decision?.options.some((option) => option.id === id)) break;
        session.message = engine.decide(state, decision.id, id).line ?? "";
        return true;
      }
      case "knowledge": {
        if (!at("explore")) break;
        const card = data.knowledgeCards?.find((entry) => entry.id === id && entry.point.location === state.location &&
          (!entry.point.requireClue || state.clues.includes(entry.point.requireClue)));
        if (!card) break;
        engine.applyKnowledge(state, id);
        session.message = card.card.text;
        return true;
      }
      case "reason":
        if (!at("explore") || !state.clues.length) break;
        state.phase = "deduce";
        session.step = "reason";
        return true;
      case "slot":
        if (!at("reason") || !engine.setSlot(state, index, id || null).ok) break;
        state.chainVerdict = null;
        state.chainSubmitted = false;
        return true;
      case "review-clue": {
        if (!at("reason") || !engine.has(state, id)) break;
        const slot = data.chainSlots[index];
        const interrogation = slot && data.interrogation?.[slot.key];
        if (!interrogation) break;
        const verdict = engine.evaluateSlot(index, id);
        session.message = verdict.ok ? interrogation.confirm : verdict.reason ?? "That evidence does not fit.";
        if (verdict.ok) {
          engine.setSlot(state, index, id);
          state.chainVerdict = null;
          state.chainSubmitted = false;
        }
        return true;
      }
      case "check":
        if (!at("reason")) break;
        session.message = engine.submitChain(state).ok ? "The evidence fits." : "Some pieces need a second look.";
        return true;
      case "hypothesis": {
        if (!at("reason") || !action.stance) break;
        const hypothesis = data.hypotheses?.[index];
        if (!hypothesis?.evidence.includes(id) || !engine.has(state, id)) break;
        session.message = hypothesis.feedback[id]?.[action.stance] ?? "Review the evidence and try again.";
        return true;
      }
      case "accuse":
        if (!at("reason") || !data.accusation?.options.some((option) => option.id === id) || !engine.accusationPending(state)) break;
        session.message = engine.accuse(state, id).line ?? "";
        return true;
      case "vigil":
        if (!at("reason") || !state.chainSubmitted || engine.accusationPending(state)) break;
        engine.enterVigil(state);
        session.step = "vigil";
        return true;
      case "act": {
        if (!at("vigil")) break;
        const choice = engine.vigilChoices(state) as { choices?: string[]; next?: string[] };
        if (!(choice.choices ?? choice.next ?? []).includes(id)) break;
        const result = engine.vigilAct(state, id);
        if ("reason" in result) {
          session.message = result.reason ?? "";
          return true;
        }
        if (state.endingId) session.step = "ending";
        return true;
      }
    }
    return false;
  }

  // 浏览器只保存操作历史，服务端重放并用实际状态判断能看到的线索和结局。
  for (const action of history) {
    session.message = "";
    if (!apply(action)) {
      session.message = "This saved action is no longer available. Start a new playthrough.";
      session.accepted = false;
      break;
    }
  }
  if (current && session.accepted) {
    if (history.length >= MAX_ACTIONS) {
      session.message = "This playthrough reached the save limit. Start a new playthrough to continue.";
      session.accepted = false;
    } else {
      session.message = "";
      session.accepted = apply(current);
      if (!session.accepted) session.message = "That action is not available now.";
    }
  }

  const page = at("story") ? data.storyPages[session.page] : undefined;
  const chapter = page && (page.chapter ?? data.storyPages.slice(0, session.page).findLast((entry) => entry.chapter)?.chapter);
  const deduction = page?.type === "dedscene" ? data.deductions?.[session.deduction] : undefined;
  const options = page?.type === "hotspot" ? page.hotspots : page?.type === "dedscene" ? data.deductionScene?.hotspots : page?.options;
  const site = at("explore") ? data.locations[state.location] : undefined;
  const pending = at("explore") ? engine.pendingDecision(state) as NonNullable<CasePack["decisionPoints"]>[number] | null : null;
  const chainVerdict = state.chainVerdict;
  const beat = at("vigil") ? data.vigil.beats.find((item) => item.beat === state.vigilBeat) : undefined;
  const vigil = engine.vigilChoices(state) as { choices?: string[]; next?: string[]; gateChoice?: string; strikeEnabled?: boolean };
  const ending = at("ending") ? data.endings[state.endingId ?? ""] : undefined;
  const report = ending ? engine.buildReport(state) as Report : null;
  const graph = engine.getDiscoveredKG(state) as NonNullable<CasePack["kg"]>;
  return {
    step: session.step, message: session.message, accepted: session.accepted,
    meta: data.meta, intro: data.intro,
    story: page ? {
      progress: `${session.page + 1} / ${data.storyPages.length}`,
      type: page.type, chapter,
      lines: page.lines?.map((line) => ({ text: line.t, speaker: line.sp, portrait: line.pid ? data.assets?.characters?.[line.pid] : undefined })),
      prompt: deduction?.prompt ?? page.prompt,
      image: (deduction ? data.deductionScene?.image : page.scene ?? page.bg) ?? item.cover,
      options: options?.map((option, index) => ({
        id: "id" in option ? option.id : undefined, index, label: option.t ?? ("label" in option ? option.label : undefined) ?? "",
        position: "x" in option ? { x: option.x, y: option.y, w: option.w, h: option.h } : undefined,
      })),
    } : null,
    interview: at("interview", "explore") ? {
      ...data.phaseMeta.baker,
      depart: engine.bakerDone(state) ? data.phaseMeta.baker.departDone : data.phaseMeta.baker.departIncomplete,
      topics: Object.entries(data.topics).map(([id, topic]) => ({ id, label: topic.label, heard: state.facts.includes(topic.fact) })),
    } : null,
    scene: site ? {
      ...archiveScene(state.location, site),
      exits: site.exits.map((id) => ({ id, label: data.locations[id].name })),
      spots: site.hotspots.map((id) => ({ id, label: data.clues[id].title, position: site.hotspotsMeta?.[id], found: state.clues.includes(id) })),
      decision: pending ? { prompt: pending.prompt, options: pending.options.map(({ id, label }) => ({ id, label })) } : undefined,
      cards: data.knowledgeCards?.filter((card) => card.point.location === state.location && (!card.point.requireClue || state.clues.includes(card.point.requireClue)))
        .map((card) => ({ id: card.id, label: card.card.title, prompt: card.point.prompt, read: state.facts.includes(card.appliesTo.grantFact) })),
      reason: data.phaseMeta.explore.deduceButton ?? "Review the evidence",
      canReason: state.clues.length > 0,
      collectFirst: data.phaseMeta.explore.collectFirst ?? "Find a clue to start connecting the evidence.",
    } : null,
    evidence: [...new Set<string>([...state.clues, ...state.facts])].map((id) => {
      const clue = data.clues[id];
      const topic = Object.values(data.topics).find((entry) => entry.fact === id);
      const line = clue?.line ?? topic?.line;
      const prop = data.clueMedia?.props?.[id];
      return {
        id, label: evidenceName(id), note: clue?.note ?? replies.get(id), line,
        passage: sourcePassage(item.slug, line, clue?.quote),
        image: prop ? `/art/featured/props/${prop}.webp` : undefined,
      };
    }),
    reasoning: at("reason") ? {
      ...data.phaseMeta.deduce,
      slots: data.chainSlots.map(({ key, label }, index) => ({
        key, label, current: state.chain[index], verdict: chainVerdict?.slots[index],
        interrogation: data.interrogation?.[key] && {
          scene: data.interrogation[key].scene, prompt: data.interrogation[key].prompt, hint: data.interrogation[key].hint,
        },
      })),
      submitted: state.chainSubmitted,
      accusation: engine.accusationPending(state) ? data.accusation?.options.map(({ id, label }) => ({ id, label })) : undefined,
      hypotheses: data.hypotheses?.map(({ id, statement, hint, evidence }, index) => ({
        id, statement, hint, index, evidence: evidence.filter((id) => engine.has(state, id)).map((id) => ({ id, label: evidenceName(id) })),
      })),
    } : null,
    vigil: beat ? {
      title: data.phaseMeta.vigil.title, beat: beat.beat, total: data.vigil.beats.length,
      text: beat.narr, image: sceneImage("vigil"), hint: beat.lockHint,
      reference: beat.ref ? data.sceneRefs?.[beat.ref] : undefined,
      options: (vigil.choices ?? vigil.next ?? []).map((id) => ({
        id, label: beat.choiceMeta?.[id]?.label ?? "Continue", locked: id === vigil.gateChoice && !vigil.strikeEnabled,
      })),
    } : null,
    ending: ending && report ? {
      ...ending, image: sceneImage("vigil"), title: report.endingTitle, type: ending.type,
      truthTitle: data.phaseMeta.ending.truthHeader ?? "Case review", restart: data.phaseMeta.ending.restart,
      archetype: engine.computeArchetype(state, undefined).top,
      report: {
        ...report,
        truth: report.truth.map((truth) => ({ ...truth, passage: sourcePassage(item.slug, truth.line) })),
        keyEvidence: report.keyEvidence.map((evidence) => ({ ...evidence, label: evidenceName(evidence.id) })),
        accusation: report.accusation ? { ...report.accusation, name: data.characters.find(({ id }) => id === report.accusation?.correct)?.name } : null,
      },
      finale: ending.type === "TRUE" ? data.finale : undefined,
    } : null,
    archive: {
      characters: data.characters.map(({ id, name, role, portrait }) => ({ id, name, role, portrait, image: data.assets?.characters?.[id] })),
      scenes: Object.entries(data.locations).map(([id, scene]) => ({
        ...archiveScene(id, scene), text: visited.has(id) || ending ? scene.desc : undefined,
      })),
      relations: data.relations?.filter((relation) => !relation.secret || ending)
        .map(({ id, from, to, type, basis }) => ({ id, from, to, type, basis })),
      graph,
    },
  };
}

export type FeaturedView = NonNullable<ReturnType<typeof openFeaturedCase>>;
