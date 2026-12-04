/* game-core.js — 悬疑推理游戏 · 确定性规则核（内容无关的通用引擎）
 * 白盒验证与 UI 共用同一份逻辑，无随机、无网络、无框架。
 * 浏览器播放器、服务端精选案件接口和 Node 测试共用本文件。
 * 通过 module.exports 和 globalThis.GameCore 保留两种运行环境的入口。
 *
 * 内容化：本文件不再内嵌任何《斑点带子》字面量。全部题材数据（话题/地点/线索/
 * 推理链/结局/真相…）由 caseData 注入，见 createEngine(caseData)。一份 caseData =
 * 一款游戏；引擎只提供“规则”，不提供“内容”。
 *
 * 分层可见性：核内保留全部真相，UI 只读取本核暴露的方法结果；白天阶段的任何面向
 * 玩家文案都不得直书结局意象（该约束由 UI 层遵守，核内 label 仅供裁决/报告）。
 */
(function (root) {
  "use strict";

  /**
   * 依据一份 caseData 构造一个规则引擎实例。
   * 返回的 API 形状与旧版 SpeckledCore 完全一致，UI/白盒无需感知内容来源。
   *
   * caseData 结构（见 cases/*.js / cases/*.json）：
   *   meta          : { title, subtitle, source, sourceUrl, license, lineRefBase }
   *   topics        : { <id>: { fact, label, line } }              贝克街问询话题
   *   requiredFacts : [factId...]                                   问询完成所需事实
   *   autoFacts     : [factId...]                                   进入探索时自动获得的事实
   *   locations     : { <id>: { name, hotspots:[clueId...] } }      探索地点→热点
   *   initialLocation: locationId
   *   clues         : { <id>: { title, core, line, note, unlocksFact? } }
   *   chainSlots    : [ { key, label, accept:[evidenceId...] } ]    推理或仪式条件槽位
   *   rejectReasons : { <evidenceId>: reason }                      误放某槽的驳回说明
   *   keyEvidence   : [evidenceId...]                               夜间关键动作的知识门控集
   *   vigil         : { beats:[ { beat, auto?, choices?, next?, gate?, transitions } ] }
   *   endings       : { <id>: { type, title, restore } }
   *   defaultEnding : endingId                                      报告兜底
   *   truth         : [ { text, line, evidenceAny:[evidenceId...] } ]
   */
  function createEngine(caseData) {
    if (!caseData || typeof caseData !== "object") {
      throw new Error("CreateEngine needs a caseData.");
    }
    var TOPICS = caseData.topics || {};
    var LOCATIONS = caseData.locations || {};
    var CLUES = caseData.clues || {};
    var CHAIN_SLOTS = caseData.chainSlots || [];
    var REJECT_REASON = caseData.rejectReasons || {};
    var KEY_EVIDENCE = caseData.keyEvidence || [];
    var ENDINGS = caseData.endings || {};
    var REQUIRED_FACTS = caseData.requiredFacts || [];
    var AUTO_FACTS = caseData.autoFacts || [];
    var INITIAL_LOCATION = caseData.initialLocation ||
      (LOCATIONS && Object.keys(LOCATIONS)[0]) || null;
    var VIGIL = (caseData.vigil && Array.isArray(caseData.vigil.beats))
      ? caseData.vigil.beats : [];
    var DEFAULT_ENDING = caseData.defaultEnding ||
      (ENDINGS && Object.keys(ENDINGS)[0]) || null;
    var TRUTH = caseData.truth || [];
    var DECISION_POINTS = caseData.decisionPoints || [];
    var ARCHETYPES = caseData.archetypes || [];
    var KNOWLEDGE_CARDS = caseData.knowledgeCards || [];
    var EVASIONS = caseData.evasions || [];
    var CASE_ACCUSATION = caseData.accusation || null;
    var KG_DATA = caseData.kg || null;
    var REL_CAP = 2, REL_RANGE = 5; // 关系单步上限/数值边界（prompt §5：禁止一次 trust+50）

    var SLOT_COUNT = CHAIN_SLOTS.length;

    function beatConfig(beat) {
      for (var i = 0; i < VIGIL.length; i++) if (VIGIL[i].beat === beat) return VIGIL[i];
      return null;
    }
    // ---- 状态 ----
    function createInitialState() {
      var chain = [];
      for (var i = 0; i < SLOT_COUNT; i++) chain.push(null);
      return {
        phase: "intro",          // intro | explore | deduce | vigil | ending
        accused: null,          // 已指认的人物 ID，供结算和刷新续玩使用
        facts: [],               // 通过问询/事件/知识卡/解锁获得的事实
        clues: [],               // 通过勘察热点获得的线索
        clueRecords: {},          // 线索发现记录：{ clueId: { location, phase } }
        location: INITIAL_LOCATION,
        chain: chain,
        chainVerdict: null,      // { ok, slots:[{ok,reason,evidence}] }
        chainSubmitted: false,
        vigilBeat: 0,            // 0 未入夜；1..LAST_BEAT
        endingId: null,
        flags: [],               // 世界状态旗标（决策效果）
        choices: [],             // ChoiceRecord：{event, option, dimensions, at}
        decided: {},             // 决策事件 id → option id（防止重复决策）
        relationships: { C01: { trust: 0, suspicion: 0 } },
        discoveredKG: [] // 运行时浮动值（来自 worldpack 初始值）
      };
    }

    // ---- 决策事件（Narrative Interruption 的 decisionPoint）----
    function whenMatches(when, state) {
      if (!when) return true;
      if (when.phase && state.phase !== when.phase) return false;
      if (when.require === "bakerDone" && !bakerDone(state)) return false;
      if (when.afterClue && state.clues.indexOf(when.afterClue) < 0) return false;
      // afterClues=全部命中才触发（AND）；afterAnyClues=任一命中即触发（OR），用于“对某主体有任何发现”类门控
      if (Array.isArray(when.afterClues) && when.afterClues.some(function (clue) {
        return state.clues.indexOf(clue) < 0;
      })) return false;
      if (Array.isArray(when.afterAnyClues) && !when.afterAnyClues.some(function (clue) {
        return state.clues.indexOf(clue) >= 0;
      })) return false;
      if (Array.isArray(when.afterFacts) && when.afterFacts.some(function (fact) {
        return state.facts.indexOf(fact) < 0;
      })) return false;
      return true;
    }
    function pendingDecision(state) {
      for (var i = 0; i < DECISION_POINTS.length; i++) {
        var p = DECISION_POINTS[i];
        if (state.decided[p.id]) continue;
        if (whenMatches(p.when, state)) return p;
      }
      return null;
    }
    function clampRel(v) { return Math.max(-REL_RANGE, Math.min(REL_RANGE, v)); }
    function decide(state, pointId, optionId) {
      var p = null, i;
      for (i = 0; i < DECISION_POINTS.length; i++) if (DECISION_POINTS[i].id === pointId) p = DECISION_POINTS[i];
      if (!p) return { ok: false, reason: "No such decision-making event" };
      if (state.decided[pointId]) return { ok: false, reason: "The decision is taken." };
      var opt = null;
      for (i = 0; i < p.options.length; i++) if (p.options[i].id === optionId) opt = p.options[i];
      if (!opt) return { ok: false, reason: "No such option" };
      state.decided[pointId] = optionId;
      (opt.effects.flags || []).forEach(function (f) {
        if (state.flags.indexOf(f) < 0) state.flags.push(f);
      });
      (opt.effects.facts || []).forEach(function (f) {
        if (state.facts.indexOf(f) < 0) state.facts.push(f);
      });
      (opt.effects.relationships || []).forEach(function (r) {
        var d = Math.max(-REL_CAP, Math.min(REL_CAP, r.delta)); // 不变量：单步限幅
        var who = state.relationships[r.who] = state.relationships[r.who] || {};
        who[r.attr] = clampRel((who[r.attr] || 0) + d);
      });
      state.choices.push({ event: pointId, option: optionId, dimensions: opt.dimensions, at: state.phase, reason: opt.line });
      return { ok: true, line: opt.line, effects: opt.effects };
    }

    // ---- 知识卡（知乎知识 → 游戏能力）----
    function applyKnowledge(state, cardId) {
      for (var i = 0; i < KNOWLEDGE_CARDS.length; i++) {
        var kc = KNOWLEDGE_CARDS[i];
        if (kc.id !== cardId) continue;
        var fid = kc.appliesTo.grantFact;
        var first = state.facts.indexOf(fid) < 0;
        if (first) state.facts.push(fid);
        return { ok: true, first: first, fact: fid, label: kc.appliesTo.factLabel, card: kc.card };
      }
      return { ok: false, reason: "No such knowledge card" };
    }

    // ---- 存档（服务端 + 本地；serialize 为纯数据快照）----
    function serialize(state) {
      return JSON.parse(JSON.stringify({
        version: 2, phase: state.phase, facts: state.facts, clues: state.clues, clueRecords: state.clueRecords,
        location: state.location, chain: state.chain, chainVerdict: state.chainVerdict,
        chainSubmitted: state.chainSubmitted, vigilBeat: state.vigilBeat,
        endingId: state.endingId, accused: state.accused, flags: state.flags, choices: state.choices,
        decided: state.decided, relationships: state.relationships, discoveredKG: state.discoveredKG
      }));
    }
    function hydrate(data) {
      if (!data || data.version !== 2) return null;
      var s = createInitialState();
      ["phase", "facts", "clues", "clueRecords", "location", "chain", "chainVerdict", "chainSubmitted",
        "vigilBeat", "endingId", "accused", "flags", "choices", "decided", "relationships", "discoveredKG"]
        .forEach(function (k) { if (data[k] !== undefined) s[k] = data[k]; });
      // 旧浏览器存档只把指认写进选择记录，从最后一次有效指认恢复结果。
      if (data.accused === undefined && CASE_ACCUSATION && Array.isArray(s.choices)) {
        var record = s.choices.findLast(function (choice) {
          return choice?.event === "accusation" && (CASE_ACCUSATION.options || []).some(function (option) {
            return option.id === choice.option;
          });
        });
        if (record) s.accused = record.option;
      }
      if (!s.clueRecords || typeof s.clueRecords !== "object") s.clueRecords = {};
      if (LOCATIONS[s.location] == null) s.location = INITIAL_LOCATION;
      while (s.chain.length < SLOT_COUNT) s.chain.push(null);
      return s;
    }

    // ---- 人格画像（纯规则引擎：同一选择序列永远同一画像，不用 LLM）----
    function computeArchetype(state, archetypes) {
      var list = archetypes || ARCHETYPES;
      var scored = list.map(function (a, idx) {
        var score = 0;
        (state.choices || []).forEach(function (c) {
          (c.dimensions || []).forEach(function (d) {
            score += a.affinity[d.side] || 0;
          });
        });
        if (state.endingId && a.endingAffinity) score += a.endingAffinity[state.endingId] || 0;
        return { id: a.id, name: a.name, tagline: a.tagline, score: score, order: idx };
      }).sort(function (x, y) { return y.score - x.score || x.order - y.order; }); // 平分按预置顺序，确定性
      return { top: scored[0], ranked: scored };
    }

    function has(state, id) {
      return state.facts.indexOf(id) >= 0 || state.clues.indexOf(id) >= 0;
    }
    function hasKey(state) {
      return KEY_EVIDENCE.every(function (k) { return has(state, k); });
    }

    // ---- 动作（原地改 state 并返回结果对象，供 UI/白盒共用）----
    function askTopic(state, topic) {
      var t = TOPICS[topic];
      if (!t) return { ok: false, reason: "No such topic" };
      // 剧本杀回避规则：话题被秘密把守且依据不足 → 得到回避说辞（不授事实）；依据在手 → 戳穿并授事实
      var ev = null;
      (EVASIONS || []).forEach(function (e) {
        if (e.topic !== topic) return;
        var has = (e.requireClues || []).every(function (c) { return state.clues.indexOf(c) >= 0; });
        if (!has) ev = { evaded: true, text: e.evadeText };
        else if (!state.decided["ev_" + topic]) {
          state.decided["ev_" + topic] = "truth";
          (e.effects || []).forEach(function (f) { if (state.flags.indexOf(f) < 0) state.flags.push(f); });
          state.choices.push({ event: "evasion:" + topic, option: "truth", dimensions: e.dimensions || [], at: state.phase });
          ev = { truth: true, text: e.truthText };
        }
      });
      // 回避：授表面事实（否则死锁），但真话版本只有持依据再问才解锁
      var first = state.facts.indexOf(t.fact) < 0;
      if (state.facts.indexOf(t.fact) < 0) state.facts.push(t.fact);
      discoverKG(state, "topic_" + topic);
      var out = { ok: true, fact: t.fact, label: t.label, line: t.line };
      if (ev && ev.truth) { out.truthText = ev.text; out.first = first; }
      else if (ev && ev.evaded) { out.evaded = true; out.text = ev.text; }
      return out;
    }

    // 演绎追问等 UI 场景直接授予事实（幂等；first=是否首次获得）
    function grantFact(state, id) {
      if (!id || state.facts.indexOf(id) >= 0) return { ok: false, first: false };
      state.facts.push(id);
      return { ok: true, first: true };
    }

    // ---- 指认（剧本杀投凶）：谁 + 依据；影响结算与复盘，不改守夜行动本身 ----
    function discoverKG(state, trigger) {
      if (!KG_DATA || !KG_DATA.entities) return;
      (KG_DATA.entities || []).forEach(function (e) {
        if (e.discoverOn === trigger && state.discoveredKG.indexOf(e.id) < 0) state.discoveredKG.push(e.id);
      });
      (KG_DATA.relations || []).forEach(function (r) {
        var rk = "R:" + r.source + "->" + r.target;
        if (r.discoverOn === trigger && state.discoveredKG.indexOf(rk) < 0) state.discoveredKG.push(rk);
      });
      (KG_DATA.events || []).forEach(function (ev) {
        if (ev.discoverOn === trigger && state.discoveredKG.indexOf(ev.id) < 0) state.discoveredKG.push(ev.id);
      });
    }
    function getDiscoveredKG(state) {
      if (!KG_DATA) return { entities: [], relations: [], events: [] };
      return {
        entities: (KG_DATA.entities || []).filter(function (e) { return state.discoveredKG.indexOf(e.id) >= 0; }),
        relations: (KG_DATA.relations || []).filter(function (r) { return state.discoveredKG.indexOf("R:" + r.source + "->" + r.target) >= 0; }),
        events: (KG_DATA.events || []).filter(function (ev) { return state.discoveredKG.indexOf(ev.id) >= 0; })
      };
    }
    function accusationPending(state) {
      return Boolean(CASE_ACCUSATION && state.chainSubmitted && state.phase === "deduce" && !state.accused);
    }
    function accuse(state, suspectId) {
      if (!CASE_ACCUSATION) return { ok: false, reason: "There's no identification." };
      if (state.accused) return { ok: false, reason: "I've already identified him." };
      var opt = null;
      (CASE_ACCUSATION.options || []).forEach(function (o) { if (o.id === suspectId) opt = o; });
      if (!opt) return { ok: false, reason: "No such suspects." };
      state.accused = suspectId;
      var right = suspectId === CASE_ACCUSATION.correct;
      state.flags.push(right ? CASE_ACCUSATION.rightFlag || "accuse_right" : CASE_ACCUSATION.wrongFlag || "accuse_wrong");
      state.choices.push({ event: "accusation", option: suspectId, dimensions: opt.dimensions || [], at: state.phase });
      return { ok: true, right: right, line: opt.line || "", response: right ? (CASE_ACCUSATION.rightEcho || "") : (opt.wrongEcho || "") };
    }

    function bakerDone(state) {
      return REQUIRED_FACTS.every(function (f) {
        return state.facts.indexOf(f) >= 0;
      });
    }

    function enterExplore(state) {
      // 问询是可选补充；允许玩家带着不完整证词进入现场，后续由实际线索决定推理把握。
      var missing = REQUIRED_FACTS.filter(function (f) { return state.facts.indexOf(f) < 0; });
      state.phase = "explore";
      if (state.location) discoverKG(state, "explore_" + state.location);
      state.location = INITIAL_LOCATION;
      AUTO_FACTS.forEach(function (f) {
        if (state.facts.indexOf(f) < 0) state.facts.push(f); // 自动事件
      });
      return { ok: true, autoFact: AUTO_FACTS[0] || null, autoFacts: AUTO_FACTS.slice(), incomplete: missing.length > 0, missing: missing };
    }

    function moveTo(state, loc) {
      if (!LOCATIONS[loc]) return { ok: false, reason: "Can't go there." };
      state.location = loc;
      return { ok: true, location: loc, name: LOCATIONS[loc].name };
    }

    function examine(state, id) {
      if (!CLUES[id]) return { ok: false, reason: "There's nothing here." };
      var first = state.clues.indexOf(id) < 0;
      if (first) {
        state.clues.push(id);
        state.clueRecords = state.clueRecords || {};
        state.clueRecords[id] = { location: state.location, phase: state.phase };
      }
      var extraFact = null;
      discoverKG(state, "clue_" + id);
      var unlock = CLUES[id].unlocksFact;
      if (unlock && state.facts.indexOf(unlock) < 0) {
        state.facts.push(unlock); extraFact = unlock; // 勘察解锁事实（如查遗嘱得动机）
      }
      return { ok: true, id: id, clue: CLUES[id], first: first, extraFact: extraFact };
    }

    function setSlot(state, index, evidenceId) {
      if (index < 0 || index >= SLOT_COUNT) return { ok: false };
      if (evidenceId !== null && !has(state, evidenceId)) {
        return { ok: false, reason: "You don't have the evidence yet." };
      }
      // 同一证据不可占两个槽
      for (var i = 0; i < state.chain.length; i++) {
        if (i !== index && state.chain[i] === evidenceId && evidenceId !== null) state.chain[i] = null;
      }
      state.chain[index] = evidenceId;
      return { ok: true };
    }

    function evaluateSlot(index, evidenceId) {
      var slot = CHAIN_SLOTS[index];
      if (evidenceId === null) return { ok: false, reason: "This ring is still empty." };
      if (slot.accept.indexOf(evidenceId) >= 0) return { ok: true };
      var r = REJECT_REASON[evidenceId];
      return { ok: false, reason: r || "This evidence doesn't get to this ring." };
    }

    function submitChain(state) {
      var slots = state.chain.map(function (ev, i) {
        var v = evaluateSlot(i, ev);
        return { key: CHAIN_SLOTS[i].key, label: CHAIN_SLOTS[i].label, ok: v.ok, reason: v.reason || null, evidence: ev };
      });
      var ok = slots.every(function (s) { return s.ok; });
      state.chainVerdict = { ok: ok, slots: slots }; // 不变量①：整链逐槽驳回，不部分通过
      state.chainSubmitted = true;
      state.phase = "deduce";
      return state.chainVerdict;
    }

    function enterVigil(state) {
      state.phase = "vigil";
      state.vigilBeat = 1;
      return { ok: true, beat: 1 };
    }

    // 夜间分拍。返回形状随 beat 配置：{ beat, auto?, next?, choices?, strikeEnabled? }
    function vigilChoices(state) {
      var cfg = beatConfig(state.vigilBeat);
      if (!cfg) return { beat: state.vigilBeat };
      var out = { beat: cfg.beat };
      if (cfg.auto) { out.auto = true; out.next = cfg.next || ["continue"]; }
      if (cfg.choices) out.choices = cfg.choices.slice();
      if (cfg.gate) {
        // 门控动作（如“挥杖”）当且仅当关键证据子集齐全才开放
        out.strikeEnabled = cfg.gate.requiresKey ? hasKey(state) : true;
        out.gateChoice = cfg.gate.choice;
      }
      return out;
    }

    function vigilAct(state, choice) {
      var cfg = beatConfig(state.vigilBeat);
      if (!cfg) return { ok: false, reason: "This cannot be done at this time." };

      // 门控动作：未满足知识门控则驳回（不变量②）
      if (cfg.gate && choice === cfg.gate.choice && cfg.gate.requiresKey && !hasKey(state)) {
        return { ok: false, reason: "You don't understand the sound -- it's not one of the options you can think of." };
      }

      var tr = cfg.transitions && cfg.transitions[choice];
      if (!tr) return { ok: false, reason: "This cannot be done at this time." };

      // 决策维度入账（ChoiceRecord：事件id+选项+维度，是画像与众生相的唯一数据源）
      var dims = (cfg.choiceMeta && cfg.choiceMeta[choice] && cfg.choiceMeta[choice].dimensions) || [];
      if (dims.length) {
        // 同拍重选（回看上一拍后改选）：先移除该拍旧记录，避免重复入账
        state.choices = state.choices.filter(function (c) { return c.event !== "vigil_beat" + cfg.beat; });
        state.choices.push({ event: "vigil_beat" + cfg.beat, option: choice, dimensions: dims, at: "vigil" });
      }

      if (typeof tr.goBeat === "number") { state.vigilBeat = tr.goBeat; return { beat: tr.goBeat }; }
      if (tr.ending) return endWith(state, tr.ending);
      return { ok: false, reason: "This cannot be done at this time." };
    }

    function endWith(state, endingId) {
      state.endingId = endingId;      // 不变量③：ending 只由守夜行动产生
      state.phase = "ending";
      return { ok: true, endingId: endingId, ending: ENDINGS[endingId] };
    }

    // ---- 结算报告（结束时一次性揭晓，含原文行号）----
    function buildReport(state) {
      var e = ENDINGS[state.endingId] || ENDINGS[DEFAULT_ENDING] || { type: "NORMAL", title: "", restore: 0 };
      var coreClues = Object.keys(CLUES).filter(function (k) { return CLUES[k].core; });
      var coreFound = coreClues.filter(function (k) { return state.clues.indexOf(k) >= 0; });
      var chainOk = state.chainVerdict && state.chainVerdict.ok;
      var truth = TRUTH.map(function (t) {
        var any = t.evidenceAny || [];
        return { text: t.text, line: t.line, hit: any.some(function (id) { return has(state, id); }) };
      });
      return {
        endingId: state.endingId,
        endingType: e.type,
        endingTitle: e.title,
        restorePercent: (function () {
          var pct = e.restore || 0;
          if (CASE_ACCUSATION && state.accused && state.accused !== CASE_ACCUSATION.correct && e.type === "TRUE") {
            pct = Math.min(pct, CASE_ACCUSATION.wrongCap || 70); // 指认错误：行动再成功也扣真相还原
          }
          return pct;
        })(),
        accusation: CASE_ACCUSATION ? { picked: state.accused || null, correct: CASE_ACCUSATION.correct, right: state.accused === CASE_ACCUSATION.correct } : null,
        keyEvidence: KEY_EVIDENCE.map(function (k) { return { id: k, got: has(state, k) }; }),
        coreCluesFound: coreFound.length,
        coreCluesTotal: coreClues.length,
        chainSubmitted: state.chainSubmitted,
        chainOk: !!chainOk,
        chainSlots: state.chainVerdict ? state.chainVerdict.slots : null,
        truth: truth
      };
    }

    return {
      // 内容表（UI 只读渲染用）
      meta: caseData.meta || {},
      TOPICS: TOPICS, LOCATIONS: LOCATIONS, CLUES: CLUES, CHAIN_SLOTS: CHAIN_SLOTS,
      KEY_EVIDENCE: KEY_EVIDENCE, ENDINGS: ENDINGS,
      DECISION_POINTS: DECISION_POINTS, ARCHETYPES: ARCHETYPES, KNOWLEDGE_CARDS: KNOWLEDGE_CARDS,
      // 规则方法
      createInitialState: createInitialState, has: has, hasKey: hasKey,
      askTopic: askTopic, grantFact: grantFact, bakerDone: bakerDone, enterExplore: enterExplore,
      moveTo: moveTo, examine: examine, setSlot: setSlot, evaluateSlot: evaluateSlot,
      submitChain: submitChain, enterVigil: enterVigil, vigilChoices: vigilChoices,
      vigilAct: vigilAct, buildReport: buildReport,
      getDiscoveredKG: getDiscoveredKG, discoverKG: discoverKG,
      accuse: accuse, accusationPending: accusationPending,
      // 世界状态扩展：决策 / 知识卡 / 存档 / 画像
      pendingDecision: pendingDecision, decide: decide, applyKnowledge: applyKnowledge,
      serialize: serialize, hydrate: hydrate, computeArchetype: computeArchetype
    };
  }

  var GameCore = { createEngine: createEngine };

  if (typeof module !== "undefined" && module.exports) module.exports = GameCore;
  root.GameCore = GameCore;
})(typeof globalThis !== "undefined" ? globalThis : this);
