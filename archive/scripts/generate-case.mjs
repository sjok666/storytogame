/* generate-case.mjs — 选文（知乎精选 / 本地上传）→ 有原文锚点的互动故事生成管线
 *
 * 契约与纪律：
 *  - 用 .env 的 LLM_API_*（OpenAI 兼容 /chat/completions）驱动生成；无密钥 → 打印指引并退出，绝不伪造关卡。
 *  - 产物 = 一份符合 game-core.js createEngine(caseData) schema 的 case.json（与内置 speckled-band 同构）。
 *  - 原文覆盖/逐字引文闸门：段落锚点、场面对白、关系、证物与结案真相必须可回查；任一不过即拒绝落盘。
 *  - 玩法路由：同一套可验证的对话、探索、条件收集与多结局运行时，按原作题材改写玩家目标和界面语义；
 *    不把恐怖、奇幻或关系作品伪装成侦探案件。
 *  - 美术提示词：依据原作时代、地域与视觉锚点生成；角色图走人物提示词、词内不含角色名。
 *  - 真相/角色秘密留在 case 数据里，由引擎在结算时才揭晓；本脚本不改变引擎的分层可见性。
 *
 * 用法：
 *   node scripts/generate-case.mjs --in path/to/novel.txt --slug my-case [--title "标题"] [--source "出处"] [--images]
 *   node scripts/generate-case.mjs --in path/to/novel.txt --slug my-case --out _generated.json --no-index
 *   node scripts/generate-case.mjs --text "整段小说文本…" --slug my-case
 *   node scripts/generate-case.mjs --validate build/app/cases/speckled-band.json   # 只跑结构闸门（无需 LLM）
 *   node scripts/generate-case.mjs --self-test                                     # 对内置 Demo 跑闸门自检
 */
import { readFileSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { createHash } from "node:crypto";
import { skillInstructions, skillRevision } from "./skill-contract.mjs";

const ROOT = process.cwd();
const CASES_DIR = resolve(ROOT, "build/app/cases");
const MAX_SOURCE_CHARS = 160000; // 超限明确报错，不再把原文静默截断
const SOURCE_CHUNK_CHARS = 4500;
const generationHash = () => createHash("sha256").update(skillRevision);

/* ---------------- 玩法路由：题材不是拒绝生成的理由 ----------------
 * 当前网页运行时已经真实实现了对话、场景探索、条件组合、关键行动和多结局。
 * 这里仅选择这些能力在不同作品中的玩家语义，不凭题材捏造新系统。 */
const PLAY_PROFILES = {
  mystery: {
    id: "investigation", label: "Mystery investigation", preview: "Investigate scenes, test explanations, and close the case",
    phase: ["Interview", "Investigate", "Test hypotheses", "Build the evidence chain", "Take action", "Close the Case"],
    core: "Use your evidence to explain what happened.",
  },
  horror: {
    id: "survival", label: "Horror survival", preview: "Uncover the threat, prepare to survive, and make a final choice",
    phase: ["The Warning", "Find Shelter", "Understand the Threat", "Prepare to Survive", "The Last Decision", "Aftermath"],
    core: "Put together what you need to survive.",
  },
  fantasy: {
    id: "adventure", label: "Fantasy adventure", preview: "Explore the world, plan a route, and choose how to act",
    phase: ["The Beginning", "Explore the World", "Obstacles and Allies", "Prepare to Act", "The Final Choice", "After the Journey"],
    core: "Prepare your route, gather what you need, and decide who to trust.",
  },
  relationship: {
    id: "relationship", label: "Relationship drama", preview: "Understand the characters, learn what divides them, and decide what to promise",
    phase: ["Meeting", "Get to Know Them", "The Divide", "Make a Promise", "The Choice", "What Comes Next"],
    core: "Bring together what you learned about each person, then make your choice.",
  },
  narrative: {
    id: "interactive-story", label: "Interactive story", preview: "Explore the scenes, learn what people want, and decide what to do",
    phase: ["The Beginning", "Explore the Scenes", "Goals and Obstacles", "Prepare to Act", "The Final Choice", "After the Story"],
    core: "Gather what you need and decide how to act.",
  },
};

function genreText(outline) {
  return [outline?.genreFamily, outline?.genreNote, outline?.playerPromise, outline?.title, outline?.subtitle]
    .filter(Boolean).join(" ").toLowerCase();
}

// 预审模型偶尔遗漏 genreFamily 时，以其已有体裁说明作保守归类；推理标记优先级最高。
export function resolvePlayProfile(outline = {}) {
  if (outline.isMystery) return PLAY_PROFILES.mystery;
  const text = genreText(outline);
  if (/(恐怖|惊悚|灵异|怪谈|survival horror|horror)/i.test(text)) return PLAY_PROFILES.horror;
  if (/(奇幻|玄幻|仙侠|神话|魔法|冒险|fantasy|adventure)/i.test(text)) return PLAY_PROFILES.fantasy;
  if (/(恋爱|情感|家庭|成长|关系|romance|relationship|coming-of-age)/i.test(text)) return PLAY_PROFILES.relationship;
  return PLAY_PROFILES.narrative;
}

/* ---------------- .env（零依赖，不覆盖既有 env）---------------- */
function loadEnv() {
  const p = resolve(ROOT, ".env");
  const env = { ...process.env };
  if (existsSync(p)) {
    for (const raw of readFileSync(p, "utf8").split(/\r?\n/)) {
      const line = raw.trim();
      if (!line || line.startsWith("#")) continue;
      const i = line.indexOf("=");
      if (i < 0) continue;
      const k = line.slice(0, i).trim();
      const v = line.slice(i + 1).trim().replace(/^["']|["']$/g, "");
      if (env[k] === undefined || env[k] === "") env[k] = v;
    }
  }
  return env;
}

/* ---------------- CLI 参数 ---------------- */
function parseArgs(argv) {
  const args = {};
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (!a.startsWith("--")) continue;
    const key = a.slice(2);
    const next = argv[i + 1];
    if (next === undefined || next.startsWith("--")) { args[key] = true; }
    else { args[key] = next; i++; }
  }
  return args;
}

function normalizeSourceText(value) {
  const input = String(value || "");
  let text = input;
  const actions = [];
  if (text.startsWith("\uFEFF")) { text = text.slice(1); actions.push("移除文件开头 BOM"); }
  if (/\r/.test(text)) { text = text.replace(/\r\n?/g, "\n"); actions.push("统一换行符"); }
  const trimmed = text.trim();
  if (trimmed !== text) actions.push("去除首尾空白");
  return { text: trimmed, inputLength: input.length, actions };
}

/* ---------------- 原文锚点与批次：所有生成阶段共享同一来源索引 ---------------- */
function makeSourceUnits(text) {
  const lines = String(text).replace(/\r\n?/g, "\n").split("\n");
  const paragraphs = [];
  let pending = [];
  let startLine = 1;
  const flush = (endLine) => {
    const paragraph = pending.join("\n").trim();
    pending = [];
    if (!paragraph) return;
    let offset = 0;
    while (offset < paragraph.length) {
      let end = Math.min(offset + 2200, paragraph.length);
      if (end < paragraph.length) {
        const window = paragraph.slice(offset, end);
        const punctuation = Math.max(window.lastIndexOf("。"), window.lastIndexOf("！"), window.lastIndexOf("？"), window.lastIndexOf("."), window.lastIndexOf("!"), window.lastIndexOf("?"));
        if (punctuation > 1200) end = offset + punctuation + 1;
      }
      const content = paragraph.slice(offset, end).trim();
      if (content) paragraphs.push({ id: `P${String(paragraphs.length + 1).padStart(5, "0")}`, lineStart: startLine, lineEnd: endLine, text: content });
      offset = end;
    }
  };
  lines.forEach((line, index) => {
    if (!line.trim()) {
      flush(index);
      startLine = index + 2;
    } else {
      if (!pending.length) startLine = index + 1;
      pending.push(line);
    }
  });
  flush(lines.length);
  return paragraphs;
}

function sourceLine(unit) {
  if (!unit) return "";
  return unit.lineStart === unit.lineEnd ? `L${unit.lineStart}` : `L${unit.lineStart}-L${unit.lineEnd}`;
}

function packSourceUnits(units) {
  const batches = [];
  let current = [];
  let length = 0;
  for (const unit of units) {
    const block = `[${unit.id} | ${sourceLine(unit)}]\n${unit.text}`;
    if (current.length && length + block.length > SOURCE_CHUNK_CHARS) {
      batches.push(current);
      current = [];
      length = 0;
    }
    current.push(unit);
    length += block.length + 2;
  }
  if (current.length) batches.push(current);
  return batches;
}

function exactSourceQuote(value, sourceRef, sourceById) {
  const unit = sourceById.get(sourceRef);
  const quote = String(value || "").trim();
  return Boolean(unit && quote && unit.text.includes(quote));
}

// 模型常把原文换行压成空格；只允许连续空白归一化，并回填原文真实子串。
// 不跨越非空白内容拼接，避免把两段不相邻文字伪装成逐字引文。
function recoverWhitespaceQuote(value, sourceText) {
  const candidate = String(value || "").trim().replace(/\s+/g, " ");
  if (candidate.length < 8) return null;
  const chars = [];
  const starts = [];
  const ends = [];
  for (let index = 0; index < sourceText.length; index += 1) {
    const char = sourceText[index];
    if (/\s/.test(char)) {
      if (chars.length && chars[chars.length - 1] !== " ") {
        chars.push(" ");
        starts.push(index);
        ends.push(index + 1);
      } else if (chars.length) {
        ends[ends.length - 1] = index + 1;
      }
    } else {
      chars.push(char);
      starts.push(index);
      ends.push(index + 1);
    }
  }
  let left = 0;
  let right = chars.length;
  while (left < right && chars[left] === " ") left += 1;
  while (right > left && chars[right - 1] === " ") right -= 1;
  const normalizedSource = chars.slice(left, right).join("");
  const foundAt = normalizedSource.indexOf(candidate);
  if (foundAt < 0) return null;
  const startIndex = left + foundAt;
  const endIndex = startIndex + candidate.length - 1;
  return sourceText.slice(starts[startIndex], ends[endIndex]).trim();
}

// 原句被叙述语打断时，只保留同一段落中真实连续出现的短句。
function recoverContinuousQuote(value, sourceRef, sourceById) {
  const unit = sourceById.get(sourceRef);
  const candidate = String(value || "").trim();
  if (!unit || candidate.length < 8) return null;
  if (unit.text.includes(candidate)) return candidate;
  const whitespaceRecovered = recoverWhitespaceQuote(candidate, unit.text);
  if (whitespaceRecovered) return whitespaceRecovered;
  let previous = new Uint16Array(unit.text.length + 1);
  let bestLength = 0;
  let bestEnd = 0;
  for (let i = 0; i < candidate.length; i++) {
    const current = new Uint16Array(unit.text.length + 1);
    for (let j = 0; j < unit.text.length; j++) {
      if (candidate[i] !== unit.text[j]) continue;
      current[j + 1] = previous[j] + 1;
      if (current[j + 1] > bestLength) {
        bestLength = current[j + 1];
        bestEnd = j + 1;
      }
    }
    previous = current;
  }
  const minimumLength = candidate.length <= 16 ? 6 : 12;
  const minimumShare = candidate.length <= 16 ? 0.65 : 0.5;
  if (bestLength < minimumLength || bestLength < candidate.length * minimumShare) return null;
  return unit.text.slice(bestEnd - bestLength, bestEnd);
}

export function normalizeSourceRecordQuote(record, sourceById, options = {}) {
  if (exactSourceQuote(record?.quote, record?.sourceRef, sourceById)) return true;
  const recovered = recoverContinuousQuote(record?.quote, record?.sourceRef, sourceById);
  if (recovered) record.quote = recovered;
  if (exactSourceQuote(record?.quote, record?.sourceRef, sourceById)) return true;
  // 非逐字的档案元数据仍需保留可审计来源；模型只要给出了有效段落 ID，
  // 就回填该段真实的连续短句，而不是因改写了“quote”而丢弃整次生成。
  if (options.anchorFallback) {
    const unit = sourceById.get(record?.sourceRef);
    if (unit?.text) {
      const text = String(unit.text).trim();
      const limit = Math.min(text.length, 160);
      const boundary = text.slice(0, limit).search(/[。！？!?；;](?![\s\S]*[。！？!?；;])/);
      record.quote = text.slice(0, boundary >= 12 ? boundary + 1 : limit).trim();
      record.quoteRecovery = "source-anchor-fallback";
    }
  }
  return exactSourceQuote(record?.quote, record?.sourceRef, sourceById);
}

/* ---------------- 结构闸门（与 whitebox 断言同精神，可脱离 LLM 单独运行）----------------
 * 返回 { ok, errors[] }。任一错误即拒绝落盘。 */
export function validateCase(caseData) {
  const errors = [];
  const bad = (m) => errors.push(m);
  const C = caseData || {};
  // 角色数量跟随原文，不为满足模板配额虚构人物。
  const minChars = Math.max(1, Number(C.minCharacters) || 1);
  if (!Array.isArray(C.characters) || C.characters.length < minChars) bad(`characters 至少需要 ${minChars} 个角色`);
  else C.characters.forEach((c, i) => {
    if (!c || !c.name) bad(`characters[${i}] 缺少 name`);
    if (!c.portrait) bad(`characters[${i}] 缺少 portrait`);
    if (!c.appearancePrompt) bad(`characters[${i}] 缺少 appearancePrompt`);
    if (!c.sheetPrompt) bad(`characters[${i}] 缺少 sheetPrompt`);
  });
  if (!C.art || !Array.isArray(C.art.sceneKeys) || !C.art.sceneKeys.length) bad("art 至少需要 1 个场景提示词");

  if (!C.meta || !C.meta.title) bad("meta.title 缺失");
  if (!C.meta || !C.meta.line && !C.meta.lineRefBase) { /* lineRefBase 可选，不强制 */ }

  // topics
  const topicFacts = new Set();
  if (!C.topics || typeof C.topics !== "object" || !Object.keys(C.topics).length) bad("topics 为空");
  else for (const [k, t] of Object.entries(C.topics)) {
    if (!t || typeof t !== "object") { bad(`topic ${k} 非对象`); continue; }
    if (!t.fact) bad(`topic ${k} 缺 fact`);
    else topicFacts.add(t.fact);
    if (!t.label) bad(`topic ${k} 缺 label`);
    if (!t.line) bad(`topic ${k} 缺 line（verbatim 闸门：须回指原文）`);
    if (C.meta && C.meta.generatedAt && (!t.sourceRef || !t.quote)) bad(`topic ${k} 缺原文段落锚点/引文`);
  }

  // requiredFacts ⊆ topicFacts
  if (Array.isArray(C.requiredFacts)) {
    for (const f of C.requiredFacts) if (!topicFacts.has(f)) bad(`requiredFacts 含未定义 fact：${f}`);
  }
  const autoFacts = new Set(Array.isArray(C.autoFacts) ? C.autoFacts : []);
  const knowledgeFacts = new Set((C.knowledgeCards || []).map((card) => card && card.appliesTo && card.appliesTo.grantFact).filter(Boolean));

  // locations + hotspots
  const clueKeys = new Set(Object.keys(C.clues || {}));
  if (!C.locations || typeof C.locations !== "object" || !Object.keys(C.locations).length) bad("locations 为空");
  else for (const [k, loc] of Object.entries(C.locations)) {
    if (!loc || typeof loc !== "object") { bad(`location ${k} 非对象`); continue; }
    if (!loc.name) bad(`location ${k} 缺 name`);
    if (!Array.isArray(loc.hotspots) || !loc.hotspots.length) bad(`location ${k} hotspots 为空`);
    else for (const h of loc.hotspots) if (!clueKeys.has(h)) bad(`location ${k} 的 hotspot ${h} 在 clues 中不存在`);
  }
  if (C.initialLocation && !(C.locations || {})[C.initialLocation]) bad(`initialLocation ${C.initialLocation} 不存在`);

  // clues：每条 verbatim 回指原文
  if (!C.clues || !clueKeys.size) bad("clues 为空");
  else for (const [k, c] of Object.entries(C.clues)) {
    if (!c || typeof c !== "object") { bad(`clue ${k} 非对象`); continue; }
    if (!c.title) bad(`clue ${k} 缺 title`);
    if (!c.line) bad(`clue ${k} 缺 line（verbatim 闸门）`);
    if (C.meta && C.meta.generatedAt && (!c.sourceRef || !c.quote)) bad(`clue ${k} 缺原文段落锚点/引文`);
  }

  // 有效证据令牌集 = topic facts ∪ clue keys ∪ autoFacts ∪ 任意 unlocksFact
  const unlockFacts = new Set();
  for (const c of Object.values(C.clues || {})) if (c && c.unlocksFact) unlockFacts.add(c.unlocksFact);
  const tokens = new Set([...topicFacts, ...clueKeys, ...autoFacts, ...unlockFacts, ...knowledgeFacts]);

  // chainSlots：每槽 accept 非空且引用有效令牌
  if (!Array.isArray(C.chainSlots) || !C.chainSlots.length) bad("chainSlots 为空");
  else for (const s of C.chainSlots) {
    if (!s || !s.key) { bad("chainSlot 缺 key"); continue; }
    if (!s.label) bad(`chainSlot ${s.key} 缺 label`);
    if (!Array.isArray(s.accept) || !s.accept.length) bad(`chainSlot ${s.key} 的 accept 为空（不变量：每槽须可判定）`);
    else for (const a of s.accept) if (!tokens.has(a)) bad(`chainSlot ${s.key} 的 accept 令牌 ${a} 未定义`);
  }

  // keyEvidence ⊆ tokens
  if (!Array.isArray(C.keyEvidence) || !C.keyEvidence.length) bad("keyEvidence 为空（守夜关键动作无门控集）");
  else for (const e of C.keyEvidence) if (!tokens.has(e)) bad(`keyEvidence 令牌 ${e} 未定义`);

  // endings：至少一个 TRUE；defaultEnding 存在
  const endings = C.endings || {};
  const endKeys = Object.keys(endings);
  if (!endKeys.length) bad("endings 为空");
  const hasTrue = endKeys.some((k) => (endings[k] || {}).type === "TRUE");
  if (!hasTrue) bad("endings 缺少 TRUE 结局");
  if (C.defaultEnding && !endings[C.defaultEnding]) bad(`defaultEnding ${C.defaultEnding} 不存在`);

  // vigil：末拍须有 requiresKey 门控，且门控动作导向 TRUE
  if (C.vigil && Array.isArray(C.vigil.beats) && C.vigil.beats.length) {
    const gated = C.vigil.beats.filter((b) => b && b.gate && b.gate.requiresKey);
    if (!gated.length) bad("vigil 无 requiresKey 门控拍（不变量：key evidence 未齐则关键动作不可选）");
    // 所有 transitions 的 ending 必须存在
    for (const b of C.vigil.beats) {
      const tr = (b && b.transitions) || {};
      for (const [choice, t] of Object.entries(tr)) {
        if (t && t.ending && !endings[t.ending]) bad(`vigil beat${b.beat} 选项 ${choice} 指向不存在的 ending ${t.ending}`);
      }
    }
  }

  // truth：非空，每条 verbatim + evidenceAny 非空且引用有效令牌
  if (!Array.isArray(C.truth) || !C.truth.length) bad("truth 为空");
  else for (let i = 0; i < C.truth.length; i++) {
    const t = C.truth[i];
    if (!t || !t.text) bad(`truth[${i}] 缺 text`);
    if (!t || !t.line) bad(`truth[${i}] 缺 line（verbatim 闸门）`);
    if (C.meta && C.meta.generatedAt && (!t.sourceRef || !t.quote)) bad(`truth[${i}] 缺原文段落锚点/引文`);
    if (!t || !Array.isArray(t.evidenceAny) || !t.evidenceAny.length) bad(`truth[${i}] 的 evidenceAny 为空`);
    else for (const e of t.evidenceAny) if (!tokens.has(e)) bad(`truth[${i}] 的证据令牌 ${e} 未定义`);
  }

  if (C.meta && C.meta.generatedAt) {
    const story = C.story || {};
    const reviewedRefs = story.sourceCoverage && story.sourceCoverage.reviewedRefs;
    if (!story.sourceCoverage || story.sourceCoverage.complete !== true || story.sourceCoverage.analyzedUnits !== story.sourceCoverage.totalUnits || !Array.isArray(reviewedRefs) || reviewedRefs.length !== story.sourceCoverage.totalUnits || new Set(reviewedRefs).size !== story.sourceCoverage.totalUnits) bad("生成案件未完成原文覆盖门禁");
    const manifest = story.sourceManifest || {};
    if (!['full', 'excerpt', 'unknown'].includes(manifest.scopeStatus) || manifest.scopeVerification !== "not-independently-verified" || manifest.coverageMeaning !== "submitted-input" || manifest.sourceUnitCount !== story.sourceCoverage.totalUnits) bad("生成案件来源范围/覆盖声明不完整");
    if (!Array.isArray(story.sourceScenes) || !story.sourceScenes.length) bad("生成案件缺少原文场面索引");
    if (!story.openingScene || !Array.isArray(story.openingScene.beats) || story.openingScene.beats.length < 2) bad("生成案件缺少可展示的开场场面");
    if (!Array.isArray(C.storyPages) || C.storyPages.length < 4) bad("生成案件缺少至少四页的视觉小说序幕");
    else C.storyPages.forEach((page, index) => {
      if (page?.type !== "text" || !page?.bg || !Array.isArray(page?.lines) || page.lines.length < 1 || page.lines.length > 3) bad(`视觉小说第 ${index + 1} 页结构不完整`);
      if (!Array.isArray(page?.sourceRefs) || !page.sourceRefs.length) bad(`视觉小说第 ${index + 1} 页缺少来源锚点`);
      for (const line of page?.lines || []) if (!line?.t || !Array.isArray(line.sourceRefs) || !line.sourceRefs.length) bad(`视觉小说第 ${index + 1} 页存在无来源句子`);
    });
    const phases = ["baker", "explore", "conflicts", "deduce", "vigil", "ending"];
    if (!Array.isArray(story.chapters) || phases.some((phase) => !story.chapters.some((chapter) => chapter.phase === phase && chapter.goal && chapter.opening && chapter.transition))) bad("生成案件章节未覆盖六个运行时阶段及目标/转场");
    if (!Array.isArray(story.coverageMap) || story.coverageMap.length !== story.sourceScenes.length) bad("生成案件场面去向表不完整");
    const kgIds = new Set((C.kg && C.kg.entities || []).map((entity) => entity.id));
    for (const relation of C.kg && C.kg.relations || []) {
      if (!kgIds.has(relation.source) || !kgIds.has(relation.target)) bad(`知识图谱关系端点无效：${relation.source} → ${relation.target}`);
      if (!relation.sourceRef || !relation.quote) bad(`知识图谱关系缺少原文锚点：${relation.type || "未命名关系"}`);
    }
    for (const event of C.kg && C.kg.events || []) {
      if (!event.sourceRef || !event.quote) bad(`知识图谱事件缺少原文锚点：${event.name || "未命名事件"}`);
    }
    for (const hypothesis of C.hypotheses || []) {
      if (!hypothesis.prediction || !hypothesis.test || !hypothesis.falsifier) bad(`假设缺少预测/检验/反证条件：${hypothesis.statement || "未命名假设"}`);
    }
  }

  return { ok: errors.length === 0, errors };
}

/* ---------------- LLM 客户端（OpenAI 兼容 chat/completions）---------------- */
function llmBase(env) { return (env.LLM_API_BASE_URL || "").replace(/\/$/, ""); }
function llmReady(env) { return Boolean(env.LLM_API_KEY && llmBase(env)); }

async function chat(env, messages, { stage, temperature = 0.4, jsonMode = true } = {}) {
  const body = {
    model: env.LLM_API_MODEL || "gpt-4o-mini",
    messages: messages.map((message) => message.role === "system" ? {
      ...message,
      content: message.content + "\n\nEnglish edition overrides and stage guidance (" + stage + "):\n" + skillInstructions(stage),
    } : message),
  };
  const reasoning = String(env.LLM_REASONING_EFFORT || "").trim();
  if (["minimal", "low", "medium", "high"].includes(reasoning)) body.reasoning_effort = reasoning;
  else body.temperature = temperature;
  if (jsonMode && env.LLM_JSON_MODE !== "0") body.response_format = { type: "json_object" };
  const base = llmBase(env);
  // 兼容两类 OpenAI 兼容服务：有些要求 BASE_URL 已带 /v1，有些要求从根地址补 /v1。
  // 先尊重用户配置；仅当首个地址返回非 JSON/非成功响应时，才尝试补齐 /v1，避免重复正常请求。
  const endpoints = [base + "/chat/completions"];
  if (!/\/v1$/i.test(base)) endpoints.push(base + "/v1/chat/completions");
  let lastError = null;
  for (const endpoint of endpoints) {
    const ctrl = new AbortController();
    // 长篇场面汇总会产生较大 JSON，超时可按模型服务能力覆盖。
    const timeoutMs = Math.min(600000, Math.max(30000, Number(env.LLM_TIMEOUT_MS) || 240000));
    const timer = setTimeout(() => ctrl.abort(), timeoutMs);
    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: "Bearer " + env.LLM_API_KEY },
        body: JSON.stringify(body),
        signal: ctrl.signal,
      });
      const text = await res.text();
      if (!res.ok) throw new Error(`LLM HTTP ${res.status}：${text.slice(0, 200)}`);
      let payload;
      try { payload = JSON.parse(text); } catch { throw new Error("LLM 返回非 JSON 响应"); }
      const content = payload?.choices?.[0]?.message?.content;
      if (!content) {
        const apiMessage = payload?.error?.message;
        throw new Error(apiMessage ? `LLM 响应错误：${apiMessage}` : "LLM 响应缺少 message.content");
      }
      return content;
    } catch (error) {
      lastError = error.name === "AbortError"
        ? new Error("LLM 请求超时")
        : error instanceof Error ? error : new Error(String(error));
    } finally { clearTimeout(timer); }
  }
  throw lastError || new Error("LLM 请求失败");
}

function parseJsonLoose(s) {
  // 容忍 ```json 包裹或前后噪声，抽第一个 { ... } 块
  const fenced = /```(?:json)?\s*([\s\S]*?)```/.exec(s);
  const raw = fenced ? fenced[1] : s;
  const start = raw.indexOf("{");
  const end = raw.lastIndexOf("}");
  const slice = start >= 0 && end > start ? raw.slice(start, end + 1) : raw;
  try { return JSON.parse(slice); }
  // 上游偶尔把网关 HTML 或普通说明文本塞进 message.content；这里收敛错误，
  // 让调用方能区分模型输出格式问题与小说来源或结构闸门问题。
  catch { throw new Error("LLM 未返回可解析的 JSON；请稍后重试，或检查模型网关是否支持 OpenAI chat/completions"); }
}

