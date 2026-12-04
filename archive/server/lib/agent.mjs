import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";

function loadEnv(root) {
  const env = { ...process.env };
  const file = resolve(root, ".env");
  if (!existsSync(file)) return env;
  for (const raw of readFileSync(file, "utf8").split(/\r?\n/)) {
    const line = raw.trim();
    if (!line || line.startsWith("#")) continue;
    const i = line.indexOf("=");
    if (i < 0) continue;
    const key = line.slice(0, i).trim();
    const value = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
    if (env[key] === undefined || env[key] === "") env[key] = value;
  }
  return env;
}

function apiBase(env) {
  let value = String(env.LLM_API_BASE_URL || "").replace(/\/$/, "");
  if (value && !/\/v\d+(?:beta)?$/.test(value)) value += "/v1";
  return value;
}

function parseJson(text) {
  const fenced = /```(?:json)?\s*([\s\S]*?)```/i.exec(text);
  const raw = (fenced ? fenced[1] : text).trim();
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  return JSON.parse(start >= 0 && end > start ? raw.slice(start, end + 1) : raw);
}

async function callModel(env, messages) {
  return callModelMode(env, messages, true);
}

// 推理模型只接受 reasoning_effort，不接受自定义 temperature。
export function samplingOptions(env, temperature) {
  const effort = String(env.LLM_REASONING_EFFORT || env.LLM_API_REASONING_EFFORT || "").trim().toLowerCase();
  return ["minimal", "low", "medium", "high"].includes(effort) ? { reasoning_effort: effort } : { temperature };
}

async function callModelMode(env, messages, jsonMode) {
  const controller = new AbortController();
  // 推理模型思考时间较长，默认 90s 内不放弃，避免正常应答被误判降级
  const configured = Number(env.LLM_AGENT_TIMEOUT_MS);
  const timer = setTimeout(() => controller.abort(), configured > 0 ? Math.min(configured, 300000) : 90000);
  try {
    const response = await fetch(apiBase(env) + "/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: "Bearer " + env.LLM_API_KEY },
      body: JSON.stringify({
        model: env.LLM_API_MODEL || "gpt-4o-mini",
        messages,
        ...samplingOptions(env, 0.75),
        ...(jsonMode && env.LLM_JSON_MODE !== "0" ? { response_format: { type: "json_object" } } : {}),
      }),
      signal: controller.signal,
    });
    const text = await response.text();
    if (!response.ok) {
      if (jsonMode && [400, 404, 422].includes(response.status)) {
        return callModelMode(env, messages, false);
      }
      throw new Error(`LLM HTTP ${response.status}`);
    }
    const payload = JSON.parse(text);
    const content = payload?.choices?.[0]?.message?.content;
    if (!content) throw new Error("empty response");
    return parseJson(content);
  } finally {
    clearTimeout(timer);
  }
}

/* ---- 案件数据取用器 ---- */

// 事实 id → 可读标签。兼容三套键：factLabels 直查 / f_ 前缀剥离 / 下划线转空格兜底。
function factLabel(data, id) {
  if (typeof id !== "string") return String(id);
  const labels = data.factLabels || {};
  if (labels[id]) return labels[id];
  const facts = Array.isArray(data.facts) ? data.facts : [];
  const fact = facts.find((item) => item.id === id);
  if (fact && (fact.label || fact.title)) return fact.label || fact.title;
  const stripped = id.startsWith("f_") ? id.slice(2) : id;
  return labels[stripped] || stripped.replace(/_/g, " ");
}

function labelsOf(data, ids, cap = 12) {
  return (Array.isArray(ids) ? ids : []).slice(0, cap).map((id) => factLabel(data, id));
}

// 从人物圣经编译人格简报：说话方式 / 性格 / 动机 / 当前弧线。案件里没有 bible 时优雅退化。
function personaBrief(character, phase) {
  const b = character?.bible || {};
  const p = b.personality || {};
  const sp = b.speech || {};
  const mo = b.motivation || {};
  const lines = [];
  if (b.identity) lines.push(` Identity:${b.identity}`);
  if (Array.isArray(p.traits) && p.traits.length) lines.push(` Character:${p.traits.join("、")}`);
  if (Array.isArray(p.values) && p.values.length) lines.push(` Value in mind:${p.values.join("、")}`);
  if (p.contradictions) lines.push(` There's an inherent contradiction:${p.contradictions}`);
  if (sp.style) lines.push(` Talk by:${sp.style}`);
  if (Array.isArray(sp.favoritePatterns) && sp.favoritePatterns.length) lines.push(` Oral habits (commonly used):${sp.favoritePatterns.join("；")}`);
  if (Array.isArray(sp.avoidPatterns) && sp.avoidPatterns.length) lines.push(` Never say that:${sp.avoidPatterns.join("；")}`);
  if (mo.surfaceGoal) lines.push(` Surface target:${mo.surfaceGoal}`);
  if (mo.deepGoal) lines.push(` Deep target:${mo.deepGoal}`);
  if (mo.fear) lines.push(`The feariest thing:${mo.fear} When touched on the end line, you lose your temper or defend yourself.`);
  if (b.arc) lines.push(` Person arc:${b.arc}(Currently in${phase === "explore" ? "We're in the middle of a day. We're on the highest alert." : phase === "vigil" ? "In the middle of the night, the mood was the most unstable." : " At the beginning of the incident, there was a shock."}）`);
  return lines;
}

// 旧字段兜底（某些世界包仍用 temperament/personality 平铺字段）
function legacyPersona(character) {
  const s = character?.temperament || character?.personality || character?.voicePrompt || "";
  return s ? [` Character and speech style:${s}`] : [];
}

function fallbackReply(character, input, known) {
  const name = character?.name || "The other side.";
  const sp = character?.bible?.speech || {};
  const avoid = Array.isArray(sp.avoidPatterns) ? sp.avoidPatterns[0] : "";
  if (/^(你好|您好|嗨|hello|hi)[！!。．…\s]*$/i.test(input)) {
    const soft = (sp.style || "").includes("Quiet.");
    return soft ? `${name} Keep your voice down: "Please keep your voice down... it's not easy to talk here."` : `${name} Look at you, "Just say it if you need to."`;
  }
  const knownLine = known[0] ? ` About${known[0]}I've told you everything I know.` : "That's all I can say right now.";
  return `${name}Quiet for a moment:${knownLine} Other...${avoid ? `I can't.${avoid}` : "I'm not sure yet."}。”`;
}