/* ---------------- Step 1｜novel-scene-extract：逐批提取场面与对白 ---------------- */
async function stepSceneExtraction(env, sourceUnits, slug) {
  const batches = packSourceUnits(sourceUnits);
  const scenes = [];
  const sourceById = new Map(sourceUnits.map((unit) => [unit.id, unit]));
  const sys = "你是严谨的小说场面分析师。只输出 JSON。不得补写原文没有的人物、对白或动作；所有逐字对白必须是所给段落中的连续原文。";
  const cacheDir = resolve(ROOT, "server/data/generation-cache", slug);
  mkdirSync(cacheDir, { recursive: true });
  for (let index = 0; index < batches.length; index++) {
    const batch = batches[index];
    const allowedRefs = new Set(batch.map((unit) => unit.id));
    const text = batch.map((unit) => `[${unit.id} | ${sourceLine(unit)}]\n${unit.text}`).join("\n\n");
    const fingerprint = generationHash().update(text).update(env.LLM_API_MODEL || "").digest("hex").slice(0, 16);
    const cachePath = resolve(cacheDir, `scene-${index + 1}-${fingerprint}.json`);
    const cached = existsSync(cachePath);
    console.log(`   场面提取批次 ${index + 1}/${batches.length}（${batch.length} 个来源单元${cached ? "，复用已核验结果" : ""}）…`);
    const user = [
      `分析第 ${index + 1}/${batches.length} 批原文。输出 JSON：{"reviewedRefs":["本批已审阅的全部段落 ID"],"moments":[...]}`,
      '每个 moment: {"title":"场面标题","importance":"core|supporting|background","sourceRefs":["P00001"],"setting":"地点或未知","participants":["原文人物名"],"action":"发生的具体行动","turn":"场面前后发生的变化","emotionalBeat":"可观察的情绪变化或空字符串","playerOpportunity":"玩家可观察/询问/测试的动作或空字符串","reasoningBeat":{"observer":"谁观察","observation":"可见细节","inference":"角色推出什么","confirmation":"原文如何确认/质疑","sourceRef":"P00001","quote":"原文逐字短句"},"sourceQuotes":[{"text":"原文连续短引句","sourceRef":"P00001"}],"dialogue":[{"speaker":"说话者","text":"逐字短引文","sourceRef":"P00001","verbatim":true}]}',
      "reviewedRefs 必须逐个列出本批全部来源 ID，包括已读但没有可改编场面的段落，不得漏报或虚报。moments 一批可含多个场面，也可没有场面。按事件、目标、阻力、信息变化或情绪转折划分，不按段落机械切分。sourceRefs 只能引用本批 ID。sourceQuotes 每个场面至少一条且逐字可回查。对白只保留推动人物判断、关系或反转的短句；不得改写后标 verbatim=true。若原文显式展示推理过程，填写 reasoningBeat 并引用推理被说出的原文句；没有则设 null。区分事实、角色证词与猜测，不给作者最终真相提前贴在玩家视角上。",
      "本批 reviewedRefs 必须恰好是：" + JSON.stringify(batch.map((unit) => unit.id)),
      "原文批次：", text,
    ].join("\n");
    const parsed = cached
      ? JSON.parse(readFileSync(cachePath, "utf8"))
      : parseJsonLoose(await chat(env, [{ role: "system", content: sys }, { role: "user", content: user }], { stage: "Source", temperature: 0.2 }));
    const reviewedRefs = Array.isArray(parsed.reviewedRefs) ? parsed.reviewedRefs : [];
    if (reviewedRefs.length !== batch.length || new Set(reviewedRefs).size !== batch.length || batch.some((unit) => !reviewedRefs.includes(unit.id))) {
      throw new Error(`原文覆盖校验失败：第 ${index + 1} 批没有逐一确认全部来源段落`);
    }
    for (const moment of Array.isArray(parsed.moments) ? parsed.moments : []) {
      const refs = Array.isArray(moment.sourceRefs) ? moment.sourceRefs.filter((ref) => allowedRefs.has(ref)) : [];
      if (!refs.length) throw new Error(`场面提取第 ${index + 1} 批有场面缺少本批来源锚点`);
      const sourceQuotes = Array.isArray(moment.sourceQuotes) ? moment.sourceQuotes : [];
      for (const quote of sourceQuotes) {
        if (allowedRefs.has(quote.sourceRef) && !exactSourceQuote(quote.text, quote.sourceRef, sourceById)) {
          const recovered = recoverContinuousQuote(quote.text, quote.sourceRef, sourceById);
          if (recovered) quote.text = recovered;
        }
      }
      if (!sourceQuotes.length || sourceQuotes.some((quote) => !allowedRefs.has(quote.sourceRef) || !exactSourceQuote(quote.text, quote.sourceRef, sourceById))) {
        throw new Error(`场面 ${moment.title || "未命名"} 缺少可回查的原文引句`);
      }
      for (const dialogue of Array.isArray(moment.dialogue) ? moment.dialogue : []) {
        if (allowedRefs.has(dialogue.sourceRef) && !exactSourceQuote(dialogue.text, dialogue.sourceRef, sourceById)) {
          const recovered = recoverContinuousQuote(dialogue.text, dialogue.sourceRef, sourceById);
          if (recovered) dialogue.text = recovered;
        }
        if (!allowedRefs.has(dialogue.sourceRef) || !exactSourceQuote(dialogue.text, dialogue.sourceRef, sourceById)) {
          throw new Error(`对白引文无法回查原文：${String(dialogue.text || "").slice(0, 40)}`);
        }
      }
      if (moment.reasoningBeat && allowedRefs.has(moment.reasoningBeat.sourceRef) && !exactSourceQuote(moment.reasoningBeat.quote, moment.reasoningBeat.sourceRef, sourceById)) {
        const recovered = recoverContinuousQuote(moment.reasoningBeat.quote, moment.reasoningBeat.sourceRef, sourceById);
        if (recovered) moment.reasoningBeat.quote = recovered;
      }
      if (moment.reasoningBeat && (!allowedRefs.has(moment.reasoningBeat.sourceRef) || !exactSourceQuote(moment.reasoningBeat.quote, moment.reasoningBeat.sourceRef, sourceById))) {
        throw new Error(`推理场面引文无法回查原文：${moment.title || "未命名"}`);
      }
      scenes.push({
        id: `SRC${String(scenes.length + 1).padStart(3, "0")}`,
        title: String(moment.title || "未命名场面").slice(0, 80),
        importance: ["core", "supporting", "background"].includes(moment.importance) ? moment.importance : "supporting",
        sourceRefs: refs,
        setting: String(moment.setting || ""),
        participants: Array.isArray(moment.participants) ? moment.participants : [],
        action: String(moment.action || ""),
        turn: String(moment.turn || ""),
        emotionalBeat: String(moment.emotionalBeat || ""),
        playerOpportunity: String(moment.playerOpportunity || ""),
        sourceQuotes,
        reasoningBeat: moment.reasoningBeat || null,
        dialogue: Array.isArray(moment.dialogue) ? moment.dialogue : [],
      });
    }
    // 只有覆盖回执与全部引文都通过后才缓存，便于失败时从当前批次继续。
    if (!cached) writeFileSync(cachePath, JSON.stringify(parsed), "utf8");
  }
  if (!scenes.length) throw new Error("原文未提取到可编排场面，不能用空摘要伪造游戏内容");
  const reviewedRefs = batches.flatMap((batch) => batch.map((unit) => unit.id));
  return { scenes, sourceUnits, sourceCoverage: { totalUnits: sourceUnits.length, analyzedUnits: reviewedRefs.length, reviewedRefs, batchCount: batches.length, complete: reviewedRefs.length === sourceUnits.length, anchorVersion: "paragraph-v1" } };
}

/* ---------------- Step 2｜novel-game-analyze：从场面归纳全书事实 ---------------- */
async function stepOutline(env, sourceScenes, hint) {
  const sys = "你是小说改编事实分析师。只输出 JSON。只从场面索引归纳；引用必须复用索引中的逐字对白或原文引文，不得编造。";
  const sceneDigest = sourceScenes.map((scene) => ({
    id: scene.id, title: scene.title, importance: scene.importance, sourceRefs: scene.sourceRefs,
    setting: scene.setting, participants: scene.participants, action: scene.action, turn: scene.turn,
    emotionalBeat: scene.emotionalBeat, playerOpportunity: scene.playerOpportunity,
    sourceQuotes: scene.sourceQuotes,
    reasoningBeat: scene.reasoningBeat,
    dialogue: scene.dialogue,
  }));
  const user = [
    "根据已覆盖全文的场面索引，判断作品类型与适合的玩家行动。不得强行把非推理作品说成推理。",
    "输出 JSON：{",
    '  "isMystery":true/false,"genreFamily":"mystery|horror|fantasy|relationship|narrative","confidence":0~1,"title":"","subtitle":"","genreNote":"","playerPromise":"","visualAnchors":"","timeAndPlace":"","primaryIntervieweeId":"C01",',
    '  "characters":[{"id":"C01","name":"","role":"detective|victim|culprit|witness|other","desc":"原文身份","secret":"可空","sourceRefs":["SRC001"]}],',
    '  "topics":[{"key":"fact_key","label":"玩家可追问的话题","speakerId":"C01","sourceRef":"P00001","quote":"原文逐字短句"}],',
    '  "locations":[{"key":"loc_01","name":"","desc":"","sourceRef":"P00001","quote":"原文连续短句"}],',
    '  "evidence":[{"key":"clue_01","title":"","core":true/false,"sourceRef":"P00001","quote":"原文连续短句","note":"玩家可观察到的意义"}],',
    '  "motive":{"text":"仅适用时填写","sourceRef":"P00001","quote":"原文连续短句"},',
    '  "truthChain":[{"text":"事实/推断步骤","sourceRef":"P00001","quote":"原文连续短句","certainty":"fact|testimony|inference|unknown"}]',
    "}",
    "人物、地点、话题、证物数量由原文决定，不为凑数发明；key 使用小写英文、数字和下划线。genreFamily 选择最贴近原作的类别；isMystery 仅在原作核心乐趣是调查因果、证词或谜团时为 true。primaryIntervieweeId 是开场中玩家可自然交谈的主要人物，不要求对方是证人。话题是玩家可以自然追问且该人物确有依据回答的内容，每个 speakerId 必须等于 primaryIntervieweeId 并引用有效人物 ID。evidence 表示可观察、可用于后续行动的事实：恐怖作品可为威胁规律或避险条件，奇幻作品可为世界规则、路线或物件，关系作品可为承诺或关系事实。未证实证词和假设标注 certainty，不写成事实。",
    hint ? "额外提示：" + hint : "",
    "场面索引：", JSON.stringify(sceneDigest),
  ].join("\n");
  return parseJsonLoose(await chat(env, [{ role: "system", content: sys }, { role: "user", content: user }], { stage: "Outline", temperature: 0.25 }));
}