export async function act(root, body = {}) {
  const env = loadEnv(root);
  const input = String(body.input || "").trim().slice(0, 300);
  const showId = String(body.evidence || "").replace(/[^A-Za-z0-9_-]/g, "").slice(0, 40);
  if (!input && !showId) return { ok: false, reason: "EMPTY_INPUT" };
  const data = body.caseData || {};
  const character = (data.characters || []).find((c) => c.id === body.personaId || c.name === body.personaId);
  const ctx = body.context || {};

  // 玩家出示证据：找到线索卡（标题/描述随对话上下文交给模型）
  let shown = null;
  if (showId) {
    const clue = (data.clues || {})[showId];
    if (clue) shown = { title: clue.title, note: clue.note || clue.inspect || "" };
  }

  const known = labelsOf(data, (ctx.knownFacts || character?.knowledge?.knownFacts || []));
  const suspected = labelsOf(data, character?.knowledge?.suspectedFacts || [], 6);
  const unknown = labelsOf(data, character?.knowledge?.unknownFacts || [], 10);
  const discovered = labelsOf(data, ctx.discoveredFacts || [], 10); // 玩家已查明的进展
  const rel = ctx.relationship || {};
  const trust = Number(rel.trust || 0);
  const suspicion = Number(rel.suspicion || 0);
  const stance = suspicion >= 2 ? " High alert. Answer the stinger." : suspicion >= 1 ? " Make sure you're clear. Three points to answer." : trust >= 2 ? "I trust you. I'd like to say a few more words." : trust >= 1 ? " There's some trust. Words are soft." : "You're welcome, but you're distant.";

  const fallback = fallbackReply(character, input || (shown ? `(Purpose)${shown.title}）` : ""), known);
  if (!env.LLM_API_KEY || !apiBase(env)) return { ok: true, dialogue: fallback, emotion: "", proposal: null, degraded: true };

  const persona = [...personaBrief(character, ctx.phase), ...legacyPersona(character)];
  const system = [
    `You're an interactive skeptical game."${character?.name || body.personaId || " Role"}"The player." JSON: "Dialogue"... "Emotion": "...."`,
    `[Case]${data.meta?.title || "unknown"}》（${data.meta?.source || "unknown"}）。`,
    persona.length ? `- Who are you? ${persona.join("\n- ")}` : `[Who are you] Role:${character?.role || "unknown"}; to keep the discourse consistent with identity.`,
    known.length ? `♪ Something you know ♪${JSON.stringify(known)}。` : "",
    suspected.length ? `♪ About what you suspect ♪${JSON.stringify(suspected)}— Only hints, knocks, no confirmation.` : "",
    unknown.length ? `♪ Something you can't say ♪${JSON.stringify(unknown)}— even if forced to ask, it is detached in a manner consistent with human design (discussion, silence, cross-examination, recusal).` : "",
    discovered.length ? `[Defined progress by player]${JSON.stringify(discovered)}— Respond to the news according to your people (more disturbed by the alarm, the informants test the depth of the investigation, and the bystanders may let go).` : "",
    ` Trust. ${trust}V. CONCERNS ${suspicion}• Current posture:${stance}。`,
    `[Phone Continues]${ctx.location || "unknown"};stage:${ctx.phase || "unknown"}; most recent key options:${JSON.stringify((ctx.recent || []).slice(-2))}。`,
    ctx.flags && ctx.flags.length ? ` State of the World flag${JSON.stringify(ctx.flags)}。` : "",
    " Iron:",
    " Never invent information other than the facts of the case; never reveal what you “never say”; never speak for others; never make decisions for players.",
    "2. To speak strictly in the manner in which [who are you] is spoken; to respond to oral and subtext, as far as possible, no more than 80 Chinese characters.",
    " When asked about something that is not known, it is natural to avoid it, not to deny it or to deny it.",
    "4. Emotion sums up the emotions of this sentence in one or two words (e.g., shock/cool/silent/sorrow), which is consistent with the lines.",
  ].filter(Boolean).join("\n");

  // 多轮历史：who=you → user（玩家），who=me → assistant（本角色）
  const history = (Array.isArray(ctx.history) ? ctx.history : []).slice(-6).map((t) => ({
    role: t.who === "me" ? "assistant" : "user",
    content: String(t.text || "").slice(0, 200),
  })).filter((m) => m.content);

  let userTurn;
  if (shown) {
    userTurn = `(The player showed you a piece of evidence:${shown.title}」——${shown.note}In your capacity, your knowledge and your current posture, you will react immediately: you should have known about this, you should have given a real response; you should have known about it, you should have shown confusion or vigilance.`;
  } else {
    userTurn = input;
  }

  try {
    const result = await callModel(env, [
      { role: "system", content: system },
      ...history,
      { role: "user", content: userTurn },
    ]);
    const dialogue = typeof result.dialogue === "string" ? result.dialogue.trim().slice(0, 300) : "";
    if (!dialogue) throw new Error("empty dialogue");
    return { ok: true, dialogue, emotion: String(result.emotion || "").slice(0, 30), proposal: null, degraded: false };
  } catch {
    return { ok: true, dialogue: fallback, emotion: "", proposal: null, degraded: true };
  }
}