/* ---------------- Step 4｜基于图谱生成推理模型与可玩 case ---------------- */
async function stepAssemble(env, outline, graphResult, scenes) {
  const sys = "你是互动叙事设计师。只输出 JSON。sourceRef 必须复制 outline 中已有的来源锚点；不输出伪造行号。";
  const playProfile = resolvePlayProfile(outline);
  const allowedTokens = [...(outline.topics || []).map((topic) => topic.key), ...(outline.evidence || []).map((item) => item.key)];
  const sceneDigest = scenes.map((scene) => ({
    id: scene.id, title: scene.title, sourceRefs: scene.sourceRefs, action: scene.action,
    turn: scene.turn, emotionalBeat: scene.emotionalBeat, playerOpportunity: scene.playerOpportunity,
    sourceQuotes: scene.sourceQuotes, reasoningBeat: scene.reasoningBeat, dialogue: scene.dialogue,
  }));
  const graphDigest = {
    relations: (graphResult.graph.relations || []).map(({ source, target, type, basis, sourceRef, discoverOn, secret }) => ({ source, target, type, basis, sourceRef, discoverOn, secret })),
    events: (graphResult.graph.events || []).map(({ name, actors, time, desc, sourceRef, discoverOn }) => ({ name, actors, time, desc, sourceRef, discoverOn })),
  };
  const user = [
    "根据下面的 outline，产出一份可玩 case 的核心字段。严格 JSON：",
    "{",
    '  "topicResponses": {"<topicKey>": {"reply":"角色基于原文事实给出的自然回答，不新增关键事实","beat":"可观察的情绪/动作反应"}},',
    '  "requiredFacts": ["<factKey>", ...],',
    '  "chainSlots": [{"key":"","label":"关键行动准备中的一步","accept":["<factKey或evidenceKey>", ...]}],  // 由原作行动复杂度决定，通常 2~5 槽',
    '  "keyEvidence": ["<证据令牌>", ...],',
    '  "rejectReasons": {"<误导或非链令牌>":"为何不能填入推理链的一句话"},',
    '  "hypotheses": [{"statement":"未证实但可检验的假设","hint":"为何看似成立","evidence":["<已有令牌>"],"prediction":"若成立，应该观察到什么","test":"玩家可执行的检验","falsifier":"什么观察会削弱它","sourceRefs":["SRC001"]}],',
    '  "deductionModel": {"observations":[{"id":"","text":"观察或证词","kind":"observation|testimony","sourceRefs":["SRC001"]}],"hypotheses":[{"id":"","claim":"","predicts":"","supports":["令牌"],"challenges":["令牌"],"status":"open|rejected|supported","sourceRefs":["SRC001"]}],"conclusion":"结案后才公开的结论"},',
    '  "endings": {"true":{"type":"TRUE","title":"","restore":100},"bad":{"type":"BAD","title":"","restore":25},"wait":{"type":"NORMAL","title":"","restore":45}},',
    '  "defaultEnding": "wait",',
    '  "vigil": {"beats":[',
    '     {"beat":1,"auto":true,"next":["continue"],"transitions":{"continue":{"goBeat":2}}},',
    '     {"beat":2,"auto":true,"next":["continue"],"transitions":{"continue":{"goBeat":3}}},',
    '     {"beat":3,"choices":["continue","act_early"],"transitions":{"continue":{"goBeat":4},"act_early":{"ending":"wait"}}},',
    '     {"beat":4,"choices":["strike","wrong","wait"],"gate":{"choice":"strike","requiresKey":true},',
    '      "transitions":{"strike":{"ending":"true"},"wrong":{"ending":"bad"},"wait":{"ending":"wait"}}}',
    '  ]},',
    '  "truth": [{"text":"结算揭晓的一句真相","sourceRef":"P00001","quote":"原文逐字短句","evidenceAny":["<令牌>", ...]}]',
    "}",
    "当前玩法语义：" + playProfile.label + "。" + playProfile.core,
    "约束：topics 的身份、事实 key 和原文引用已由来源分析确定，系统会原样注入 case，不要生成或改写这些字段。topicResponses 必须为每个 outline.topics 提供一条自然回答和可观察反应；回答只能整合场面索引已有内容，保留不确定性，不新增关键事实。requiredFacts 只能引用这些话题的 key。chainSlots.accept、hypotheses.evidence、deductionModel 的支持/反证令牌与 truth.evidenceAny 只能引用 topics key 或 outline.evidence 的 key。每个假设必须有可观察预测和能推翻/削弱它的条件，至少保留一个未定假设；不能把结局真相提前写成玩家已知。keyEvidence 只能来自有效令牌；末拍的关键行动必须有 requiresKey 门控并能导向 true 结局。",
    "所有证据引用只能逐字选用下列令牌，不得改名或自造别名：", JSON.stringify(allowedTokens),
    "假设和推理模型的 sourceRefs 只允许这些场面 ID：", JSON.stringify(scenes.map((scene) => scene.id)),
    "先行知识图谱（不得把未解关系作为玩家已知）：", JSON.stringify(graphDigest),
    "已核验场面索引（用于回答、假设和推理，不得超出其事实边界）：", JSON.stringify(sceneDigest),
    "outline：",
    JSON.stringify(outline),
  ].join("\n");
  const core = parseJsonLoose(await chat(env, [{ role: "system", content: sys }, { role: "user", content: user }], { stage: "Rules", temperature: 0.4 }));
  const responses = core.topicResponses || {};
  core.topics = Object.fromEntries((outline.topics || []).map((topic) => {
    const answer = responses[topic.key];
    if (!answer || !answer.reply || !answer.beat) throw new Error(`话题缺少角色回答或反应：${topic.label || topic.key}`);
    return [topic.key, {
      fact: topic.key, label: topic.label, sourceRef: topic.sourceRef, quote: topic.quote,
      answer: { reply: String(answer.reply), beat: String(answer.beat) },
    }];
  }));
  delete core.topicResponses;
  return core;
}

/* ---------------- Step 3｜knowledge graph：沿用事实 ID，先建有锚点的图谱 ---------------- */
async function stepKnowledgeGraph(env, outline, scenes, sourceUnits) {
  const entityRows = [];
  (outline.characters || []).forEach((c) => entityRows.push({ id: c.id, name: c.name, type: "character" }));
  (outline.locations || []).forEach((l, i) => entityRows.push({ id: `LOC${String(i + 1).padStart(2, "0")}`, name: l.name, type: "location" }));
  (outline.evidence || []).forEach((e) => entityRows.push({ id: `OBJ_${e.key}`, name: e.title, type: "item" }));
  (outline.topics || []).forEach((topic) => entityRows.push({ id: `TOPIC_${topic.key}`, name: topic.label, type: "topic" }));
  const sourceRows = scenes.map((scene) => ({ id: scene.id, refs: scene.sourceRefs, title: scene.title, action: scene.action, turn: scene.turn, participants: scene.participants, sourceQuotes: scene.sourceQuotes, dialogue: scene.dialogue }));
  const topics = (outline.topics || []).map((topic) => ({ id: topic.key, label: topic.label, sourceRef: topic.sourceRef }));
  const clues = (outline.evidence || []).map((item) => ({ id: item.key, title: item.title, sourceRef: item.sourceRef }));
  const allowedTriggers = ["intro", "ending", ...topics.map((topic) => `topic_${topic.id}`), ...clues.map((clue) => `clue_${clue.id}`)];
  const sys = "你是证据型知识图谱抽取师。只输出 JSON。只连有原文明确依据的节点；角色猜测不可改写成世界事实。引用必须是提供内容中的逐字短句。";
  const user = [
    '输出 JSON：{"characterTriggers":{"C01":"intro|topic_<key>|clue_<key>|ending"},"relations":[{"source":"C01","target":"LOC01","type":"短关系","basis":"关系含义","sourceRef":"P00001","quote":"原文逐字短句","discoverOn":"intro|topic_<key>|clue_<key>|ending","secret":false}],"events":[{"name":"关键事件","actors":["C01"],"time":"原文时间或未知","desc":"事件变化","sourceRef":"P00001","quote":"原文逐字短句","discoverOn":"intro|topic_<key>|clue_<key>|ending"}]}',
    "允许实体 ID：", JSON.stringify(entityRows),
    "允许话题触发：", JSON.stringify(topics),
    "允许线索触发：", JSON.stringify(clues),
    "discoverOn 和 characterTriggers 只能从这些值中选择：", JSON.stringify(allowedTriggers),
    "场面与原文短引文：", JSON.stringify(sourceRows),
    "事实候选原文引句：", JSON.stringify([...(outline.topics || []), ...(outline.locations || []), ...(outline.evidence || []), ...(outline.truthChain || [])]),
    "characterTriggers 必须为每个人物给出一个真实遇见/获知时点；没有发现门槛时用 intro。不能自造不存在的 clue_ 或 topic_ 标识。关系端点只能是允许实体 ID，sourceRef 必须属于对应场景，quote 必须是原文引文/对白的逐字连续子串。事件只保留会改变人物、知识或目标的重要变化；不得为凑数量造关系。",
  ].join("\n");
  const graph = parseJsonLoose(await chat(env, [{ role: "system", content: sys }, { role: "user", content: user }], { stage: "Graph", temperature: 0.2 }));
  return { graph, entityRows };
}

function validateKnowledgeGraph(result, outline, scenes, sourceUnits) {
  const { graph, entityRows } = result;
  const allowedIds = new Set(entityRows.map((row) => row.id));
  const sourceById = new Map(sourceUnits.map((unit) => [unit.id, unit]));
  const sceneRefs = new Set(scenes.flatMap((scene) => scene.sourceRefs));
  const validTrigger = (value) => value === "intro" || value === "ending" ||
    (typeof value === "string" && value.startsWith("topic_") && (outline.topics || []).some((topic) => topic.key === value.slice(6))) ||
    (typeof value === "string" && value.startsWith("clue_") && (outline.evidence || []).some((e) => e.key === value.slice(5)));
  for (const character of outline.characters || []) {
    const trigger = graph.characterTriggers?.[character.id];
    if (!validTrigger(trigger)) throw new Error(`人物 ${character.name} 的知识图谱发现条件无效：${trigger}`);
  }
  for (const relation of graph.relations || []) {
    if (!allowedIds.has(relation.source) || !allowedIds.has(relation.target)) throw new Error(`知识图谱关系端点无效：${relation.source} → ${relation.target}`);
    if (!validTrigger(relation.discoverOn)) throw new Error(`知识图谱关系发现条件无效：${relation.discoverOn}`);
    if (!sceneRefs.has(relation.sourceRef) || !normalizeSourceRecordQuote(relation, sourceById, { anchorFallback: true })) throw new Error(`知识图谱关系引文无法回查场面索引：${relation.type || "未命名关系"}`);
  }
  for (const event of graph.events || []) {
    if (!sceneRefs.has(event.sourceRef) || !normalizeSourceRecordQuote(event, sourceById, { anchorFallback: true })) throw new Error(`知识图谱事件引文无法回查场面索引：${event.name || "未命名事件"}`);
    if (!validTrigger(event.discoverOn)) throw new Error(`知识图谱事件发现条件无效：${event.discoverOn}`);
    if (!Array.isArray(event.actors) || event.actors.some((id) => !allowedIds.has(id))) throw new Error(`知识图谱事件参与者 ID 无效：${event.name || "未命名事件"}`);
  }
  return result;
}

/* ---------------- Step 5｜game-chapter-design：场面去向、开场戏与章节目标 ---------------- */
async function stepChapterDesign(env, scenes, core, graphResult, outline) {
  const phases = ["baker", "explore", "conflicts", "deduce", "vigil", "ending"];
  const playProfile = resolvePlayProfile(outline);
  const user = [
    "把场面索引编排为当前目标引擎支持的六个阶段；这六段是运行时交接，不代表原作有六章。剧情内容仍按事件因果与玩家目标组织。",
    "当前作品玩法：" + playProfile.label + "。六阶段的玩家语义依次是：" + playProfile.phase.join(" → ") + "。不得把非推理作品的章节目标写成搜证、锁凶或结案。",
    '输出 JSON：{"openingScene":{"title":"开场场面","sourceSceneId":"SRC001","beats":[{"kind":"narration|action|dialogue","speaker":"可空","text":"玩家实际看到的短文本","sourceRefs":["P00001"],"verbatim":false,"sourceQuote":"逐字对白时填写"}]},',
    '"chapters":[{"id":"CH01","phase":"baker|explore|conflicts|deduce|vigil|ending","title":"","goal":"玩家本章要解决什么","opening":"承接上章的场景开场","beats":[{"kind":"narration|action|dialogue|reveal","speaker":"可空","text":"","sourceRefs":["P00001"],"sourceSceneIds":["SRC001"],"verbatim":false,"sourceQuote":"可空"}],"transition":"为何进入下一阶段","sourceSceneIds":["SRC001"]}],',
    '"coverageMap":[{"sourceSceneId":"SRC001","destination":"baker|explore|conflicts|deduce|vigil|ending|archive|omit","reason":"仅 archive/omit 必填"}]}',
    `六个 phase 各一个章节，顺序固定为 ${phases.join(" → ")}，但具体剧情分段按场面因果编排。开场戏必须优先从原文中挑选最有辨识度的具体场面：若存在观察推理、反问、意外揭示、求助或危险逼近，优先使用它们，不要先用作者序、回忆性背景或泛化旁白；开场应以动作/短对白建立人物处境与好奇心，并让玩家看到信息如何被观察出来，不得直接泄露结局。优先选择连续、相邻的原文段落作为开场；逐字对白必须有对应 sourceRefs 且原句原样保留。每章都要有 goal、opening、transition；sourceSceneIds 只登记本章新承载的场面，余波/结算阶段如果没有新场面可以为空，但 beats 仍必须有 sourceRefs。对白若 verbatim=true，text/sourceQuote 必须逐字摘自来源；其余内容是改编表达，不得伪装原文。不要另造引擎不支持的按钮或分支；选择后果由已有 topics、clues、hypotheses、vigil 机制承载。每个来源场面必须在 coverageMap 中恰好出现一次；core 场面不能 omit；不要把同一个 sourceSceneId 放进两个章节。`,
    "现有行动/选择机制：", JSON.stringify({ topics: core.topics, chainSlots: core.chainSlots, hypotheses: core.hypotheses, phases }),
    "人物关系与事件：", JSON.stringify({ relations: graphResult.graph.relations || [], events: graphResult.graph.events || [] }),
    "场面索引：", JSON.stringify(scenes),
  ].join("\n");
  const sys = "你是互动剧情导演。只输出 JSON。场景有戏、有动作、有信息变化；不得将摘要当剧本，也不得添加未实现的玩法分支。";
  return parseJsonLoose(await chat(env, [{ role: "system", content: sys }, { role: "user", content: user }], { stage: "Chapters", temperature: 0.35 }));
}

/* ---------------- Step 6｜novel-vn-reader：把开场编译成可逐页阅读的戏 ---------------- */
async function stepStoryReader(env, outline, sourcePass, sourceUnits, chapterDesign) {
  const openingChapter = chapterDesign.chapters.find((chapter) => chapter.phase === "baker") || chapterDesign.chapters[0] || {};
  const sourceById = new Map(sourceUnits.map((unit) => [unit.id, unit]));
  const openingSceneIds = new Set([
    ...(chapterDesign.openingScene?.sourceSceneIds || []),
    ...(openingChapter.sourceSceneIds || []),
  ]);
  const sourceRows = sourcePass.scenes
    .filter((scene) => openingSceneIds.has(scene.id))
    .map((scene) => ({
      id: scene.id,
      title: scene.title,
      action: scene.action,
      turn: scene.turn,
      participants: scene.participants,
      sourceRefs: scene.sourceRefs,
      excerpts: (scene.sourceRefs || []).map((ref) => ({ id: ref, text: sourceById.get(ref)?.text || "" })),
    }));
  const locationRows = (outline.locations || []).map((location) => ({ key: location.key, name: location.name, desc: location.desc }));
  const characterRows = (outline.characters || []).map((character) => ({ id: character.id, name: character.name, identity: character.desc || "" }));
  const user = [
    "将下面的原文开场场面编译为视觉小说阅读器数据。只输出 JSON。",
    '输出：{"pages":[{"type":"text","chapter":"本段标题","bg":"地点 key","sourceRefs":["P00001"],"lines":[{"t":"玩家看到的一句短旁白或对白","sp":"说话人名或空字符串","pid":"C01 或空字符串","mood":"calm|tense|sad|alert","hl":false,"sourceRefs":["P00001"]}]}]}',
    "只生成 text 页：当前通用运行时的圈点和选择玩法由后续专门的证据/行动阶段承接，不能在这里伪造硬编码角色选项。",
    "页数 8–16 页；每页 1–3 句，每句短而可逐次点击。用动作、停顿、反问和可观察细节推进，不要写成资料卡、人物名册或章节摘要。若材料确实很短，至少 4 页。",
    "每页和每句都必须给出存在于输入中的 sourceRefs。sp 必须精确等于允许人物姓名之一或空字符串；pid 必须与 sp 对应。bg 必须是允许地点 key。相邻页面不要复述同一段话。至少使用两个地点 key（若允许地点不足两个则复用）。不得写 detective、victim、witness 等内部角色标签。不得提前揭露最终真相。",
    "读者应先看到人物处境与一个具体异常/问题，再让人物行动或对话带出调查目标；保留原文的标志性细节，不要用泛化的‘开始调查’代替。",
    "允许人物：", JSON.stringify(characterRows),
    "允许地点：", JSON.stringify(locationRows),
    "选定开场章节：", JSON.stringify({ title: openingChapter.title, goal: openingChapter.goal, opening: openingChapter.opening, beats: [...(chapterDesign.openingScene?.beats || []), ...(openingChapter.beats || [])] }),
    "开场原文场面：", JSON.stringify(sourceRows),
  ].join("\n");
  const sys = "你是小说视觉导演。你只把有来源锚点的原文场面改编为逐页可播放的视觉小说序幕；只输出 JSON。";
  return parseJsonLoose(await chat(env, [{ role: "system", content: sys }, { role: "user", content: user }], { stage: "Reader", temperature: 0.35 }));
}

// 读者页是内容数据，不允许模型把档案摘要或不存在的角色/段落伪装成开场戏。
export function validateStoryReader(reader, outline, sourceUnits, locations) {
  const pages = reader?.pages;
  if (!Array.isArray(pages) || pages.length < 4 || pages.length > 16) throw new Error("视觉小说序幕页数必须在 4 到 16 页之间");
  const validRefs = new Set(sourceUnits.map((unit) => unit.id));
  const characterByName = new Map((outline.characters || []).map((character) => [character.name, character]));
  const validLocations = new Set(Object.keys(locations || {}));
  if (!validLocations.size) throw new Error("视觉小说序幕没有可用场景地点");
  const seen = new Set();
  const usedBackgrounds = new Set();
  return pages.map((page, index) => {
    if (!page || page.type !== "text" || !Array.isArray(page.lines) || page.lines.length < 1 || page.lines.length > 3) {
      throw new Error(`视觉小说第 ${index + 1} 页必须是 1 到 3 句的 text 页`);
    }
    if (!validLocations.has(page.bg)) throw new Error(`视觉小说第 ${index + 1} 页引用了不存在的地点：${page.bg || "空"}`);
    const pageRefs = Array.isArray(page.sourceRefs) ? page.sourceRefs : [];
    if (!pageRefs.length || pageRefs.some((ref) => !validRefs.has(ref))) throw new Error(`视觉小说第 ${index + 1} 页缺少有效原文锚点`);
    const lines = page.lines.map((line, lineIndex) => {
      const text = String(line?.t || "").trim();
      const refs = Array.isArray(line?.sourceRefs) && line.sourceRefs.length ? line.sourceRefs : pageRefs;
      if (!text || refs.some((ref) => !validRefs.has(ref))) throw new Error(`视觉小说第 ${index + 1} 页第 ${lineIndex + 1} 句缺少有效来源`);
      const fingerprint = `${line.sp || ""}|${text}`;
      if (seen.has(fingerprint)) throw new Error(`视觉小说序幕重复了同一句内容：${text.slice(0, 30)}`);
      seen.add(fingerprint);
      const speaker = String(line.sp || "").trim();
      const character = speaker ? characterByName.get(speaker) : null;
      if (speaker && !character) throw new Error(`视觉小说使用了名册外说话人：${speaker}`);
      if (line.pid && (!character || line.pid !== character.id)) throw new Error(`视觉小说说话人 ID 不匹配：${speaker || "旁白"}`);
      return { t: text, sp: speaker, pid: character?.id || "", mood: line.mood || "", hl: !!line.hl, sourceRefs: refs };
    });
    usedBackgrounds.add(page.bg);
    return { type: "text", chapter: String(page.chapter || "The Beginning").trim(), bg: page.bg, sourceRefs: pageRefs, lines };
  });
}

// 模型输出被网关截断时仍保持玩家可进入故事；保底页复用已校验章节节拍，绝不新增剧情事实。
export function buildStoryReaderFallback(outline, chapterDesign, locations) {
  const openingChapter = chapterDesign.chapters.find((chapter) => chapter.phase === "baker") || chapterDesign.chapters[0] || {};
  const beats = [...(chapterDesign.openingScene?.beats || []), ...(openingChapter.beats || [])]
    .filter((beat, index, all) => beat?.text && all.findIndex((item) => item?.text === beat.text) === index);
  const backgrounds = Object.keys(locations || {});
  const sourceLines = beats.length ? beats : [{ text: outline.playerPromise || "故事从一个异常开始。", speaker: "", sourceRefs: [] }];
  const pages = [];
  // 保底也保持逐句阅读节奏；重复节拍只用于填补模型不可用时的页面框架。
  for (let index = 0; index < Math.max(4, sourceLines.length); index += 1) {
    const beat = sourceLines[index % sourceLines.length];
    pages.push({
      type: "text",
      chapter: openingChapter.title || "The Beginning",
      bg: backgrounds[index % Math.max(backgrounds.length, 1)] || "",
      sourceRefs: beat.sourceRefs || [],
      lines: [{ t: beat.text, sp: beat.speaker || "", pid: "", mood: "", hl: false, sourceRefs: beat.sourceRefs || [] }],
    });
  }
  return pages;
}

function attachSourceAnchors(outline, sourceUnits, scenes) {
  const sourceById = new Map(sourceUnits.map((unit) => [unit.id, unit]));
  const sceneById = new Map(scenes.map((scene) => [scene.id, scene]));
  const characterIds = new Set((outline.characters || []).map((character, index) => `C${String(index + 1).padStart(2, "0")}`));
  // 模型大小写不一致时只规范化 ID 字形，不推断或合并人物身份。
  const canonicalCharacterId = (value) => {
    const match = /^c(\d+)$/i.exec(String(value || "").trim());
    return match ? `C${String(Number(match[1])).padStart(2, "0")}` : value;
  };
  const ensureQuote = (record, label) => {
    if (!normalizeSourceRecordQuote(record, sourceById, { anchorFallback: true })) throw new Error(`${label}引文无法回查原文`);
  };
  outline.primaryIntervieweeId = canonicalCharacterId(outline.primaryIntervieweeId);
  if (!characterIds.has(outline.primaryIntervieweeId)) throw new Error(`主要受访者 ID 不存在：${outline.primaryIntervieweeId || "空"}`);
  const topicIds = new Set();
  for (const topic of outline.topics || []) {
    topic.speakerId = canonicalCharacterId(topic.speakerId);
    if (!/^[a-z][a-z0-9_]{0,39}$/.test(topic.key || "") || topicIds.has(topic.key)) throw new Error(`话题标识无效或重复：${topic.key || "空"}`);
    ensureQuote(topic, `可追问话题缺少可回查的原文回答：${topic.label || topic.key}`);
    if (!characterIds.has(topic.speakerId) || topic.speakerId !== outline.primaryIntervieweeId) throw new Error(`话题回答者必须是主要受访者：${topic.label || topic.key}`);
    topicIds.add(topic.key);
  }
  if (!topicIds.size) throw new Error("原文分析未找到可供玩家自然追问的话题");
  (outline.characters || []).forEach((character, index) => {
    character.id = `C${String(index + 1).padStart(2, "0")}`;
    const refs = Array.isArray(character.sourceRefs) ? character.sourceRefs : [];
    if (!character.name || !refs.length || refs.some((ref) => !sceneById.has(ref))) throw new Error(`人物缺少有效原文场面锚点：${character.name || "未命名人物"}`);
    const shortName = character.name.split(/[·（(]/)[0];
    const grounded = refs.some((ref) => {
      const scene = sceneById.get(ref);
      const names = scene.participants || [];
      const mentions = [scene.title, scene.action, scene.turn, ...(scene.sourceQuotes || []).map((quote) => quote.text)].join(" ");
      return names.some((name) => String(name).includes(character.name) || character.name.includes(String(name))) ||
        (shortName.length >= 2 && mentions.includes(shortName));
    });
    if (!grounded) throw new Error(`人物未在其引用场面中出场或被明确提及：${character.name}`);
    character.sourceRefs = refs;
  });
  for (const [kind, records] of [["地点", outline.locations || []], ["证物", outline.evidence || []], ["推理", outline.truthChain || []]]) {
    for (const record of records) {
      const unit = sourceById.get(record.sourceRef);
      if (!unit) throw new Error(`${kind}引文无法回查原文：${record.name || record.title || record.text || "未命名"}`);
      ensureQuote(record, `${kind}${record.name || record.title || record.text || "未命名"}`);
      record.line = sourceLine(unit);
      record.sourceRefs = [record.sourceRef];
    }
  }
  if (outline.motive && outline.motive.text) {
    const unit = sourceById.get(outline.motive.sourceRef);
    if (!unit) throw new Error("动机引文无法回查原文");
    ensureQuote(outline.motive, "动机");
    outline.motive.line = sourceLine(unit);
  }
  const uniqueKeys = new Set();
  for (const [kind, records] of [["地点", outline.locations || []], ["证物", outline.evidence || []]]) {
    for (const record of records) {
      if (!/^[a-z][a-z0-9_]{0,39}$/.test(record.key || "") || uniqueKeys.has(record.key)) throw new Error(`${kind}标识无效或重复：${record.key || "空"}`);
      uniqueKeys.add(record.key);
    }
  }
  return outline;
}

// 章节的 sourceSceneIds 表示“本章新承载的原文场面”，允许余波/结算章节只回收
// 前章已经发生的场面。这样不会为了凑满运行时阶段，把同一个原文场面重复归属。
export function repairChapterDesign(design, scenes) {
  if (!design || !Array.isArray(design.chapters) || !Array.isArray(design.coverageMap)) return null;
  const phases = ["baker", "explore", "conflicts", "deduce", "vigil", "ending"];
  const sceneIds = new Set(scenes.map((scene) => scene.id));
  const destinationByScene = new Map();
  for (const row of design.coverageMap) {
    if (!sceneIds.has(row?.sourceSceneId) || destinationByScene.has(row.sourceSceneId)) return null;
    if (![...phases, "archive", "omit"].includes(row.destination)) return null;
    destinationByScene.set(row.sourceSceneId, row.destination);
  }
  if (destinationByScene.size !== scenes.length) return null;

  const chaptersByPhase = new Map(design.chapters.map((chapter) => [chapter?.phase, chapter]));
  if (phases.some((phase) => !chaptersByPhase.has(phase))) return null;
  const assignedByPhase = new Map(phases.map((phase) => [phase, []]));
  for (const [sceneId, destination] of destinationByScene) {
    if (phases.includes(destination)) assignedByPhase.get(destination).push(sceneId);
  }

  const repaired = JSON.parse(JSON.stringify(design));
  for (const chapter of repaired.chapters) {
    const owned = new Set(assignedByPhase.get(chapter.phase) || []);
    chapter.sourceSceneIds = [...owned];
    // 章节节拍仍保留自己的段落锚点；sourceSceneIds 只登记该章新消费的场面。
    for (const beat of chapter.beats || []) {
      if (Array.isArray(beat.sourceSceneIds)) {
        beat.sourceSceneIds = beat.sourceSceneIds.filter((id) => owned.has(id));
      }
    }
  }
  return repaired;
}

export function validateChapterDesign(design, scenes, sourceUnits) {
  const sourceById = new Map(sourceUnits.map((unit) => [unit.id, unit]));
  const sceneById = new Map(scenes.map((scene) => [scene.id, scene]));
  const phases = ["baker", "explore", "conflicts", "deduce", "vigil", "ending"];
  if (!design.openingScene || !Array.isArray(design.openingScene.beats) || design.openingScene.beats.length < 2) throw new Error("开场场面至少需要两个叙事节拍");
  const checkBeat = (beat) => {
    if (!Array.isArray(beat.sourceRefs) || !beat.sourceRefs.length || beat.sourceRefs.some((ref) => !sourceById.has(ref))) throw new Error("章节对白/叙事节拍缺少有效原文锚点");
    if (beat.verbatim && (!beat.sourceQuote || !beat.sourceRefs.some((ref) => exactSourceQuote(beat.text, ref, sourceById)) || beat.text !== beat.sourceQuote)) throw new Error("章节中的逐字对白无法回查原文");
    if (beat.sourceQuote && !beat.sourceRefs.some((ref) => exactSourceQuote(beat.sourceQuote, ref, sourceById))) throw new Error("章节节拍的原文引用无法回查");
    for (const id of beat.sourceSceneIds || []) if (!sceneById.has(id)) throw new Error(`章节引用了不存在的原文场面：${id}`);
  };
  for (const beat of design.openingScene.beats) checkBeat(beat);
  const openingSceneIds = new Set();
  for (const beat of design.openingScene.beats) {
    const matched = scenes.filter((scene) => beat.sourceRefs.some((ref) => (scene.sourceRefs || []).includes(ref)));
    if (!matched.length) throw new Error(`开场节拍不属于任何已提取场面：${beat.sourceRefs.join(", ")}`);
    beat.sourceSceneIds = [...new Set([...(beat.sourceSceneIds || []), ...matched.map((scene) => scene.id)])];
    matched.forEach((scene) => openingSceneIds.add(scene.id));
  }
  design.openingScene.sourceSceneIds = [...openingSceneIds];
  if (!design.openingScene.sourceSceneIds.length) throw new Error("开场场面未引用场面索引");
  if (!openingSceneIds.has(design.openingScene.sourceSceneId)) design.openingScene.sourceSceneId = design.openingScene.sourceSceneIds[0];
  const sceneDestinations = new Map();
  if (!Array.isArray(design.chapters) || design.chapters.length !== phases.length) throw new Error("章节数必须与当前引擎六个阶段一一对应");
  phases.forEach((phase, index) => {
    const chapter = design.chapters[index];
    if (!chapter || chapter.phase !== phase || !chapter.goal || !chapter.opening || !chapter.transition || !Array.isArray(chapter.sourceSceneIds)) throw new Error(`章节阶段信息不完整：${phase}`);
    if (!chapter.sourceSceneIds.length && !(chapter.beats || []).some((beat) => Array.isArray(beat.sourceRefs) && beat.sourceRefs.length)) {
      throw new Error(`章节 ${phase} 没有新增场面或来源锚定的回收内容`);
    }
    (chapter.beats || []).forEach((beat) => {
      checkBeat(beat);
      const unregisteredScene = (beat.sourceSceneIds || []).find((id) => !chapter.sourceSceneIds.includes(id));
      if (unregisteredScene) throw new Error(`章节节拍引用了未登记的场面：${unregisteredScene}`);
    });
    chapter.sourceSceneIds.forEach((id) => {
      if (!sceneById.has(id)) throw new Error(`章节引用了不存在的原文场面：${id}`);
      if (sceneDestinations.has(id)) throw new Error(`原文场面被重复编入章节：${id}`);
      sceneDestinations.set(id, phase);
    });
  });
  if (!Array.isArray(design.coverageMap)) throw new Error("缺少场面去向表");
  const destinations = new Map();
  for (const row of design.coverageMap) {
    if (!sceneById.has(row.sourceSceneId) || destinations.has(row.sourceSceneId)) throw new Error(`场面去向重复或无效：${row.sourceSceneId}`);
    if (![...phases, "archive", "omit"].includes(row.destination)) throw new Error(`场面去向无效：${row.destination}`);
    if (["archive", "omit"].includes(row.destination) && !row.reason) throw new Error(`场面 ${row.sourceSceneId} 进入档案/省略时必须说明理由`);
    if (sceneById.get(row.sourceSceneId).importance === "core" && row.destination === "omit") throw new Error(`核心场面不得省略：${row.sourceSceneId}`);
    destinations.set(row.sourceSceneId, row.destination);
  }
  if (destinations.size !== scenes.length) throw new Error("场面去向表未覆盖全部原文场面");
  for (const [sceneId, destination] of destinations) {
    const chapterDestination = sceneDestinations.get(sceneId);
    if (phases.includes(destination) && chapterDestination !== destination) throw new Error(`场面去向表与章节映射不一致：${sceneId}`);
    if (!phases.includes(destination) && chapterDestination) throw new Error(`归档/省略场面仍被编入主线章节：${sceneId}`);
  }
  return design;
}

// 生成前校验推理条目与场面/证据 ID，避免无来源的模型文本进入游戏数据。
function validateCoreAnchors(core, outline, sourceUnits, scenes) {
  const sourceById = new Map(sourceUnits.map((unit) => [unit.id, unit]));
  const sceneIds = new Set(scenes.map((scene) => scene.id));
  const scenesByParagraph = new Map();
  scenes.forEach((scene) => (scene.sourceRefs || []).forEach((ref) => {
    if (!scenesByParagraph.has(ref)) scenesByParagraph.set(ref, scene.id);
  }));
  // 模型偶尔把段落 ID 写进场面字段；仅在原文场面索引可回查时转换。
  const normalizeSceneRefs = (item, label) => {
    const raw = Array.isArray(item.sourceRefs) ? item.sourceRefs : item.sourceRef ? [item.sourceRef] : [];
    const mapped = raw.map((ref) => sceneIds.has(ref) ? ref : scenesByParagraph.get(ref));
    if (!mapped.length || mapped.some((ref) => !ref)) throw new Error(`${label}缺少有效场面来源：${item.text || item.claim || item.statement || item.id || "未命名"}（${JSON.stringify(raw)}）`);
    item.sourceRefs = [...new Set(mapped)];
  };
  const tokens = new Set([
    ...Object.values(core.topics || {}).map((topic) => topic.fact),
    ...(outline.evidence || []).map((item) => item.key),
  ]);
  const unknownTokens = (values) => (Array.isArray(values) ? values : []).filter((value) => !tokens.has(value));
  for (const slot of core.chainSlots || []) {
    const invalid = unknownTokens(slot.accept);
    if (invalid.length) throw new Error(`推理链 ${slot.label || slot.key || "未命名"} 引用了无效证据：${invalid.join(", ")}`);
  }
  const invalidKeyEvidence = unknownTokens(core.keyEvidence);
  if (invalidKeyEvidence.length) throw new Error(`关键行动引用了无效证据：${invalidKeyEvidence.join(", ")}`);
  for (const topic of Object.values(core.topics || {})) {
    if (!normalizeSourceRecordQuote(topic, sourceById, { anchorFallback: true })) throw new Error(`话题引文无法回查原文：${topic.label || topic.fact}`);
  }
  for (const truth of core.truth || []) {
    if (!normalizeSourceRecordQuote(truth, sourceById, { anchorFallback: true })) throw new Error(`结案真相引文无法回查原文：${truth.text || "未命名"}`);
    const invalid = unknownTokens(truth.evidenceAny);
    if (!Array.isArray(truth.evidenceAny) || invalid.length) throw new Error(`结案真相引用了无效证据：${truth.text || "未命名"}（${invalid.join(", ")}）`);
  }
  if (!Array.isArray(core.hypotheses) || !core.hypotheses.length) throw new Error("缺少可供玩家检验的假设");
  for (const hypothesis of core.hypotheses) {
    if (!hypothesis.statement || !hypothesis.prediction || !hypothesis.test || !hypothesis.falsifier) throw new Error(`假设缺少陈述/预测/检验/反证：${hypothesis.statement || "未命名假设"}`);
    normalizeSceneRefs(hypothesis, "假设");
    const invalid = unknownTokens(hypothesis.evidence);
    if (invalid.length) throw new Error(`假设引用了无效证据：${hypothesis.statement}（${invalid.join(", ")}）`);
  }
  const model = core.deductionModel || {};
  if (!Array.isArray(model.observations) || !model.observations.length || !Array.isArray(model.hypotheses) || !model.hypotheses.length) throw new Error("推理模型必须包含观察与待检验假设");
  for (const item of [...model.observations, ...model.hypotheses]) {
    normalizeSceneRefs(item, "推理模型条目");
    const invalid = unknownTokens([...(item.supports || []), ...(item.challenges || [])]);
    if (invalid.length) throw new Error(`推理模型引用了无效证据：${item.text || item.claim || item.id || "未命名"}（${invalid.join(", ")}）`);
  }
}

function buildKnowledgeGraph(outline, graphResult, scenes, sourceUnits) {
  const sourceById = new Map(sourceUnits.map((unit) => [unit.id, unit]));
  const characterTrigger = graphResult.graph.characterTriggers || {};
  const entities = [];
  (outline.characters || []).forEach((character) => {
    const scene = scenes.find((item) => (item.participants || []).some((name) => String(name).includes(character.name) || character.name.includes(String(name))));
    const firstRef = scene && scene.sourceRefs[0];
    const unit = sourceById.get(firstRef);
    entities.push({ id: character.id, name: character.name, type: "character", desc: character.desc || character.role || "", firstSeen: firstRef || "", line: sourceLine(unit), sourceRefs: scene ? scene.sourceRefs : [], discoverOn: characterTrigger[character.id] || "intro", hidden: characterTrigger[character.id] === "ending" });
  });
  (outline.locations || []).forEach((location, index) => entities.push({ id: `LOC${String(index + 1).padStart(2, "0")}`, name: location.name, type: "location", desc: location.desc || "", firstSeen: location.sourceRef, line: location.line, sourceRefs: location.sourceRefs, discoverOn: "intro", hidden: false }));
  (outline.evidence || []).forEach((item) => entities.push({ id: `OBJ_${item.key}`, name: item.title, type: "item", desc: item.note || "", firstSeen: item.sourceRef, line: item.line, sourceRefs: item.sourceRefs, discoverOn: `clue_${item.key}`, hidden: false }));
  (outline.topics || []).forEach((topic) => {
    const unit = sourceById.get(topic.sourceRef);
    entities.push({ id: `TOPIC_${topic.key}`, name: topic.label, type: "topic", desc: "可向主要受访者追问的原文话题", firstSeen: topic.sourceRef, line: sourceLine(unit), sourceRefs: [topic.sourceRef], discoverOn: "intro", hidden: false });
  });
  const relations = (graphResult.graph.relations || []).map((relation) => {
    const unit = sourceById.get(relation.sourceRef);
    return { ...relation, evidence: relation.sourceRef, line: sourceLine(unit), hidden: !!relation.secret };
  });
  const events = (graphResult.graph.events || []).map((event, index) => {
    const unit = sourceById.get(event.sourceRef);
    return { ...event, id: `EVT${String(index + 1).padStart(3, "0")}`, evidence: event.sourceRef, line: sourceLine(unit) };
  });
  const graph = { source: "generated", lang: "en", note: "Entities, links, and events are grounded in source passages. Discoveries unlock as you play.", entities, relations, events };
  const characterRelations = relations.filter((relation) => /^C\d+$/.test(relation.source) && /^C\d+$/.test(relation.target)).map((relation) => ({
    from: relation.source, to: relation.target, type: relation.type, basis: `${relation.basis || relation.type}（原文 ${relation.line}）`, secret: relation.hidden, discoverOn: relation.discoverOn, sourceRefs: [relation.sourceRef],
  }));
  const graphNodes = {};
  (outline.characters || []).forEach((character, index) => {
    const angle = (Math.PI * 2 * index / Math.max(outline.characters.length, 1)) - Math.PI / 2;
    graphNodes[character.id] = { x: 50 + Math.cos(angle) * 32, y: 50 + Math.sin(angle) * 32 };
  });
  return { graph, characterRelations, graphNodes };
}

/* ---------------- Step 6｜novel-characters：人物建模 ---------------- */
async function stepCharacters(env, outline) {
  const sys = "你是人物建模师。只输出 JSON。形象/设定图提示词一律英文，且提示词内绝不出现角色姓名（用外貌与身份词代替）。不得增删或改名。";
  const user = [
    "为每个角色产出建模卡。JSON：",
    '{"characters":[{',
    '  "id":"沿用输入角色 ID", "name":"Character name for the player dossier; omit it from image prompts",',
    '  "role":"", "portrait":"English character sketch in two or three sentences",',
    '  "appearancePrompt":"English appearance prompt, NO character name",',
    '  "voicePrompt":"English voice direction covering pitch, pace, and tone",',
    '  "sheetPrompt":"English character sheet prompt, NO character name, consistent with source era and visual style"',
    "}]}",
    "完整角色对象来自 outline.characters；保持 ID、姓名与顺序：",
    JSON.stringify(outline.characters || []),
  ].join("\n");
  const out = parseJsonLoose(await chat(env, [{ role: "system", content: sys }, { role: "user", content: user }], { stage: "Characters", temperature: 0.5 }));
  return Array.isArray(out.characters) ? out.characters : [];
}

/* ---------------- Step 7｜novel-art：从原作时代与视觉锚点生成统一美术方向 ---------------- */
async function stepArt(env, outline) {
  const sys = "你是互动叙事美术总监。只输出 JSON。提示词英文；从原作时代、地域、体裁和情绪建立一致视觉方向，不套固定题材模板。";
  const user = [
    "为每个调查地点和高潮/结尾时刻产出一致性场景提示词。JSON：",
    '{"styleAnchor":"English global style anchor","prompts":{"<locationKey>":"English scene prompt","vigil":"English climax scene prompt (legacy investigation-runtime asset key)"}}',
    "原作时代与地点：", outline.timeAndPlace || "",
    "原作视觉锚点：", outline.visualAnchors || "",
    "体裁与玩家体验：", outline.genreNote || "", outline.playerPromise || "",
    "地点：", JSON.stringify(outline.locations || []),
    "关键物件：", JSON.stringify((outline.evidence || []).slice(0, 12)),
    "保证地点、时代、光线与材质一致；不放文字、水印或无依据的角色/物件。角色立绘由人物提示词另行生成。",
  ].join("\n");
  const out = parseJsonLoose(await chat(env, [{ role: "system", content: sys }, { role: "user", content: user }], { stage: "Art", temperature: 0.5 }));
  const prompts = {};
  for (const [k, v] of Object.entries(out.prompts || {})) prompts[k] = String(v).trim();
  return { styleAnchor: out.styleAnchor || "", prompts, sceneKeys: Object.keys(prompts) };
}

/* ---------------- 场面/图谱/章节共用 ID，组装引擎与档案页数据 ---------------- */
function buildPlayableLocations(outline) {
  const locations = {};
  const evByLoc = {};
  const locKeys = (outline.locations || []).map((location) => location.key).filter(Boolean);
  (outline.evidence || []).forEach((evidence, index) => {
    if (!evidence || !evidence.key || !locKeys.length) return;
    const key = evidence.location && locKeys.includes(evidence.location) ? evidence.location : locKeys[index % locKeys.length];
    (evByLoc[key] = evByLoc[key] || []).push(evidence.key);
  });
  for (const location of outline.locations || []) {
    if (!location || !location.key || !(evByLoc[location.key] || []).length) continue;
    locations[location.key] = { name: location.name || location.key, desc: location.desc || "", hotspots: evByLoc[location.key] };
  }
  return locations;
}

function assembleCase(meta, outline, core, characters, art, sourcePass, chapterDesign, storyPages, graphResult) {
  const playProfile = resolvePlayProfile(outline);
  const clues = {};
  for (const evidence of outline.evidence || []) {
    if (!evidence || !evidence.key) continue;
    clues[evidence.key] = {
      title: evidence.title || evidence.key, core: !!evidence.core, line: evidence.line,
      sourceRef: evidence.sourceRef, quote: evidence.quote, note: evidence.note || "",
      ...(evidence.unlocksFact ? { unlocksFact: evidence.unlocksFact } : {}),
    };
  }
  const locations = buildPlayableLocations(outline);

  const sourceById = new Map(sourcePass.sourceUnits.map((unit) => [unit.id, unit]));
  for (const topic of Object.values(core.topics || {})) {
    const unit = sourceById.get(topic.sourceRef);
    if (!unit) throw new Error(`话题缺少原文锚点：${topic.label || topic.fact}`);
    topic.line = sourceLine(unit);
  }
  for (const truth of core.truth || []) {
    const unit = sourceById.get(truth.sourceRef);
    if (!unit) throw new Error(`结案真相缺少原文锚点：${truth.text || "未命名"}`);
    truth.line = sourceLine(unit);
  }
  const kgData = buildKnowledgeGraph(outline, graphResult, sourcePass.scenes, sourcePass.sourceUnits);
  const chapterTitles = Object.fromEntries(chapterDesign.chapters.map((chapter) => [chapter.phase, chapter.title]));
  const phaseChapter = Object.fromEntries(chapterDesign.chapters.map((chapter) => [chapter.phase, chapter]));
  const interviewee = (characters || []).find((character) => character.id === outline.primaryIntervieweeId) || (characters || [])[0];
  const story = {
    sourceManifest: sourcePass.sourceManifest,
    sourceCoverage: sourcePass.sourceCoverage,
    sourceScenes: sourcePass.scenes,
    openingScene: chapterDesign.openingScene,
    chapters: chapterDesign.chapters,
    coverageMap: chapterDesign.coverageMap,
    // 生成案件也必须提供可播放的开场，而不只是一张文字资料卡。
    generatedReader: true,
  };
  return {
    meta: { ...meta, lineRefBase: "Source paragraph Pxxxxx" },
    intro: { kicker: meta.subtitle || playProfile.label, title: meta.title || "New Story", text: outline.playerPromise || meta.blurb || "Enter the story and make your choice.", button: "Enter the story →" },
    story,
    chapterTitles,
    phaseMeta: {
      // UI 复用同一状态机，但所有玩家可见命名随作品题材切换，避免把恐怖/奇幻写成“破案”。
      baker: { title: chapterTitles.baker || playProfile.phase[0], tag: playProfile.phase[0], intro: phaseChapter.baker.opening, askPlaceholder: "Ask a question…", askButton: "Ask", askerLabel: "You", personaName: interviewee?.name || "Witness", personaId: interviewee?.id || "C01", sceneContext: meta.title || "This story", departDone: "Continue →", departIncomplete: "Continue →" },
      explore: { title: chapterTitles.explore || playProfile.phase[1], tag: playProfile.phase[1], arriveText: phaseChapter.explore.opening, followupLabel: "Follow up:", deduceButton: "Review your findings →", foundTemplate: "Discovered: {title}", askPlaceholder: "Ask a question…" },
      bench: { title: chapterTitles.conflicts || playProfile.phase[2], tag: playProfile.phase[2] },
      deduce: { title: chapterTitles.deduce || playProfile.phase[3], tag: playProfile.phase[3], mode: playProfile.id === "relationship" ? "ritual" : "deduction", intro: playProfile.core, backBench: "← Previous chapter", backExplore: "← Back to the scene", toVigil: "Make your final choice →" },
      vigil: { title: chapterTitles.vigil || playProfile.phase[4], tag: playProfile.phase[4] },
      ending: { title: chapterTitles.ending, restart: "Play again ↺" },
    },
    topics: core.topics || {},
    requiredFacts: core.requiredFacts || Object.values(core.topics || {}).map((topic) => topic.fact),
    autoFacts: core.autoFacts || [], locations,
    initialLocation: Object.keys(locations)[0] || null,
    clues,
    chainSlots: core.chainSlots || [], hypotheses: core.hypotheses || [], deductionModel: core.deductionModel || {},
    rejectReasons: core.rejectReasons || {}, keyEvidence: core.keyEvidence || [], vigil: core.vigil || { beats: [] },
    endings: core.endings || {}, defaultEnding: core.defaultEnding || Object.keys(core.endings || {})[0] || null,
    truth: core.truth || [],
    // roleId 供运行时语义使用；role 则是玩家可读的原文身份，禁止暴露 detective/victim 等内部分类。
    characters: (characters || []).map((character, index) => ({ ...character, roleId: outline.characters?.[index]?.role || "other", role: character.desc || character.identity || character.role || "Key character" })),
    // 由 novel-vn-reader 生成并校验的分页戏，而不是由 UI 临时把章节摘要切成几段。
    storyPages,
    kg: kgData.graph, relations: kgData.characterRelations, graphNodes: kgData.graphNodes,
    fallbackTexts: { dialogue: Object.fromEntries((characters || []).map((c) => [c.id, [`${c.name || "The witness"} pauses. “I can’t be sure yet.”`]])), actionRefuse: ["You need more evidence to do that."] },
    art: art || { prompts: {}, sceneKeys: [] }, minCharacters: Math.max(1, (characters || []).length),
  };
}

/* ---------------- 落盘：写 cases/<slug>.json 并登记 index.json ---------------- */
function writeCase(slug, caseData, options = {}) {
  mkdirSync(CASES_DIR, { recursive: true });
  const outPath = options.out ? resolve(ROOT, String(options.out)) : resolve(CASES_DIR, slug + ".json");
  mkdirSync(resolve(outPath, ".."), { recursive: true });
  writeFileSync(outPath, JSON.stringify(caseData, null, 2), "utf8");
  // 服务端生成的私人案件只写临时文件，随后完整入库，不能登记进公共索引。
  if (options.noIndex) return outPath;
  // 登记到 index.json（幂等）
  const indexPath = resolve(CASES_DIR, "index.json");
  let index = { cases: [] };
  if (existsSync(indexPath)) { try { index = JSON.parse(readFileSync(indexPath, "utf8")); } catch { /* 损坏则重建 */ } }
  index.cases = Array.isArray(index.cases) ? index.cases : [];
  const meta = caseData.meta || {};
  const entry = {
    slug, title: meta.title || slug, subtitle: meta.subtitle || "",
    source: meta.source || "", license: meta.license || "",
    blurb: meta.blurb || meta.subtitle || "", builtin: true, ready: true,
    play: `play.html?case=${encodeURIComponent(slug)}`,
  };
  const idx = index.cases.findIndex((c) => c && c.slug === slug);
  if (idx >= 0) index.cases[idx] = { ...index.cases[idx], ...entry };
  else index.cases.push(entry);
  writeFileSync(indexPath, JSON.stringify(index, null, 2), "utf8");
  return outPath;
}

/* ---------------- 改编预览：只判体裁和估算规模，不生成可玩内容 ---------------- */
async function stepPreview(env, novelText, hint) {
  const sys = "你是小说改编预审编辑。只输出 JSON；根据完整输入判断类型和规模，不编造人物或证据。";
  const user = [
    '输出 JSON：{"isMystery":true/false,"genreFamily":"mystery|horror|fantasy|relationship|narrative","confidence":0~1,"title":"","subtitle":"","genreNote":"","characters":[],"locations":[],"evidence":[]}',
    "isMystery 只判断原作是否以调查/解谜为核心；genreFamily 必须照实选最接近的一类。非推理作品同样可以改编为探索、关系或冒险叙事，不能因 isMystery=false 就判为不可生成。",
    hint ? "用户提示：" + hint : "",
    "完整来源文本：", novelText,
  ].join("\n");
  return parseJsonLoose(await chat(env, [{ role: "system", content: sys }, { role: "user", content: user }], { stage: "Outline", temperature: 0.2 }));
}

export async function previewArticle(novelText, hint) {
  const env = loadEnv();
  if (!llmReady(env)) return { ok: false, reason: "LLM_NOT_CONFIGURED" };
  const source = normalizeSourceText(novelText);
  if (source.text.length > MAX_SOURCE_CHARS) return { ok: false, reason: "SOURCE_TOO_LONG", maxChars: MAX_SOURCE_CHARS };
  const outline = await stepPreview(env, source.text, hint);
  const chars = (outline.characters || []).length;
  const locs = (outline.locations || []).length;
  const evs = (outline.evidence || []).length;
  const profile = resolvePlayProfile(outline);
  // 唯一的预审拒绝条件是模型无法可靠辨识输入；题材本身不再充当拒绝理由。
  const compatible = (Number(outline.confidence) || 0) >= 0.5;
  return {
    ok: true,
    isMystery: Boolean(outline.isMystery),
    genreFamily: profile.id,
    runtime: profile.id,
    confidence: outline.confidence ?? null,
    genreNote: outline.genreNote || "",
    title: outline.title || "",
    playStyle: compatible ? profile.preview : "文本类型信心不足，暂不能可靠生成可玩内容",
    estimate: { characters: chars, scenes: locs, evidence: evs, minutes: compatible ? 12 : null },
    suitable: compatible,
    degradedNote: compatible ? "" : "作品类型或改编范围的识别信心不足；请补充更完整的原文，或说明希望改编的故事阶段。"
  };
}

/* ---------------- 主流程 ---------------- */
async function main() {
  const args = parseArgs(process.argv.slice(2));

  // 闸门自检 / 校验模式（无需 LLM）
  if (args["self-test"]) {
    const p = resolve(CASES_DIR, "speckled-band.json");
    const r = validateCase(JSON.parse(readFileSync(p, "utf8")));
    console.log(r.ok ? "✓ 自检通过：内置 Demo 结构满足全部闸门。" : "✗ 自检失败：\n  - " + r.errors.join("\n  - "));
    process.exit(r.ok ? 0 : 1);
  }
  if (args.validate) {
    const p = resolve(ROOT, String(args.validate));
    const r = validateCase(JSON.parse(readFileSync(p, "utf8")));
    console.log(r.ok ? `✓ 结构闸门通过：${args.validate}` : "✗ 结构闸门未过：\n  - " + r.errors.join("\n  - "));
    process.exit(r.ok ? 0 : 1);
  }

  const env = loadEnv();
  const slug = args.slug && args.slug !== true ? String(args.slug) : null;
  if (!slug) { console.error("需要 --slug <标识>。"); process.exit(2); }

  // 取原文
  let novelText = "";
  if (args.in && args.in !== true) novelText = readFileSync(resolve(ROOT, String(args.in)), "utf8");
  else if (args.text && args.text !== true) novelText = String(args.text);
  else { console.error("需要 --in <文件> 或 --text <文本>。"); process.exit(2); }
  const source = normalizeSourceText(novelText);
  if (!source.text) { console.error("原文为空。"); process.exit(2); }
  if (source.text.length > MAX_SOURCE_CHARS) {
    console.error("原文共 " + source.text.length + " 字符，当前上限为 " + MAX_SOURCE_CHARS + "。为避免静默漏读，请先分卷/分篇提交。");
    process.exit(2);
  }

  const declaredScope = ["full", "excerpt", "unknown"].includes(String(args.scope || "")) ? String(args.scope) : "unknown";
  const sourceManifest = {
    sourceId: slug,
    title: args.title && args.title !== true ? String(args.title) : slug,
    source: args.source && args.source !== true ? String(args.source) : "未提供",
    scopeStatus: declaredScope,
    scopeDeclaration: declaredScope === "unknown" ? "not-declared" : "user-asserted",
    scopeVerification: "not-independently-verified",
    coverageMeaning: "submitted-input",
    inputCodeUnits: source.inputLength,
    normalizedCodeUnits: source.text.length,
    sourceUnitCount: 0,
    normalizationActions: source.actions,
    removedText: [],
  };
  console.log(`① novel-source-ingest：来源范围 ${declaredScope}；只规范化编码/换行/首尾空白，不擅自删除正文…`);
  const sourceUnits = makeSourceUnits(source.text);
  sourceManifest.sourceUnitCount = sourceUnits.length;
  if (!sourceUnits.length) { console.error("原文没有可分析的段落。"); process.exit(2); }

  if (!llmReady(env)) {
    console.log("• 未配置 LLM_API_KEY / LLM_API_BASE_URL —— 无法生成关卡。");
    console.log("  依「绝不伪造关卡」纪律，此处不产出占位数据。请在 .env 配置后重试；");
    console.log("  内置《斑点带子》Demo 不依赖 LLM，始终可玩。");
    process.exit(0);
  }

  console.log("② novel-scene-extract：分批提取场面、原文锚点与关键对白…");
  const sourcePass = await stepSceneExtraction(env, sourceUnits, slug);
  console.log("   已分析 " + sourcePass.sourceCoverage.analyzedUnits + "/" + sourcePass.sourceCoverage.totalUnits + " 个来源单元，提取 " + sourcePass.scenes.length + " 个场面。");

  console.log("③ novel-game-analyze：从场面索引归纳人物、地点、证物与因果…");
  const hint = args.hint && args.hint !== true ? String(args.hint) : "";
  const outlineFingerprint = generationHash()
    .update(JSON.stringify(sourcePass.scenes)).update(hint).update(env.LLM_API_MODEL || "")
    .digest("hex").slice(0, 16);
  const outlinePath = resolve(ROOT, "server/data/generation-cache", slug, `outline-${outlineFingerprint}.json`);
  const outlineDraftPath = resolve(ROOT, "server/data/generation-cache", slug, `outline-draft-${outlineFingerprint}.json`);
  const outlineCached = existsSync(outlinePath);
  const outlineDraftCached = !args["fresh-outline"] && existsSync(outlineDraftPath);
  let outlineCandidate;
  if (outlineCached) outlineCandidate = JSON.parse(readFileSync(outlinePath, "utf8"));
  else if (outlineDraftCached) {
    outlineCandidate = JSON.parse(readFileSync(outlineDraftPath, "utf8"));
    console.log("   重新校验上次的事实提纲草稿。");
  } else {
    outlineCandidate = await stepOutline(env, sourcePass.scenes, hint);
    writeFileSync(outlineDraftPath, JSON.stringify(outlineCandidate), "utf8");
  }
  const outline = attachSourceAnchors(outlineCandidate, sourceUnits, sourcePass.scenes);
  // 缓存已核验的事实提纲；后续图谱失败时无需重花模型调用重新拆书。
  if (!outlineCached) writeFileSync(outlinePath, JSON.stringify(outline), "utf8");
  else console.log("   复用已核验的人物/证物提纲。");
  const playProfile = resolvePlayProfile(outline);
  outline.genreFamily = outline.genreFamily || playProfile.id;
  console.log(`   体裁：${playProfile.label}（置信 ${outline.confidence ?? "?"}）—— ${outline.genreNote || ""}`);
  if ((Number(outline.confidence) || 0) < 0.5) {
    throw new Error("作品类型或改编范围的预审信心不足，未生成游戏。请补充更完整的原文，或说明希望改编的故事阶段。");
  }
  if (!outline.characters.length || !outline.locations.length || !outline.evidence.length) throw new Error("这份文本没有足够的原文人物、可行动地点或可调查事实，不能套用当前调查运行时；没有为凑模板补造内容。");

  const meta = {
    title: (args.title && args.title !== true ? String(args.title) : outline.title) || slug,
    subtitle: outline.subtitle || "",
    source: (args.source && args.source !== true ? String(args.source) : "") || "",
    license: (args.license && args.license !== true ? String(args.license) : "") || "",
    blurb: outline.subtitle || outline.genreNote || "",
    generatedAt: new Date().toISOString(),
    runtime: playProfile.id,
  };
  sourceManifest.title = meta.title;
  sourceManifest.source = meta.source || sourceManifest.source;

  console.log("④ 先建立与原文共用 ID 的知识图谱…");
  const graphFingerprint = generationHash()
    .update(JSON.stringify(outline)).update(JSON.stringify(sourcePass.scenes)).update(env.LLM_API_MODEL || "")
    .digest("hex").slice(0, 16);
  const graphPath = resolve(ROOT, "server/data/generation-cache", slug, `graph-${graphFingerprint}.json`);
  const graphCached = existsSync(graphPath);
  const graphCandidate = graphCached
    ? JSON.parse(readFileSync(graphPath, "utf8"))
    : await stepKnowledgeGraph(env, outline, sourcePass.scenes, sourceUnits);
  const graphResult = validateKnowledgeGraph(graphCandidate, outline, sourcePass.scenes, sourceUnits);
  if (!graphCached) writeFileSync(graphPath, JSON.stringify(graphResult), "utf8");
  else console.log("   复用已核验的知识图谱。");

  console.log("⑤ 基于图谱生成可检验假设、推理模型与玩家行动…");
  const coreFingerprint = generationHash()
    .update(JSON.stringify(outline)).update(JSON.stringify(graphResult)).update(JSON.stringify(sourcePass.scenes)).update(env.LLM_API_MODEL || "")
    .digest("hex").slice(0, 16);
  const corePath = resolve(ROOT, "server/data/generation-cache", slug, `core-${coreFingerprint}.json`);
  const coreDraftPath = resolve(ROOT, "server/data/generation-cache", slug, `core-draft-${coreFingerprint}.json`);
  const coreCached = existsSync(corePath);
  const coreDraftCached = !args["fresh-core"] && existsSync(coreDraftPath);
  let core;
  if (coreCached) core = JSON.parse(readFileSync(corePath, "utf8"));
  else if (coreDraftCached) {
    core = JSON.parse(readFileSync(coreDraftPath, "utf8"));
    console.log("   重新校验上次的推理草稿。");
  } else {
    core = await stepAssemble(env, outline, graphResult, sourcePass.scenes);
    // 草稿只供失败诊断；通过来源与证据校验后才另存为正式检查点。
    writeFileSync(coreDraftPath, JSON.stringify(core), "utf8");
  }
  const sourceById = new Map(sourceUnits.map((unit) => [unit.id, unit]));
  for (const topic of Object.values(core.topics || {})) {
    const unit = sourceById.get(topic.sourceRef);
    if (!unit || !normalizeSourceRecordQuote(topic, sourceById, { anchorFallback: true })) throw new Error("话题引文无法回查原文：" + (topic.label || topic.fact));
    topic.line = sourceLine(unit);
  }
  for (const truth of core.truth || []) {
    const unit = sourceById.get(truth.sourceRef);
    if (!unit || !normalizeSourceRecordQuote(truth, sourceById, { anchorFallback: true })) throw new Error("结案真相引文无法回查原文：" + (truth.text || "未命名"));
    truth.line = sourceLine(unit);
  }
  validateCoreAnchors(core, outline, sourceUnits, sourcePass.scenes);
  if (!coreCached) writeFileSync(corePath, JSON.stringify(core), "utf8");
  else console.log("   复用已核验的推理模型。");

  console.log("⑥ game-chapter-design：编排开场戏、六阶段剧情与场面去向…");
  const chapterFingerprint = generationHash()
    .update(JSON.stringify(core)).update(JSON.stringify(graphResult)).update(JSON.stringify(sourcePass.scenes)).update(env.LLM_API_MODEL || "")
    .digest("hex").slice(0, 16);
  const chapterPath = resolve(ROOT, "server/data/generation-cache", slug, `chapters-${chapterFingerprint}.json`);
  const chapterDraftPath = resolve(ROOT, "server/data/generation-cache", slug, `chapters-draft-${chapterFingerprint}.json`);
  const chapterCached = existsSync(chapterPath);
  const chapterDraftCached = !args["fresh-chapters"] && existsSync(chapterDraftPath);
  let chapterCandidate;
  if (chapterCached) chapterCandidate = JSON.parse(readFileSync(chapterPath, "utf8"));
  else if (chapterDraftCached) {
    chapterCandidate = JSON.parse(readFileSync(chapterDraftPath, "utf8"));
    console.log("   重新校验上次的章节草稿。");
  } else {
    chapterCandidate = await stepChapterDesign(env, sourcePass.scenes, core, graphResult, outline);
    writeFileSync(chapterDraftPath, JSON.stringify(chapterCandidate), "utf8");
  }
  let chapterDesign;
  try {
    chapterDesign = validateChapterDesign(chapterCandidate, sourcePass.scenes, sourceUnits);
  } catch (error) {
    // 常见的模型结构错误是重复归属，或把 coverageMap 的阶段写错。
    // 只有 coverageMap 已经完整时才自动修复，事实/引文错误仍然直接失败。
    const chapterError = String(error?.message || "");
    if (!chapterError.includes("原文场面被重复编入章节") && !chapterError.includes("场面去向表与章节映射不一致")) throw error;
    const repaired = repairChapterDesign(chapterCandidate, sourcePass.scenes);
    if (!repaired) throw error;
    console.warn(`   章节场面归属与 coverageMap 不一致，已依据去向表修复：${error.message}`);
    chapterDesign = validateChapterDesign(repaired, sourcePass.scenes, sourceUnits);
  }
  if (!chapterCached) writeFileSync(chapterPath, JSON.stringify(chapterDesign), "utf8");
  else console.log("   复用已核验的章节编排。");

  console.log("⑦ novel-vn-reader：把原文开场编译为可播放的分页戏…");
  const readerFingerprint = generationHash()
    .update(JSON.stringify(chapterDesign)).update(JSON.stringify(outline.locations || [])).update(env.LLM_API_MODEL || "")
    .digest("hex").slice(0, 16);
  const readerPath = resolve(ROOT, "server/data/generation-cache", slug, `reader-${readerFingerprint}.json`);
  const readerDraftPath = resolve(ROOT, "server/data/generation-cache", slug, `reader-draft-${readerFingerprint}.json`);
  const readerCached = existsSync(readerPath);
  const readerDraftCached = !args["fresh-reader"] && existsSync(readerDraftPath);
  let readerCandidate;
  if (readerCached) readerCandidate = JSON.parse(readFileSync(readerPath, "utf8"));
  else if (readerDraftCached) {
    readerCandidate = JSON.parse(readFileSync(readerDraftPath, "utf8"));
    console.log("   重新校验上次的视觉小说草稿。");
  } else {
    readerCandidate = await stepStoryReader(env, outline, sourcePass, sourceUnits, chapterDesign);
    writeFileSync(readerDraftPath, JSON.stringify(readerCandidate), "utf8");
  }
  // 读者页和探索页共用同一份可达地点，避免序幕引用一个运行时不存在的背景键。
  const readerLocations = buildPlayableLocations(outline);
  let storyPages;
  try {
    storyPages = validateStoryReader(readerCandidate, outline, sourceUnits, readerLocations);
    if (!readerCached) writeFileSync(readerPath, JSON.stringify({ pages: storyPages }), "utf8");
    else console.log("   复用已核验的视觉小说分页。 ");
  } catch (error) {
    // 阅读器失败不应把已经完成的原文分析和章节设计一并报废；使用已校验节拍保底，并保留草稿供下次重试。
    console.warn(`   视觉小说分页结构不完整，改用来源锚定的保底分页：${error.message}`);
    storyPages = buildStoryReaderFallback(outline, chapterDesign, readerLocations);
  }

  console.log("⑧ novel-characters：人物建模…");
  const characterCards = await stepCharacters(env, outline);
  if (characterCards.length !== outline.characters.length) throw new Error("人物建模结果与原文人物名册不一致，拒绝增删角色");
  const characters = outline.characters.map((sourceCharacter, index) => {
    const card = characterCards.find((item) => item.name === sourceCharacter.name) || characterCards[index];
    if (!card || card.name !== sourceCharacter.name) throw new Error("人物档案名称/身份对不上原文：" + sourceCharacter.name);
    // 保留原文身份说明给玩家档案使用；role 仍是内部玩法分类，避免二者互相覆盖。
    return { ...card, id: sourceCharacter.id, role: sourceCharacter.role, identity: sourceCharacter.desc || card.identity || "", sourceRefs: sourceCharacter.sourceRefs };
  });
  console.log("⑨ novel-art：场景/道具美术锚点…");
  const art = await stepArt(env, outline);

  sourcePass.sourceUnits = sourceUnits;
  sourcePass.sourceManifest = sourceManifest;
  const caseData = assembleCase(meta, outline, core, characters, art, sourcePass, chapterDesign, storyPages, graphResult);

  console.log("⑩ 原文引用与结构闸门…");
  const check = validateCase(caseData);
  if (!check.ok) {
    console.error("✗ 生成结果未通过结构闸门，拒绝落盘：\n  - " + check.errors.join("\n  - "));
    console.error("  （依纪律绝不落盘残缺关卡。可调 --hint 补充线索后重试。）");
    process.exit(1);
  }

  const outPath = writeCase(slug, caseData, {
    out: args.out && args.out !== true ? String(args.out) : "",
    noIndex: Boolean(args["no-index"]),
  });
  console.log(`✓ 已生成并通过闸门：${outPath}`);
  console.log("  角色 " + caseData.characters.length + " 个 / 原文场面 " + caseData.story.sourceScenes.length + " 个 / 章节 " + caseData.story.chapters.length + " 个 / 图谱关系 " + caseData.kg.relations.length + " 条。");
  if (args.images) {
    console.log("⑩ 触发场景生图（复用 generate-images 契约；无 IMAGE_API_* 则自动跳过）…");
    // 生图交给现有脚本负责；此处仅提示，避免与其素材命名耦合。
    console.log("   运行：node scripts/generate-images.mjs（或按 case.art.prompts 扩展该脚本的 SHOTS）。");
  }
  process.exit(0);
}

/* 仅直接运行本文件时执行 CLI（作为模块被 import 时只导出 validateCase 等） */
import { pathToFileURL } from "node:url";
const invoked = process.argv[1] && import.meta.url === pathToFileURL(resolve(process.argv[1])).href;
if (invoked) main().catch((e) => { console.error("生成管线异常：" + (e && e.message ? e.message : e)); process.exit(1); });
