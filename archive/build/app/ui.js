/* ui.js — 悬疑推理游戏 · 视图播放器（内容无关）
 * 消费 window.GameEngine（= GameCore.createEngine(caseData)）：所有判定/门控/结算都在规则核里。
 * UI 不复制任何裁决逻辑；分层可见性由 UI 遵守（白天不出现“蛇”意象）。
 * 关卡数据由页面在本脚本之前注入（内置 Demo：window.SpeckledCase；动态关卡：window.__CASE__）。
 */
(function () {
  "use strict";
  // 关卡来源优先级：动态注入的 __CASE__（HTTP/生成管线）> 内置 Demo（SpeckledCase）。
  var CASE = window.__CASE__ || window.SpeckledCase;
  if (!CASE) { throw new Error(window.Casefile.html("No level data found: need to be injected before ui.js into window._CASE_ or window.SpeckledCase.")); }
  // 旧版动态案件只保存了章节摘要；在浏览器内由已有来源节拍补齐开场页，
  // 使其也走与内置样例相同的视觉小说入口，而不必为了 UI 升级重新生成整部小说。
  function generatedStoryPages(data) {
    var story = data.story || {}, chapters = Array.isArray(story.chapters) ? story.chapters : [];
    var first = chapters.filter(function (chapter) { return chapter && chapter.phase === "baker"; })[0] || chapters[0] || {};
    var beats = [].concat((story.openingScene && story.openingScene.beats) || [], first.beats || []);
    var seen = {}, lines = [];
    beats.forEach(function (beat) {
      var text = String((beat && beat.text) || "").trim();
      if (!text || seen[text]) return;
      seen[text] = true;
      lines.push({ sp: String(beat.speaker || "").trim(), t: text });
    });
    if (!lines.length) lines.push({ sp: "", t: String((data.intro && data.intro.text) || first.opening || window.Casefile.html("Story begins here.")) });
    var location = Object.keys(data.locations || {})[0] || "";
    var pages = [];
    for (var index = 0; index < lines.length; index += 3) {
      pages.push({ type: "text", chapter: first.title || window.Casefile.html("The beginning of the story."), bg: location, lines: lines.slice(index, index + 3) });
    }
    return pages;
  }
  if ((!CASE.storyPages || !CASE.storyPages.length) && CASE.story && Array.isArray(CASE.story.chapters) && CASE.story.chapters.length) {
    CASE.story.generatedReader = true;
    CASE.storyPages = generatedStoryPages(CASE);
  }
  var Core = window.GameEngine = window.GameCore.createEngine(CASE);
  var app = document.getElementById("app");
  var intro = document.getElementById("intro");
  var stage = document.getElementById("stage");

  var S = null;         // 当前状态
  var roomCode = new URLSearchParams(location.search).get("room");
  var playerId = new URLSearchParams(location.search).get("player") || "";
  var sharedEvidence = [];
  var sharedPlayers = [];
  var sharedVotes = [];
  var subview = "baker"; // explore 内部：忽略；deduce/vigil 由 phase 决定
  var deduceStage = "conflicts"; // deduce 两段：conflicts（第三章）→ chain（第四章）
  var bakerStage = (CASE.story && CASE.story.generatedReader) ? "story" : ((CASE.deductions && CASE.deductions.length) ? "deduction" : "topics"); // 问询页小节：演绎追问 → 追问卡
  var deductionState = null;
  var storyIdx = 0; // 故事阅读器页码
  var storyChoice = { page: -1, picked: null };
  var storyMax = 0; // 已到达的最远页（进度条只能回溯）

  // ---- 存档（本地持久化：刷新/切页/返回都不丢进度；服务端持久化见 DEPLOY 展望）----
  var CASE_SLUG = new URLSearchParams(location.search).get("case") || (CASE.meta && CASE.meta.slug) || "speckled-band";
  var SAVE_KEY = "zhiverse-save-" + CASE_SLUG + "-v1";
  var SESSION_ID = (function () {
    try {
      var k = "speckled-session", v = localStorage.getItem(k);
      if (!v) { v = Math.random().toString(36).slice(2, 10); localStorage.setItem(k, v); }
      return v;
    } catch (e) { return "anon"; }
  })();
  /* ---- 归档存储：多卷宗槽位 + 结案卷宗。进度自动记入「当前卷宗」；
   *      旧版单存档（zhiverse-save-*）首次访问自动迁移为一份卷宗。---- */
  var SLOTS_KEY = "zhiverse-saves-" + CASE_SLUG + "-v1";
  var CLOSED_KEY = "zhiverse-closed-" + CASE_SLUG + "-v1";
  var ACTIVE_KEY = "zhiverse-active-" + CASE_SLUG + "-v1";
  var SLOT_CAP = 5;
  function readLS(key, fb) { try { var v = localStorage.getItem(key); return v ? JSON.parse(v) : fb; } catch (e) { return fb; } }
  function writeLS(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch (e) {} }
  function listSlots() { return readLS(SLOTS_KEY, []); }
  function writeSlots(a) { writeLS(SLOTS_KEY, a); }
  function listClosed() { return readLS(CLOSED_KEY, []); }
  function writeClosed(a) { writeLS(CLOSED_KEY, a); }
  function activeSlotId() { try { return localStorage.getItem(ACTIVE_KEY) || null; } catch (e) { return null; } }
  function setActiveSlot(id) { try { if (id) localStorage.setItem(ACTIVE_KEY, id); else localStorage.removeItem(ACTIVE_KEY); } catch (e) {} }
  function currentSlot() {
    var id = activeSlotId();
    return id ? listSlots().filter(function (s) { return s.id === id; })[0] || null : null;
  }
  function createSlot() {
    var slots = listSlots();
    if (slots.length >= SLOT_CAP) return null;
    var id = "S" + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
    slots.unshift({ id: id, label: null, blob: null });
    writeSlots(slots); setActiveSlot(id);
    return id;
  }
  function putBlob(blob) {
    var id = activeSlotId();
    if (!id) { if (!createSlot()) return; id = activeSlotId(); }
    var slots = listSlots();
    for (var i = 0; i < slots.length; i++) if (slots[i].id === id) { slots[i].blob = blob; break; }
    writeSlots(slots);
  }
  function deleteSlot(id) {
    writeSlots(listSlots().filter(function (s) { return s.id !== id; }));
    if (activeSlotId() === id) setActiveSlot(null);
  }
  function renameSlot(id, label) {
    var slots = listSlots();
    for (var i = 0; i < slots.length; i++) if (slots[i].id === id) slots[i].label = (label || "").trim().slice(0, 16) || null;
    writeSlots(slots);
  }
  function migrateLegacySave() {
    try {
      var legacy = localStorage.getItem(SAVE_KEY);
      if (!legacy) return;
      var blob = JSON.parse(legacy);
      if (blob && blob.core) {
        var slots = listSlots();
        slots.unshift({ id: "Slegacy" + Date.now().toString(36), label: window.Casefile.html("Old progress of migration"), blob: blob });
        writeSlots(slots);
        if (!activeSlotId()) setActiveSlot(slots[0].id);
        localStorage.removeItem(SAVE_KEY);
      }
    } catch (e) {}
  }
  function saveNow() {
    if (!S || S.phase === "ending") return;
    var sub = S.phase === "intro" ? "baker" : "explore";
    putBlob({ caseSlug: CASE_SLUG, core: Core.serialize(S), deduceStage: deduceStage, subview: sub,
      interrogate: (S.phase === "deduce" && deduceStage === "conflicts") ? { step: interrogate.step, suspect: interrogate.suspect, answers: interrogate.answers } : null,
      bakerStage: (S.phase === "intro") ? bakerStage : undefined,
      storyIdx: (S.phase === "intro") ? storyIdx : undefined,
      savedAt: new Date().toISOString() });
  }
  function loadSave() {
    migrateLegacySave();
    var slot = currentSlot();
    return slot && slot.blob ? slot.blob : null;
  }
  function clearSave() { deleteSlot(activeSlotId() || ""); setActiveSlot(null); } // 丢弃当前卷宗
  function slotHasProgress(slot) {
    var c = slot && slot.blob && slot.blob.core;
    if (!c) return false;
    return (c.clues && c.clues.length > 0) || (c.facts && c.facts.length > 0) ||
      (c.decided && Object.keys(c.decided).length > 0) || !!c.chainSubmitted || (c.vigilBeat > 0);
  }
  // 从头开新案：当前卷宗已有进展则自动归档、另起新卷；归档架满则引导先清理
  function beginNewCase() {
    var cur = currentSlot();
    if (cur && slotHasProgress(cur)) {
      if (!createSlot()) { announce(window.Casefile.html("Archiving rack full (%2)") + SLOT_CAP + window.Casefile.html(" (Investigation) — please destroy some files or close a case.")); openArchive(); return false; }
    } else if (!cur) createSlot();
    return true;
  }
  // 结案：当前卷宗移入「已结案」，腾出归档架
  function closeCurrentSlot(rep, arch) {
    var slot = currentSlot();
    if (!slot) { setActiveSlot(null); return; }
    var closed = listClosed();
    closed.unshift({ id: slot.id, label: slot.label, endingTitle: rep.endingTitle, endingType: rep.endingType,
      restore: rep.restorePercent, arch: arch && arch.top ? arch.top.name : "", date: new Date().toISOString() });
    writeClosed(closed.slice(0, 6));
    deleteSlot(slot.id);
  }
  var statsSent = false; // 每局只上报一次选择记录

  // ---- 呈现层取用器：一切界面文案来自世界包（CASE.phaseMeta 等），引擎与页面零写死 ----
  function PM(key) { return (CASE.phaseMeta && CASE.phaseMeta[key]) || {}; }

  // 第四阶段按作品类型切换：侦探故事整理证据，奇幻/情感故事准备仪式或和解。
  function deduceMode() {
    var meta = PM("deduce");
    if (meta.mode === "ritual") return "ritual";
    if (meta.mode === "deduction") return "deduction";
    // 兼容旧世界包：标题已经表达出仪式语义时，不再误用证据链控件。
    var title = String(meta.title || "");
    return /安息|和解|仪式|告解|送别/.test(title) ? "ritual" : "deduction";
  }

  // ---- 六章节（数据驱动：CASE.chapterTitles；无数据时退化为旧五段标签）----
  var CH_ORDER = ["baker", "explore", "conflicts", "deduce", "vigil", "ending"];
  var CH_FALLBACK = { baker: window.Casefile.html("01 Ask"), explore: window.Casefile.html("02 Survey"), conflicts: window.Casefile.html("03 Conflict"), deduce: window.Casefile.html("04 Arguments"), vigil: window.Casefile.html("05 Night Watch"), ending: window.Casefile.html("06 Closed") };
  function chapterTitle(key) {
    return (CASE.chapterTitles && CASE.chapterTitles[key]) || CH_FALLBACK[key] || key;
  }
  function chapterIdx() {
    if (!S) return 0;
    if (S.phase === "ending") return 5;
    if (S.phase === "vigil") return 4;
    if (S.phase === "deduce") return deduceStage === "chain" ? 3 : 2;
    if (S.phase === "explore") return 1;
    return 0;
  }

  // 新版生成结果保留了每章的开场、目标、转场和原文节拍；播放器将其作为当前阶段的上下文展示，
  // 避免完整的章节设计在进入通用交互后只剩一个标题和几枚按钮。
  function activeStoryChapter() {
    var chapters = CASE.story && Array.isArray(CASE.story.chapters) ? CASE.story.chapters : [];
    var phase = CH_ORDER[chapterIdx()];
    for (var i = 0; i < chapters.length; i++) {
      if (chapters[i] && chapters[i].phase === phase) return chapters[i];
    }
    return null;
  }
  function storyChapterContext() {
    var chapter = activeStoryChapter();
    if (!chapter) return "";
    var beats = Array.isArray(chapter.beats) ? chapter.beats : [];
    var beatHtml = beats.map(function (beat, index) {
      if (!beat || !beat.text) return "";
      var speaker = beat.speaker ? '<strong>' + esc(beat.speaker) + '：</strong>' : "";
      var refs = Array.isArray(beat.sourceRefs) && beat.sourceRefs.length
        ? '<span class="num"> · ' + esc(beat.sourceRefs.join(" · ")) + "</span>" : "";
      return '<li>' + speaker + esc(beat.text) + refs + "</li>";
    }).join("");
    return window.Casefile.html("<section class=\"chapter-script\" aria-label=\"Context of the Current Chapter\">") +
      '<h3>' + esc(chapter.title || window.Casefile.html("Current Chapter")) + "</h3>" +
      (chapter.opening ? '<p>' + esc(chapter.opening) + "</p>" : "") +
      (chapter.goal ? window.Casefile.html("<p class=\"chapter-goal\"><strong>Objectives of this chapter:</strong>") + esc(chapter.goal) + "</p>" : "") +
      (chapter.transition ? window.Casefile.html("<p class=\"chapter-goal\"><strong>Turnover:</strong>") + esc(chapter.transition) + "</p>" : "") +
      (beatHtml ? window.Casefile.html("<details><summary>Start the original beat (see below).") + beats.length + '）</summary><ol>' + beatHtml + "</ol></details>" : "") +
      "</section>";
  }

  // ---- 工具 ----
  function el(html) { var d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstChild; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]; }); }
  function announce(msg) {
    var live = document.getElementById("live");
    if (live) live.textContent = msg;
  }
  // 多人模式只同步已发现的证据，不同步推理结算。
  function syncEvidence(id) {
    if (!roomCode) return;
    fetch("/api/rooms/" + encodeURIComponent(roomCode), {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "evidence", evidence: id, playerId: playerId })
    }).catch(function () {});
  }
  function pollRoom() {
    if (!roomCode) return;
    fetch("/api/rooms/" + encodeURIComponent(roomCode), { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j.room) {
          sharedEvidence = j.room.evidence || [];
          sharedPlayers = j.room.players || [];
          sharedVotes = j.room.votes || [];
          var indicator = document.getElementById("room-indicator");
          if (indicator) indicator.textContent = window.Casefile.html("Collaboration room. ") + roomCode + window.Casefile.html(" • Shared ") + sharedEvidence.length + window.Casefile.html(" A clue.");
          if (S && S.phase === "explore") render();
        }
      })
      .catch(function () {});
  }

  // 已掌握、可填入推理链的证据（facts + clues，去掉纯前提/氛围里不入链但仍可尝试的——全部允许尝试，错了核会驳回）
  function heldEvidence() {
    var ids = S.facts.concat(S.clues);
    // 去重
    return ids.filter(function (v, i) { return ids.indexOf(v) === i; });
  }
  function evLabel(id) {
    if (Core.CLUES[id]) return Core.CLUES[id].title;
    var map = CASE.factLabels || {};
    return map[id] || id;
  }
  function evLine(id) {
    if (Core.CLUES[id]) return Core.CLUES[id].line;
    if (Core.TOPICS[id]) return Core.TOPICS[id].line;
    return "";
  }
  function evHint(id) {
    if (Core.CLUES[id]) return Core.CLUES[id].inspect || Core.CLUES[id].note || "";
    return window.Casefile.html("The truth from the conversation.");
  }
  // 世界包可覆盖场景和人物资源；旧包没有配置时继续使用历史目录。
  function assetPath(kind, key, index) {
    var bucket = CASE.assets && CASE.assets[kind];
    var configured = bucket && bucket[key];
    if (typeof configured === "string" && configured) return configured;
    if (kind === "characters") return "assets/characters/" + index + "-bust.jpg";
    // 新生成案卷未配图时，沿用原版背景；已有素材的案件照常显示原图。
    if (CASE.story && CASE.story.generatedReader) return "assets/baker-consult.jpg";
    return "assets/" + key + ".jpg";
  }
  // 统一处理案例数据中的场景路径：旧包可能已带 assets/ 前缀，生成包则通过 assets.scenes 指向独立目录。
  function storyAssetPath(value, fallback) {
    var raw = String(value || fallback || "").trim().replace(/\\/g, "/");
    if (/^(?:https?:)?\/\//i.test(raw)) return raw;
    if (raw.indexOf("/api/cases/") === 0) return raw;
    raw = raw.replace(/^\/+/, "").replace(/^assets\/+/i, "");
    var leaf = raw.split("/").pop() || "";
    var key = leaf.replace(/\.[^.]+$/, "");
    var scenes = CASE.assets && CASE.assets.scenes;
    var mapped = scenes && (scenes[raw] || scenes[key]);
    if (typeof mapped === "string" && mapped && mapped !== value) return storyAssetPath(mapped, "");
    if (CASE.story && CASE.story.generatedReader && !/\.(?:jpg|png|webp)$/i.test(raw)) return "assets/baker-consult.jpg";
    return "assets/" + raw;
  }
  // 可选生图：资源缺失时自我移除，避免阻断调查流程。
  function sceneImg(key, alt, cls) {
    return '<img class="scene-img ' + (cls || "") + '" src="' + assetPath("scenes", key) + '" ' +
      'alt="' + esc(alt) + '" loading="lazy" onerror="this.remove()">';
  }

  // ---- 渲染分发 ----
  function render() {
    saveNow(); // 每次渲染即持久化（刷新/切页不丢进度）
    // 决策打断（decisionPoint）：最高优先级画面；被玩家暂缓且无新发现时不重复弹出
    var pd = activeDecision();
    if (pd && (S.phase === "intro" || S.phase === "explore")) return renderDecision(pd);
    syncAmbient();
    if (S.phase === "ending") return renderEnding();
    if (S.phase === "vigil") return renderVigil();
    stage.classList.remove("night");
    if (S.phase === "intro") return renderBaker();
    if (S.phase === "explore") return renderExplore();
    if (S.phase === "deduce") {
      if (Core.accuse && Core.accusationPending(S)) return renderAccusation();
      if (deduceStage !== "chain") {
        if (deduceMode() === "ritual") { deduceStage = "chain"; } // 仪式/和解包没有质询，直接进入第四章
        else return renderInterrogate();
      }
      return deduceMode() === "ritual" ? renderRitual() : renderChainRecap();
    }
  }

  // ---- 决策暂缓：玩家可“还没想好”退回现场，拿到新线索后自动再问 ----
  var snooze = { id: null, cluesSeen: 0 };
  function activeDecision() {
    var pd = Core.pendingDecision(S);
    if (pd && pd.id === snooze.id && (S.clues || []).length === snooze.cluesSeen) return null;
    if (pd && pd.id !== snooze.id) snooze = { id: null, cluesSeen: 0 };
    return pd;
  }
  // ---- 环境底噪：白天探索/午夜守夜各一条，其余阶段静默（sfx.js 内部去重）----
  function syncAmbient() {
    if (!window.SFX) return;
    if (S.phase === "explore") window.SFX.ambient("day");
    else if (S.phase === "vigil") window.SFX.ambient("night");
    else window.SFX.stopAmbient();
  }

  // ---- 指认屏（剧本杀投凶）：谁 + 依据 → 记入案卷并影响结算 ----
  function accusationActive() { return Core.accusationPending ? Core.accusationPending(S) : false; }
  function renderAccusation() {
    var acc = CASE.accusation;
    var cards = (acc.options || []).map(function (o) {
      var idx = -1; (CASE.characters || []).forEach(function (c, i) { if (c.id === o.id) idx = i; });
      var face = o.bust >= 0 ? '<img class="acc-face" src="assets/characters/' + idx + '-bust.jpg">' : '<div class="acc-face acc-letter">' + esc(o.label.slice(0, 1)) + '</div>';
      return '<button class="card acc-card" data-accuse="' + o.id + '">' + face +
        '<div class="acc-name">' + esc(o.label) + '</div>' +
        '<div class="muted" style="font-size:12.5px">' + esc(o.line || "") + '</div></button>';
    }).join("");
    app.innerHTML =
      topbar(window.Casefile.html("Identify the killer."), window.Casefile.html("The script killed... the perpetrator.")) +
      '<p class="muted">' + esc(acc.prompt) + '</p>' +
      '<div class="acc-grid">' + cards + '</div>';
    Array.prototype.forEach.call(app.querySelectorAll("[data-accuse]"), function (b) {
      b.onclick = function () {
        var r = Core.accuse(S, b.getAttribute("data-accuse"));
        if (!r.ok) { announce(r.reason); return; }
        announce(r.line);
        render();
      };
    });
  }

  function topbar(title, tag) {
    var cur = chapterIdx();
    var rail = '<div class="progress-rail">' + CH_ORDER.map(function (k, i) {
      return '<span class="' + (i === cur ? "active" : i < cur ? "done" : "") + '">' +
        (i < cur ? "✓ " : "") + esc(chapterTitle(k)) + "</span>";
    }).join("") + "</div>";
    return rail + '<div class="topbar"><h2>' + esc(title) + "</h2><span class=\"phase-tag\">" + esc(tag || chapterTitle(CH_ORDER[cur])) + "</span></div>" +
      storyChapterContext() +
      '<div id="live" aria-live="polite" style="position:absolute;left:-9999px"></div>';
  }

  // ---- 贝克街问询：点击话题 = 海伦的实际回答与神态（证词入卷），话题可选、可后补 ----
  // ---- 贝克街初见 · 演绎追问：判断给在左侧，玩家在会客场景图里圈点来源 ----
  function renderDeduction() {
    var deds = CASE.deductions || [];
    var scene = CASE.deductionScene || {};
    if (!deductionState) deductionState = { idx: 0, wrongTries: 0, revealed: false, correct: false };
      if (deductionState.idx >= deds.length) {
      deductionState = null;
      storyIdx += 1; // 场景演绎完成，回到故事流
      render();
      return;
    }
    var d = deds[deductionState.idx];
    var who = interrogateCompanion();
    var bust = assetPath("characters", who.id, (CASE.characters || []).indexOf(who));
    var solved = deductionState.correct || deductionState.revealed;
    var hotspotsHtml = (scene.hotspots || []).map(function (h) {
      var circled = solved && h.id === d.answerId;
      return '<button class="hs' + (circled ? " circled" : "") + '" data-ded-hot="' + h.id + '" style="left:' + h.x + "%;top:" + h.y + "%;width:" + h.w + "%;height:" + h.h + '%">' +
        '<span class="hs-dot"></span><span class="hs-label">' + esc(h.label) + "</span></button>";
    }).join("");
    var quoteHtml = solved && d.quote
      ? '<div class="cu-quote" style="margin-top:12px"><p>「' + esc(d.quote.text) + '」</p><cite class="num">' + esc(CASE.meta.source || window.Casefile.html("Original Text")) + " · " + esc(d.quote.line) + "</cite></div>"
      : "";
    var factNote = solved ? window.Casefile.html("<div class=\"num\" style=\"margin-top:8px\">• The facts have been recorded:") + esc((CASE.factLabels || {})[d.fact] || d.fact) + (deductionState.revealed ? "(discovered by detective)" : window.Casefile.html("♪ Your insight ♪")) + "</div>" : "";
    var actions = solved
      ? '<div class="actions" style="margin-top:12px"><button class="btn" data-ded-next="1">' + (deductionState.idx < deds.length - 1 ? "Next rule:" : window.Casefile.html("She's starting to tell the story.")) + "</button></div>"
      : (deductionState.wrongTries >= 2
        ? "<div class=\"actions\" style=\"margin-top:12px\"><button class=\"btn ghost\" data-ded-reveal=\"1\">I can't find it.</button></div>"
        : "");
    app.innerHTML =
      topbar(chapterTitle("baker"), (PM("baker").tag || window.Casefile.html("Drama."))) +
      '<div class="q-stage"><img class="q-bust" src="' + bust + '" alt="" onerror="this.style.display=\'none\'">' +
      '<div class="q-main"><div class="q-who num">' + esc(who.name) + window.Casefile.html(" • Performance ") + (deductionState.idx + 1) + "/" + deds.length + "</div>" +
      '<p class="q-line">「<b>' + esc(d.conclusion) + "</b>」</p>" +
      (solved ? "" : '<p class="muted">' + esc(d.prompt) + "</p>") +
      factNote + quoteHtml + actions + "</div></div>" +
      '<div class="ded-scene" data-ded-idx="' + deductionState.idx + '"><img class="ded-img" src="' + esc(storyAssetPath(scene.image, "baker-consult.jpg")) + '" alt="贝克街会客">' + hotspotsHtml + "</div>";
    Array.prototype.forEach.call(app.querySelectorAll("[data-ded-hot]"), function (b) {
      b.onclick = function () {
        if (deductionState.correct || deductionState.revealed) return;
        var id = b.getAttribute("data-ded-hot");
        if (id === d.answerId) {
          deductionState.correct = true;
          Core.grantFact(S, d.fact);
          if (window.SFX) window.SFX.play("chime");
          announce(window.Casefile.html("Insight confirms:") + ((CASE.factLabels || {})[d.fact] || d.fact));
        } else {
          deductionState.wrongTries += 1;
          b.classList.add("shake");
          announce(window.Casefile.html("That doesn't explain my judgment."));
        }
        render();
      };
    });
    var rv = app.querySelector("[data-ded-reveal]");
    if (rv) rv.onclick = function () {
      deductionState.revealed = true;
      Core.grantFact(S, d.fact);
      render();
    };
    var nx = app.querySelector("[data-ded-next]");
    if (nx) nx.onclick = function () {
      deductionState = { idx: deductionState.idx + 1, wrongTries: 0, revealed: false, correct: false };
      render();
    };
  }

  function renderBaker() {
    if (CASE.storyPages && CASE.storyPages.length && (!(CASE.story && CASE.story.generatedReader) || bakerStage === "story")) {
      if (storyIdx >= CASE.storyPages.length) storyIdx = CASE.storyPages.length - 1;
      var pg = CASE.storyPages[storyIdx];
      if (pg.type === "dedscene") return renderDeduction();
      if (pg.type === "choice") return renderStoryChoice(pg);
      if (pg.type === "hotspot") return renderStoryHotspot(pg);
      return renderStoryPage(pg);
    }
    if (CASE.deductions && CASE.deductions.length && bakerStage === "deduction") return renderDeduction();
    return renderBakerTopics();
  }
  // ---- 故事阅读器：分页呈现小说全文，⌖ 场景还原 + 内嵌演绎互动 ----
  // ---- 立绘抠图：纯白底 → 透明（flood fill 只吃与边缘连通的近白像素），缓存 ----
  var vnCutCache = {};
  function vnCutout(src, imgEl) {
    if (vnCutCache[src] !== undefined) { imgEl.src = vnCutCache[src]; return; }
    var im = new Image();
    im.onload = function () {
      try {
        var w = im.naturalWidth, h = im.naturalHeight;
        var scale = Math.min(1, 640 / Math.max(w, h));
        var cw = Math.max(2, Math.round(w * scale)), ch2 = Math.max(2, Math.round(h * scale));
        var cv = document.createElement("canvas"); cv.width = cw; cv.height = ch2;
        var cx = cv.getContext("2d");
        cx.drawImage(im, 0, 0, cw, ch2);
        var data = cx.getImageData(0, 0, cw, ch2), d = data.data;
        var nearWhite = function (i) {
          var r = d[i], g = d[i + 1], b = d[i + 2];
          return r > 242 && g > 242 && b > 242;
        };
        var stack = [];
        for (var x = 0; x < cw; x++) { stack.push(x, 0, x, ch2 - 1); }
        for (var y = 0; y < ch2; y++) { stack.push(0, y, cw - 1, y); }
        var seen = new Uint8Array(cw * ch2);
        while (stack.length) {
          var py = stack.pop(), px = stack.pop();
          if (px < 0 || py < 0 || px >= cw || py >= ch2) continue;
          var idx = py * cw + px;
          if (seen[idx]) continue;
          seen[idx] = 1;
          var di = idx * 4;
          if (!nearWhite(di)) continue;
          d[di + 3] = 0;
          stack.push(px + 1, py, px - 1, py, px, py + 1, px, py - 1);
        }
        var soft = [];
        for (var yy = 0; yy < ch2; yy++) for (var xx = 0; xx < cw; xx++) {
          var i2 = (yy * cw + xx) * 4;
          if (d[i2 + 3] === 0) continue;
          if ((xx > 0 && d[i2 - 4 + 3] === 0) || (xx < cw - 1 && d[i2 + 4 + 3] === 0) ||
              (yy > 0 && d[i2 - cw * 4 + 3] === 0) || (yy < ch2 - 1 && d[i2 + cw * 4 + 3] === 0)) soft.push(i2);
        }
        for (var s3 = 0; s3 < soft.length; s3++) d[soft[s3] + 3] = 140;
        var cleared = 0;
        for (var c4 = 3; c4 < d.length; c4 += 4) if (d[c4] === 0) cleared++;
        if (cleared < cw * ch2 * 0.08) {
          vnCutCache[src] = src; // 非白底（如旧版渐变底）：放弃抠图，改用蒙版回退
          imgEl.classList.add("vn-por-mask");
          return;
        }
        cx.putImageData(data, 0, 0);
        vnCutCache[src] = cv.toDataURL("image/png");
        imgEl.src = vnCutCache[src];
      } catch (e) { /* 跨域或失败时保留原图 */ }
    };
    im.src = src;
  }
  // ---- 视觉小说引擎：立绘分列两侧 + 对话框逐句推进 ----
  var vnLine = 0, vnPage = -1;
  function vnCastOf(name) { var r = null; (CASE.characters || []).forEach(function (c) { if (c.name === name) r = c; }); return r; }
  function vnDefMood(id) { return { C01: "calm", C02: "keen", C03: "furious", C04: "calm" }[id] || "calm"; }
  function vnSide(name) { return (name === window.Casefile.html("Helen Stoner") || name === window.Casefile.html("Grimesby Roylott")) ? "left" : "right"; }
  var vnLastSp = null;
  function vnPor(name, mood, sideCls, dim) {
    var ch = vnCastOf(name); if (!ch) return "";
    var m = mood || vnDefMood(ch.id);
    var changed = name !== vnLastSp;
    var idx = -1; (CASE.characters || []).forEach(function (c, i) { if (c.id === ch.id) idx = i; });
    if (idx < 0) return "";
    // 大立绘优先使用本故事的神态素材；没有时回退到世界包自己的档案头像，避免跨故事串图。
    var portraits = CASE.assets && CASE.assets.portraits;
    var configured = portraits && portraits[ch.id];
    var src = typeof configured === "object" && configured[m] ? configured[m] :
      (typeof configured === "string" ? configured : "assets/portraits/" + ch.id + "-" + m + ".jpg");
    var fallback = assetPath("characters", ch.id, idx);
    var cls = "vn-por " + sideCls + (dim ? " dim" : " active") + (changed && !dim ? " enter" : "");
    return '<img class="' + cls + '" src="' + esc(src) + '" alt="" data-vn-cut="' + esc(src) +
      '" data-vn-fallback="' + esc(fallback) + '" onerror="if(this.dataset.fb){this.src=this.dataset.fb;this.dataset.fb=\'\';this.classList.add(\'vn-por-mask\');}else{this.style.display=\'none\';}">';
  }

  // 小头像 HTML：放对话框内名字上面
  function vnAvatar(name) {
    var ch = vnCastOf(name); if (!ch) return "";
    var idx = -1; (CASE.characters || []).forEach(function (c, i) { if (c.id === ch.id) idx = i; });
    if (idx < 0) return "";
    return '<img class="vn-avatar" src="' + esc(assetPath("characters", ch.id, idx)) + '" alt="" onerror="this.style.display=\'none\'">';
  }
  function renderStoryPage(pg) {
    var pmB = PM("baker");
    var total = CASE.storyPages.length;
    if (vnPage !== storyIdx) { vnPage = storyIdx; vnLine = 0; storyMax = Math.max(storyMax, storyIdx); }
    // 页首次渲染时应用证词授予（VN 重构时曾遗失，导致 enterExplore 缺证词被拒）
    (pg.grants || []).forEach(function (t) { Core.askTopic(S, t); });
    var linesArr = pg.lines || [];
    if (vnLine >= linesArr.length) vnLine = linesArr.length - 1;
    var ln = linesArr[vnLine];
    // 进度条导航上限：第一个未完成的关键节点（互动页正确作答/完成才算通过）
    function navLimit() {
      var pg2 = CASE.storyPages[storyIdx];
      var curDone = true;
      if (pg2 && pg2.type !== "text") {
        curDone = false;
        if (pg2.type === "choice" && storyChoice.page === storyIdx && storyChoice.picked !== null &&
            pg2.options[storyChoice.picked] && pg2.options[storyChoice.picked].ok) curDone = true;
        if (pg2.type === "hotspot" && storyChoice.page === storyIdx && storyChoice.picked !== null &&
            pg2.hotspots[storyChoice.picked] && pg2.hotspots[storyChoice.picked].ok) curDone = true;
        if (pg2.type === "dedscene") curDone = deductionState == null; // 完成后即自动翻页
      }
      var limit = total - 1;
      for (var i5 = 0; i5 < CASE.storyPages.length; i5++) {
        if (CASE.storyPages[i5].type === "text") continue;
        var completed = i5 < storyMax || (i5 === storyIdx && curDone);
        if (!completed) { limit = (i5 === storyIdx) ? i5 : i5 - 1; break; }
      }
      return limit;
    }
    var last = storyIdx >= total - 1;
    // 立绘：当前说话人（亮）+ 上一位不同说话人（暗，另一侧）
    var other = null;
    for (var k = vnLine - 1; k >= 0; k--) {
      var l3 = linesArr[k];
      if (l3.sp && l3.sp !== ln.sp) { other = { name: l3.sp, mood: l3.mood }; break; }
    }
    var leftHtml = "", rightHtml = "";
    var spSide = ln.sp ? vnSide(ln.sp) : "right";
    if (ln.sp) {
      var tag = vnPor(ln.sp, ln.mood, spSide, false);
      if (spSide === "left") leftHtml = tag; else rightHtml = tag;
    }
    if (other) {
      // 听者站在说话人对面
      var oSide = spSide === "left" ? "right" : "left";
      var oTag = vnPor(other.name, other.mood, oSide, true);
      if (oSide === "left") leftHtml = oTag + leftHtml; else rightHtml = oTag + rightHtml;
    }
    var vnTotal = linesArr.length;
    var vnTail = last && vnLine >= linesArr.length - 1 ? (PM("baker").storyEnd || window.Casefile.html("Let's go to Stockmoreland.")) : window.Casefile.html("♪ Bang, bang, bang, bang ♪");
    app.innerHTML =
      topbar(pg.chapter || chapterTitle("baker"), (pmB.tag || window.Casefile.html("Narrative")) + " · " + (storyIdx + 1) + "/" + total) +
      '<div class="st-progress num">' + (storyIdx + 1) + " / " + total +
        '<span class="st-track" id="st-track">' +
          '<span class="st-rail"></span>' +
          CASE.storyPages.map(function (p2, i2) {
            var key = p2.type !== "text";
            var past = i2 <= navLimit();
            return '<button class="st-mark' + (key ? " key" : "") + (i2 === storyIdx ? " cur" : "") + (!past ? " future" : "") + '" data-st-go="' + i2 + '" style="left:' + (total > 1 ? (i2 / (total - 1)) * 100 : 0) + '%"></button>';
          }).join("") +
          '<span class="st-thumb" style="left:' + (total > 1 ? (storyIdx / (total - 1)) * 100 : 0) + '%">' +
            '<svg viewBox="0 0 24 24"><circle cx="10" cy="10" r="6.5" fill="#f2e0b8" stroke="#14110d" stroke-width="2"/><line x1="15" y1="15" x2="21" y2="21" stroke="#14110d" stroke-width="2.6" stroke-linecap="round"/></svg>' +
          '</span>' +
        '</span>' +
        window.Casefile.html("<button class=\"st-end\" data-st-end=\"1\" title=\"You've read this? Go straight to the end of the story.\">Straight to the end.</button>") +
      '</div>' +
      '<div class="vn-stage" data-story-next="1">' +
        '<div class="vn-bg" style="background-image:url(\'' + esc(storyAssetPath(pg.bg, "baker-consult.jpg")) + '\')"></div>' +
        '<div class="vn-bg-fig" style="background-image:url(\'' + esc(storyAssetPath(pg.bg, "baker-consult.jpg")) + '\')"></div>' +
        leftHtml + rightHtml +
        '<div class="vn-box ' + (ln.sp ? (vnSide(ln.sp) === "left" ? "align-left" : "align-right") : "align-center") + (vnLastSp !== ln.sp ? " vn-box-in" : "") + '">' +
          (ln.sp ? '<div class="vn-name num">' + esc(ln.sp||'') + '</div>' : window.Casefile.html("<div class=\"vn-name num\">Description</div>")) +
          '<p class="vn-text' + (ln.sp ? "" : " narr") + (ln.hl ? " st-hl" : "") + '">' + esc(ln.t) + '</p>' +
          window.Casefile.html("<div class=\"vn-adv num\">♪ Bang, bang, bang, bang ♪</div>") +
        "</div>" +
      "</div>";
    vnLastSp = ln.sp || null;
    Array.prototype.forEach.call(app.querySelectorAll("[data-vn-cut]"), function (el2) { vnCutout(el2.getAttribute("data-vn-cut"), el2); });
    var stEnd = app.querySelector("[data-st-end]");
    if (stEnd) stEnd.onclick = function (e2) {
      e2.stopPropagation();
      storyIdx = CASE.storyPages.length - 1; storyMax = storyIdx; vnPage = -1; vnLine = 0;
      announce(window.Casefile.html("I've jumped to the end of the story -- the next investigation is done by you."));
      render();
    };
    var track = document.getElementById("st-track");
    if (track) {
      var goTo = function (i2) {
        if (i2 < 0 || i2 > navLimit() || i2 === storyIdx) {
          announce(window.Casefile.html("The key elements of the present are completed before they can continue to be seen."));
          return;
        }
        storyIdx = i2; vnPage = -1; vnLine = 0; render();
      };
      Array.prototype.forEach.call(track.querySelectorAll("[data-st-go]"), function (b) {
        b.onclick = function (e2) { e2.stopPropagation(); goTo(parseInt(b.getAttribute("data-st-go"), 10)); };
      });
      var dragging = false;
      var pick = function (e2) {
        var r2 = track.getBoundingClientRect();
        var ratio = Math.max(0, Math.min(1, (e2.clientX - r2.left) / r2.width));
        goTo(Math.round(ratio * (CASE.storyPages.length - 1)));
      };
      track.onpointerdown = function (e2) { dragging = true; track.setPointerCapture(e2.pointerId); pick(e2); };
      track.onpointermove = function (e2) { if (dragging) pick(e2); };
      track.onpointerup = track.onpointercancel = function () { dragging = false; };
    }

    var adv = app.querySelector("[data-story-next]");
    if (adv) adv.onclick = function () {
      if (vnLine < linesArr.length - 1) { vnLine += 1; render(); return; }
      if (storyIdx < total - 1) { storyIdx += 1; vnPage = -1; vnLine = 0; render(); return; }
      // 动态案件的序幕结束后进入真实问询，而不是把所有话题静默记为已问并直接跳到现场。
      if (CASE.story && CASE.story.generatedReader) { bakerStage = "topics"; vnLine = 0; render(); return; }
      var r = Core.enterExplore(S);
      if (r.ok) { interactText = ""; vnLine = 0; render(); return; }
      var missing = (r.missing || []);
      var box2 = app.querySelector(".vn-box");
      if (box2) {
        box2.insertAdjacentHTML("beforeend",
          window.Casefile.html("<div class=\"q-fb bad\">Testimony missing:") + missing.map(function (f) { return esc(evLabel(f)); }).join("、") + '</div>' +
          window.Casefile.html("<div class=\"actions\"><button class=\"btn\" id=\"st-watson\">The testimony of Watson and his departure.</button></div>"));
        var wb = document.getElementById("st-watson");
        if (wb) wb.onclick = function () {
          missing.forEach(function (f) { Core.grantFact(S, f); });
          var r2 = Core.enterExplore(S);
          if (r2.ok) { interactText = ""; vnLine = 0; render(); }
        };
      }
    };
  }
  // ---- 荧光演绎 · 场景引导点：在画面里圈出结论的来源 ----
  function renderStoryHotspot(pg) {
    var pmB = PM("baker");
    var total = CASE.storyPages.length;
    if (storyChoice.page !== storyIdx) { storyChoice = { page: storyIdx, picked: null }; }
    var picked = storyChoice.picked;
    var okPicked = picked !== null && pg.hotspots[picked] && pg.hotspots[picked].ok;
    var dots = pg.hotspots.map(function (h, i) {
      var mark = picked === i ? (h.ok ? " ✓" : " ✕") : "";
      var cls = "hs" + (picked === i ? (h.ok ? " circled" : " shake") : "");
      return '<button class="' + cls + '" data-story-opt="' + i + '"' + (h.ok ? ' data-story-ok="1"' : "") +
        ' style="left:' + h.x + "%;top:" + h.y + "%;width:" + (h.w || 10) + "%;height:" + (h.h || 10) + '%">' +
        '<span class="hs-dot"></span><span class="hs-label">' + esc(h.t) + mark + "</span></button>";
    }).join("");
    var fb = "";
    if (picked !== null) {
      var h = pg.hotspots[picked];
      fb = h.ok
        ? window.Casefile.html("<div class=\"q-fb ok\">That's right.\"") + esc(h.t) + "- The judgement is in place.</div>"
        : '<div class="q-fb bad">「' + esc(h.t) + "？」" + esc(h.bad || window.Casefile.html("That doesn't explain my judgment.")) + "</div>";
    }
    app.innerHTML =
      topbar(pg.chapter || chapterTitle("baker"), (pmB.tag || window.Casefile.html("Drama.")) + " · " + (storyIdx + 1) + "/" + total) +
      '<div class="st-hl-page">「' + esc(pg.conclusion) + "」</div>" +
      '<p class="muted" style="margin:8px 0 0">' + esc(pg.prompt) + "</p>" +
      '<div class="ded-scene ded-full">' +
        '<img class="ded-img" src="' + esc(storyAssetPath(pg.scene || pg.bg, "baker-consult.jpg")) + '" alt="">' + dots +
      "</div>" + fb +
      '<div class="actions">' +
        (okPicked ? "<button class=\"btn\" data-story-next=\"1\">Next Page</button>" : "") +
      "</div>";
    Array.prototype.forEach.call(app.querySelectorAll("[data-story-opt]"), function (b) {
      b.onclick = function () {
        var i2 = parseInt(b.getAttribute("data-story-opt"), 10);
        if (storyChoice.picked !== null && pg.hotspots[storyChoice.picked] && pg.hotspots[storyChoice.picked].ok) return;
        storyChoice.picked = i2;
        if (pg.hotspots[i2].ok && pg.grant) (pg.grant || []).forEach(function (f2) { Core.grantFact(S, f2); });
        if (window.SFX) window.SFX.play(pg.hotspots[i2].ok ? "chime" : "softclick");
        render();
      };
    });
    if (okPicked) {
      var advH = app.querySelector("[data-story-next]");
      if (advH) advH.onclick = function () { storyIdx += 1; vnPage = -1; vnLine = 0; render(); };
    }
  }
  function renderStoryChoice(pg) {
    var pmB = PM("baker");
    var total = CASE.storyPages.length;
    if (storyChoice.page !== storyIdx) { storyChoice = { page: storyIdx, picked: null }; }
    var picked = storyChoice.picked;
    var okPicked = picked !== null && pg.options[picked] && pg.options[picked].ok;
    var fb = "";
    if (picked !== null) {
      var o = pg.options[picked];
      fb = o.ok
        ? window.Casefile.html("<div class=\"q-fb ok\">That's right.\"") + esc(o.t) + "- The judgement is in place.</div>"
        : '<div class="q-fb bad">「' + esc(o.t) + "？」" + esc(o.bad || window.Casefile.html("That doesn't explain my judgment.")) + "</div>";
    }
    var opts = pg.options.map(function (o, i) {
      var mark = picked === i ? (o.ok ? " ✓" : " ✕") : "";
      return '<button class="q-opt" data-story-opt="' + i + '"' + (o.ok ? ' data-story-ok="1"' : "") + "><b>" + esc(o.t) + "</b>" + mark + "</button>";
    }).join("");
    var holmes = null; (CASE.characters || []).forEach(function (c) { if (c.role === "detective") holmes = c; });
    var hname = holmes ? holmes.name : window.Casefile.html("Holmes.");
    var choiceScene = storyAssetPath(pg.scene || pg.bg, "baker-consult.jpg");
    var choiceHeading = pg.conclusion || window.Casefile.html("What would you do now?");
    app.innerHTML =
      topbar(pg.chapter || chapterTitle("baker"), (pmB.tag || window.Casefile.html("Drama.")) + " · " + (storyIdx + 1) + "/" + total) +
      '<div class="vn-stage" data-story-next="' + (okPicked ? "1" : "0") + '">' +
        '<div class="vn-bg" style="background-image:url(\'' + esc(choiceScene) + '\')"></div>' +
        '<div class="vn-bg-fig" style="background-image:url(\'' + esc(choiceScene) + '\')"></div>' +
        vnPor(window.Casefile.html("Helen Stoner"), "tense", "left", true) +
        vnPor(hname, "keen", "right", false) +
        '<div class="vn-box">' +
          '<div class="st-hl-page">「' + esc(choiceHeading) + "」</div>" +
          '<p class="muted" style="margin:6px 0 10px">' + esc(pg.prompt) + "</p>" +
          '<div class="q-opts">' +
        (q.selfReport
          ? window.Casefile.html("<button class=\"q-opt\" data-q-self=\"know\"><b>I've figured out what it means.</b></button>") +
            "<button class=\"q-opt\" data-q-self=\"unknown\"><b>♪ Don't know yet ♪ ♪ Stay till the end of the story ♪</b></button>"
          : opts) +
        (!q.selfReport && !opts.length
          ? window.Casefile.html("<button class=\"btn ghost\" data-q-goloc=\"1\">Back to the scene and check--") + esc(q.loc || window.Casefile.html("The crime room.")) + '</button>'
          : "") +
      "</div>" + fb +
          (okPicked ? "<div class=\"vn-adv num\">♪ Bang, bang, bang, bang ♪</div>" : "") +
        "</div>" +
      "</div>";
    Array.prototype.forEach.call(app.querySelectorAll("[data-story-opt]"), function (b) {
      b.onclick = function () {
        var i2 = parseInt(b.getAttribute("data-story-opt"), 10);
        if (storyChoice.picked !== null && pg.options[storyChoice.picked] && pg.options[storyChoice.picked].ok) return;
        storyChoice.picked = i2;
        if (window.SFX) window.SFX.play(pg.options[i2].ok ? "chime" : "softclick");
        render();
      };
    });
    if (okPicked) {
      var adv2 = app.querySelector("[data-story-next]");
      if (adv2) adv2.onclick = function () { storyIdx += 1; vnPage = -1; vnLine = 0; render(); };
    }
  }
  function renderBakerTopics() {

    var done = Core.bakerDone(S);
    var storyIntro = CASE.intro || {};
    var cast = (CASE.characters || []).slice(0, 5).map(function (c) {
      return '<li><strong>' + esc(c.name) + '</strong>：' + esc(c.desc || c.identity || c.summary || c.role || window.Casefile.html("Key people.")) + '</li>';
    }).join("");
    var relationText = (CASE.relations || []).slice(0, 4).map(function (r) {
      var from = (CASE.characters || []).find(function (c) { return c.id === r.from; });
      var to = (CASE.characters || []).find(function (c) { return c.id === r.to; });
      return '<li>' + esc((from ? from.name : r.from) + " · " + (r.type || window.Casefile.html("Relations")) + " · " + (to ? to.name : r.to)) + '</li>';
    }).join("");
    var cards = Object.keys(Core.TOPICS).map(function (k) {
      var t = Core.TOPICS[k], asked = S.facts.indexOf(t.fact) >= 0;
      return '<button class="topic ' + (asked ? "done" : "") + '" data-topic="' + k + '">' +
        '<div class="t">' + (asked ? "✓ " : "") + esc(t.label) + "</div>" +
        '<div class="r ' + (asked ? "" : "muted") + '">' + (asked ? "Testimony recorded · " : window.Casefile.html("Ask her. ")) +
        '<span class="num">' + esc(t.line) + "</span></div></button>";
    }).join("");
    var pm = PM("baker");
    app.innerHTML =
      topbar(pm.title || window.Casefile.html("Interview"), pm.tag || "") +
      ((CASE.story && CASE.story.generatedReader) ? '' : window.Casefile.html("<section class=\"briefing card\"><h3>Let's get to know this case first.</h3>")) +
      ((CASE.story && CASE.story.generatedReader) ? '' :
      '<p>' + esc(storyIntro.text || storyIntro.summary || "") + '</p>' +
      (cast ? window.Casefile.html("<h4>People.</h4><ul>") + cast + '</ul>' : '') +
      (relationText ? window.Casefile.html("<h4>Relationships</h4><ul>") + relationText + '</ul>' : '') +
      window.Casefile.html("<p class=\"muted\">These are the public contexts on which all actors at this stage can rely.</p></section>")) +
      '<p class="muted">' + esc(pm.intro || "") + "</p>" +
      '<div class="grid cols2" style="margin-top:14px">' + cards + "</div>" +
      '<div class="talkbox"><div id="dlg-log" class="dlg-log" aria-live="polite"></div>' +
      '<div class="freebox"><input id="npc-input" placeholder="' + esc(pm.askPlaceholder || window.Casefile.html("Free questions...")) + window.Casefile.html('" aria-label="自由提问" />') +
      '<button class="btn" id="npc-go">' + esc(pm.askButton || window.Casefile.html("Ask")) + "</button></div></div>" +
      '<div class="actions">' +
      '<button class="btn" id="to-explore">' +
      (done ? esc(pm.departDone || window.Casefile.html("Let's go.")) : esc(pm.departIncomplete || window.Casefile.html("Let's go."))) + "</button></div>";

    Array.prototype.forEach.call(app.querySelectorAll("[data-topic]"), function (b) {
      b.onclick = function () { askTopicWithReply(b.getAttribute("data-topic")); };
    });
    var go = document.getElementById("to-explore");
    go.onclick = function () {
      var r = Core.enterExplore(S);
      if (!r.ok) { announce(r.reason); return; }
      subview = "explore";
      announce(r.incomplete ? (PM("explore").arriveTextIncomplete || window.Casefile.html("Let's go.")) : (PM("explore").arriveText || window.Casefile.html("Let's go.")));
      render();
    };
    var ng = document.getElementById("npc-go");
    if (ng) ng.onclick = function () {
      var inp = document.getElementById("npc-input");
      if (inp && inp.value.trim()) handleNpcTalk(inp.value, document.getElementById("dlg-log"));
      if (inp) inp.value = "";
    };
    var ni = document.getElementById("npc-input");
    if (ni) ni.onkeydown = function (e) {
      if (e.key === "Enter" && ni.value.trim()) { handleNpcTalk(ni.value, document.getElementById("dlg-log")); ni.value = ""; }
    };
  }

  // 话题问询：展示海伦的回答与神态，证词入卷；自由提问命中同一事实时同样计数
  function askTopicWithReply(topicId) {
    var r = Core.askTopic(S, topicId);
    var pm = PM("baker");
    var ans = (Core.TOPICS[topicId] && Core.TOPICS[topicId].answer) || {};
    if (r.evaded && r.text) { ans = { reply: r.text, beat: window.Casefile.html("She's hiding something.") }; }
    else if (r.truthText) { ans = { reply: r.truthText, beat: window.Casefile.html("You pierced his cover-- the truth is the exit.") }; }
    var log = document.getElementById("dlg-log");
    if (log) {
      var html = '<div class="turn"><span class="who">' + esc(pm.askerLabel || window.Casefile.html("You")) + " · " + esc(r.label || topicId) + "</span>" +
        esc((pm.replyPrefix || "") + (r.label || "") + (pm.replySuffix || "")) + "</div>" +
        '<div class="turn her"><span class="who">' + esc(pm.personaName || "") + "</span>" + esc(ans.reply || "……") +
        (ans.beat ? '<div class="beat">' + esc(ans.beat) + "</div>" : "") +
        '<div class="num" style="margin-top:4px">' + esc(pm.recordedPrefix || "") + esc(r.line || "") + "</div></div>";
      if (ans.reply) Voice.speakAs("C01", ans.reply);
      log.insertAdjacentHTML("beforeend", html);
      log.scrollTop = log.scrollHeight;
    } else announce((pm.recordedPrefix || "") + (r.label || ""));
  }

  // ---- 场景勘察：大场景 + 图内热点 + 右侧窄栏（位置/出口/当前交互）----
  var interactText = ""; // 当前交互（右侧栏与场景字幕显示；进入新场景时重置为到达文案）
  // ---- 勘察缺口兜底：华生的记录代为补全（小说原文中华生全程在场）----
  function renderDedGap(gap) {
    var pe = PM("explore");
    var rows = gap.map(function (id) {
      return '<div class="ev"><div class="h">✓ <strong>' + esc(evLabel(id)) + '</strong> <span class="num">' + esc(evLine(id) || "") + "</span></div>" +
        '<div class="note muted">' + esc(Core.CLUES[id] ? (Core.CLUES[id].note || "") : window.Casefile.html("Holmes and Watson's joint survey record.")) + "</div></div>";
    }).join("");
    app.innerHTML =
      topbar(chapterTitle("explore"), pe.tag || "") +
      '<div class="card">' +
        window.Casefile.html("<h3>There are still gaps in the survey.</h3>") +
        window.Casefile.html("<p class=\"muted\">You can go back to the scene and review it yourself or replace it with Watson's records.</p>") +
        rows +
        '<div class="actions">' +
          window.Casefile.html("<button class=\"btn ghost\" id=\"gap-back\">Go back to the scene and check it out.</button>") +
          window.Casefile.html("<button class=\"btn\" id=\"gap-watson\">We'll have Watson take the record and enter the questioning.</button>") +
        "</div>" +
      "</div>";
    document.getElementById("gap-back").onclick = function () { render(); };
    document.getElementById("gap-watson").onclick = function () {
      gap.forEach(function (id) {
        if (S.clues.indexOf(id) < 0) S.clues.push(id);
        if (Core.CLUES[id] && Core.CLUES[id].unlocksFact && S.facts.indexOf(Core.CLUES[id].unlocksFact) < 0) S.facts.push(Core.CLUES[id].unlocksFact);
      });
      S.phase = "deduce"; deduceStage = "conflicts"; interactText = ""; render();
    };
  }
  function renderExplore() {
    var pe = PM("explore");
    var locs = Core.LOCATIONS;
    var loc = locs[S.location];
    var meta = loc.hotspotsMeta || {};
    var allClueIds = Object.keys(Core.CLUES);
    var coreClueIds = allClueIds.filter(function (id) { return Core.CLUES[id].core !== false; });
    var foundCount = S.clues.length;
    var coreFoundCount = coreClueIds.filter(function (id) { return S.clues.indexOf(id) >= 0; }).length;
    var totalClues = coreClueIds.length;
    var sceneFound = loc.hotspots.filter(function (cid) { return S.clues.indexOf(cid) >= 0; }).length;

    var hotspots = loc.hotspots.map(function (cid) {
      var m = meta[cid] || { x: 50, y: 50, w: 14, h: 12 };
      var found = S.clues.indexOf(cid) >= 0;
      return '<button class="hs ' + (found ? "found" : "") + '" data-hot="' + cid + '" style="left:' + m.x + "%;top:" + m.y + "%;width:" + m.w + "%;height:" + m.h + '%" title="' + esc(Core.CLUES[cid].title) + '">' +
        '<span class="hs-dot"></span><span class="hs-label">' + (found ? "⁇ Archived... " : window.Casefile.html("Investigations . ")) + esc(Core.CLUES[cid].title) + "</span></button>";
    }).join("");

    var exits = (loc.exits || []).filter(function (k) { return locs[k]; }).map(function (k) {
      return '<button class="exit-btn" data-exit="' + k + '"><span class="arrow">→</span> ' + esc(locs[k].name) + "</button>";
    }).join("");

    var companion = (CASE.characters || []).find(function (c) { return c.id === loc.companion; });
    var companionName = companion ? companion.name : "";
    var unasked = Object.keys(Core.TOPICS).filter(function (k) { return S.facts.indexOf(Core.TOPICS[k].fact) < 0; });
    var followup = (companionName && unasked.length)
      ? '<div class="followup"><span class="num">' + esc(pe.followupLabel || window.Casefile.html("Question:")) + "</span>" + unasked.map(function (k) {
          return '<button class="hot" data-ask="' + k + '">' + esc(Core.TOPICS[k].label) + "</button>";
        }).join("") + "</div>"
      : "";
    var kc = knowledgeFor(S.location);
    var knowledgeBtn = kc ? "<button class=\"btn ghost\" id=\"kc-open\">To find knowledge.</button>" : "";

    app.innerHTML =
      topbar(loc.name, pe.tag || "") +
      '<div class="scene-layout2">' +
        '<div class="scene-stage">' +
          '<img class="scene-big" src="' + assetPath("scenes", S.location) + '" alt="' + esc(loc.name) + '" onerror="this.classList.add(\'missing\');this.nextElementSibling.classList.add(\'show\')">' +
          window.Casefile.html("<div class=\"scene-missing\">The scene is being generated or is not available for the time being<br><small>The investigation points and the reasoning are still available.</small></div>") +
          hotspots +
          '<div class="scene-caption">' + esc(interactText || loc.arriveText || loc.desc || "") + "</div>" +
        "</div>" +
        '<aside class="scene-side">' +
          '<h3>' + esc(loc.name) + "</h3>" +
          '<p class="muted" style="font-size:13px">' + esc(loc.arriveText || "") + "</p>" +
          window.Casefile.html("<div class=\"side-block\"><span class=\"num\">Exports</span><div class=\"exits\">") + (exits || window.Casefile.html("<span class=\"muted\">(none)</span>")) + "</div></div>" +
          (companionName ? window.Casefile.html("<div class=\"side-block\"><span class=\"num\">I'm here.</span><button class=\"hot\" id=\"talk-open\">⁇ and") + esc(companionName) + window.Casefile.html("Talk.</button>") +
            '<div class="followup"><span class="num">' + esc(pe.followupLabel || window.Casefile.html("Question:")) + "</span>" +
            Object.keys(Core.TOPICS).map(function (k) {
              var asked = S.facts.indexOf(Core.TOPICS[k].fact) >= 0;
              return '<button class="hot' + (asked ? " found" : "") + '" data-ask="' + k + '">' + (asked ? "✓ " : "") + esc(Core.TOPICS[k].label) + "</button>";
            }).join("") + "</div></div>" : "") +
          (knowledgeBtn ? '<div class="side-block">' + knowledgeBtn + "</div>" : "") +
          window.Casefile.html("<div class=\"side-block evidence-block\"><span class=\"num\">Evidence Wall</span>") +
            '<div class="evidence-summary"><strong>' + coreFoundCount + " / " + totalClues + window.Casefile.html("</strong><span>Key Threads Archived</span></div>") +
            window.Casefile.html("<div class=\"evidence-meter\" aria-label=\"Progress in the collection of key leads\"><span style=\"width:") + (totalClues ? Math.round(coreFoundCount / totalClues * 100) : 0) + '%"></span></div>' +
            window.Casefile.html("<p class=\"evidence-help\">Click on the golden hotspot in the scene to get a clue when you first look at it; green hotspot means it's archived. This scene has been discovered ") + sceneFound + ' / ' + loc.hotspots.length + window.Casefile.html(" In one investigation point, the evidence wall captures both key leads and exclusions.</p>") +
            window.Casefile.html("<button class=\"hot\" id=\"side-wall\">Open the evidence wall.</button></div>") +
          (window.SFX ? window.Casefile.html("<div class=\"side-block\"><button class=\"btn ghost\" id=\"sfx-toggle\" style=\"width:100%\">Sound:") + (window.SFX.isMuted() ? "Off" : window.Casefile.html("Open")) + "</button></div>" : "") +
          '<div class="actions"><button class="btn" id="to-deduce" ' + (S.clues.length > 0 ? "" : 'aria-disabled="true"') + ">" +
            esc(pe.deduceButton || window.Casefile.html("Packing up the clues.")) + "</button></div>" +
        "</aside>" +
      "</div>";

    Array.prototype.forEach.call(app.querySelectorAll("[data-hot]"), function (b) {
      b.onclick = function () {
        var cid2 = b.getAttribute("data-hot");
        var r = Core.examine(S, cid2);
        if (!r.ok) { announce(window.Casefile.html("There's nothing here.")); return; }
        if (r.first) {
          syncEvidence(cid2);
          announce((pe.foundTemplate || "Clue discovered: {title}").replace("{title}", r.clue.title) + (r.extraFact ? (pe.motiveUnlockSuffix || "") : ""));
        }
        openClueCloseup(r, cid2); // 特写卡收尾：关闭时统一写 interactText 并重渲染
      };
    });
    Array.prototype.forEach.call(app.querySelectorAll("[data-exit]"), function (b) {
      b.onclick = function () {
        var r = Core.moveTo(S, b.getAttribute("data-exit"));
        if (r.ok) { interactText = ""; announce(window.Casefile.html("Go ahead.") + r.name); }
        render();
      };
    });
    Array.prototype.forEach.call(app.querySelectorAll("[data-ask]"), function (b) {
      b.onclick = function () {
        var k = b.getAttribute("data-ask");
        var ans = (Core.TOPICS[k] && Core.TOPICS[k].answer) || {};
        var r = Core.askTopic(S, k);
        if (r.ok) interactText = (companionName || window.Casefile.html("Her.")) + "：「" + (ans.reply || "").slice(0, 50) + ". . . . . . . . . .";
        render();
      };
    });
    var talk = document.getElementById("talk-open");
    if (talk) talk.onclick = function () { openTalkOverlay(companion); };
    var sw = document.getElementById("side-wall");
    if (sw) sw.onclick = function () { openWall(); };
    var st2 = document.getElementById("sfx-toggle");
    if (st2) st2.onclick = function () {
      var muted = window.SFX.toggle();
      st2.textContent = window.Casefile.html("Sound:") + (muted ? "Off" : window.Casefile.html("Open"));
      if (!muted) window.SFX.play("softclick");
    };
    var ko = document.getElementById("kc-open");
    if (ko) ko.onclick = function () { openKnowledge(kc); };
    var d = document.getElementById("to-deduce");
    d.onclick = function () {
      if (S.clues.length === 0) { announce(pe.collectFirst || window.Casefile.html("Find some evidence at the scene first.")); return; }
      var gap = [];
      Core.CHAIN_SLOTS.forEach(function (sl) {
        (sl.accept || []).forEach(function (id) {
          if (heldEvidence().indexOf(id) < 0 && gap.indexOf(id) < 0) gap.push(id);
        });
      });
      if (gap.length) { renderDedGap(gap); return; }
      S.phase = "deduce"; deduceStage = "conflicts"; interactText = ""; render();
    };
  }

  // ---- 证据特写卡：道具特写图（或场景推镜）+ 原文引文 + 材质音效，首次发现更隆重 ----
  function clueMediaOf(id) {
    var m = CASE.clueMedia || {};
    return { prop: m.props && m.props[id], sfx: m.sfx && m.sfx[id] };
  }
  // 场景推镜：以热点中心为焦点放大（transform-origin 定点，任何容器比例下都不脱靶）
  function cuZoomStyle(meta) {
    var scale = Math.max(2.2, Math.min(3.4, 90 / Math.max(meta.w || 14, 8)));
    return "transform:scale(" + scale + ");transform-origin:" + (meta.x || 50) + "% " + (meta.y || 50) + "%;";
  }
  function openClueCloseup(r, clueId) {
    var pe = PM("explore");
    var clue = r.clue || Core.CLUES[clueId] || {};
    var media = clueMediaOf(clueId);
    var loc = Core.LOCATIONS[S.location];
    var meta = (loc && loc.hotspotsMeta && loc.hotspotsMeta[clueId]) || { x: 50, y: 50, w: 14, h: 12 };
    var first = !!r.first;
    var body = first ? (clue.note || "") : (clue.inspect || clue.note || "");
    var q = clue.quote;

    var mediaHtml = media.prop
      ? '<img class="cu-img" src="assets/props/' + esc(media.prop) + '.jpg" alt="' + esc(clue.title) + '" onerror="this.classList.add(\'missing\')">'
      : '<img class="cu-img cu-zoom" src="' + assetPath("scenes", S.location) + '" alt="" style="' + cuZoomStyle(meta) + '" onerror="this.classList.add(\'missing\')">';

    var ov = el(window.Casefile.html("<div class=\"clue-closeup\" role=\"dialog\" aria-label=\"Evidence close-up.\">") +
      '<div class="cu-card">' +
        '<div class="cu-media">' + mediaHtml + window.Casefile.html("<button class=\"cu-close\" aria-label=\"Put it away.\">×</button></div>") +
        '<div class="cu-info">' +
          '<div class="cu-kicker num">' + esc(pe.evidenceTag || window.Casefile.html("Evidence files")) + (clue.line ? " · " + esc(clue.line) : "") + "</div>" +
          "<h3>" + esc(clue.title) + "</h3>" +
          '<p class="cu-note">' + esc(body) + "</p>" +
          (q ? '<blockquote class="cu-quote"><p>「' + esc(q.text) + '」</p><cite class="num">' + esc(CASE.meta.source || window.Casefile.html("Original Text")) + " · " + esc(q.line) + "</cite></blockquote>" : "") +
          '<div class="actions"><button class="btn" id="cu-ok">' + esc(first ? (pe.archiveButton || window.Casefile.html("• Enter the evidence wall.")) : (pe.closeButton || window.Casefile.html("Keep looking."))) + "</button></div>" +
        "</div>" +
      "</div></div>");
    document.body.appendChild(ov);
    // 防叠层：快速连点热点时，只保留最新一张特写卡
    Array.prototype.forEach.call(document.querySelectorAll(".clue-closeup"), function (old) {
      if (old !== ov) old.parentNode.removeChild(old);
    });
    if (window.SFX) {
      if (first) { window.SFX.play("chime"); if (media.sfx) window.SFX.play(media.sfx); }
      else window.SFX.play("softclick");
    }
    var close = function () {
      if (!ov.parentNode) return;
      ov.parentNode.removeChild(ov);
      interactText = (first ? "Evidence obtained . " : window.Casefile.html("Archived . ")) + clue.title + "：" + body;
      render();
    };
    ov.querySelector(".cu-close").onclick = close;
    ov.querySelector("#cu-ok").onclick = close;
    ov.onclick = function (e) { if (e.target === ov) close(); };
    var onEsc = function (e) { if (e.key === "Escape") { document.removeEventListener("keydown", onEsc); close(); } };
    document.addEventListener("keydown", onEsc);
  }

  // ---- 场景内对话浮层：立绘 + 追问 + 自由输入 + 出示证据 + 情绪表现 + 结束对话 ----
  // 情绪 → 台词卡片边线色调（tense 紧张/发怒、sad 悲伤、soft 缓和）；未知词不染色
  function emotionClass(em) {
    var s = String(em || "");
    if (/怒|狠|angry|咬/i.test(s)) return " em-tense";
    if (/怕|惧|紧|抖|tense|fear/i.test(s)) return " em-tense";
    if (/悲|哭|泪|sad/i.test(s)) return " em-sad";
    if (/笑|温|轻|soft/i.test(s)) return " em-soft";
    return "";
  }
  function openTalkOverlay(companion) {
    var ov = document.getElementById("talk-overlay");
    if (!ov || !companion) return;
    var pmB = PM("baker");
    var bustIdx = -1;
    (CASE.characters || []).forEach(function (c, i) { if (c.id === companion.id) bustIdx = i; });
    var bust = assetPath("characters", companion.id, bustIdx);
    // 本轮对话的多轮记忆 + 出示证据候选（已掌握的线索，最多展示 8 条）
    var talkHistory = [];
    var showable = heldEvidence().filter(function (id) { return Core.CLUES[id]; }).slice(-8);
    ov.querySelector(".talk-body").innerHTML =
      '<img class="talk-sprite" src="' + bust + '" alt="" onerror="this.style.display=\'none\'">' +
      '<div class="talk-main"><h3>' + esc(companion.name) + '</h3><div id="talk-log" class="dlg-log"></div>' +
      '<div class="followup">' + Object.keys(Core.TOPICS).map(function (k) {
        var asked = S.facts.indexOf(Core.TOPICS[k].fact) >= 0;
        return '<button class="hot' + (asked ? " found" : "") + '" data-t-ask="' + k + '">' + (asked ? "✓ " : "") + esc(Core.TOPICS[k].label) + "</button>";
      }).join("") + "</div>" +
      (showable.length ? '<div class="followup"><span class="num">' + esc(pmB.showLabel || window.Casefile.html("Proof of:")) + "</span>" +
        showable.map(function (id) {
          return '<button class="hot" data-t-show="' + id + '">' + esc(evLabel(id)) + "</button>";
        }).join("") + "</div>" : "") +
      '<div class="freebox"><input id="talk-input" placeholder="' + esc(pmB.askPlaceholder || window.Casefile.html("Free questions...")) + '" />' +
      '<button class="btn" id="talk-go">' + esc(pmB.askButton || window.Casefile.html("Speak")) + "</button>" +
      window.Casefile.html("<button class=\"btn ghost\" id=\"talk-end\">Closure of the dialogue</button></div></div>");
    ov.classList.remove("hidden");
    var logEl = function () { return document.getElementById("talk-log"); };
    var push = function (who, text) { talkHistory.push({ who: who, text: String(text || "").slice(0, 160) }); if (talkHistory.length > 12) talkHistory.shift(); };
    var scrollLog = function () { var node = logEl(); if (node) node.scrollTop = node.scrollHeight; };
    var askTopic = function (k) {
      var replay = S.facts.indexOf(Core.TOPICS[k].fact) >= 0; // 是否为已记录证词的复述
      var r = Core.askTopic(S, k);
      var ans = (Core.TOPICS[k] && Core.TOPICS[k].answer) || {};
      push("you", r.label || k); push("me", ans.reply || "");
      logEl().insertAdjacentHTML("beforeend",
        '<div class="turn"><span class="who">' + esc(pmB.askerLabel || window.Casefile.html("You")) + " · " + esc(r.label || k) + "</span>" +
        esc((pmB.replyPrefix || "") + (r.label || "") + (pmB.replySuffix || "")) + "</div>" +
        '<div class="turn her"><span class="who">' + esc(companion.name) + (replay ? "(repeated testimony)" : "") + "</span>" + esc(ans.reply || "……") +
        (ans.beat ? '<div class="beat">' + esc(ans.beat) + "</div>" : "") + "</div>");
      scrollLog();
      interactText = (companion.name || window.Casefile.html("Her.")) + "：「" + (ans.reply || "").slice(0, 50) + "……」";
    };
    Array.prototype.forEach.call(ov.querySelectorAll("[data-t-ask]"), function (b) {
      b.onclick = function () { askTopic(b.getAttribute("data-t-ask")); };
    });
    // 请求上下文：调查进展、关系浮值、关键旗标、多轮历史 —— 让角色的反应跟着局面走
    function agentContext() {
      var rel = (S.relationships && S.relationships[companion.id]) || null;
      if (!rel) { var ks = Object.keys(S.relationships || {}); rel = ks.length ? S.relationships[ks[0]] : { trust: 0, suspicion: 0 }; }
      return {
        phase: S.phase, location: Core.LOCATIONS[S.location].name,
        knownFacts: (companion.knowledge && companion.knowledge.knownFacts) || [],
        discoveredFacts: S.facts.slice(-20), flags: S.flags.slice(-6),
        relationship: { trust: rel.trust || 0, suspicion: rel.suspicion || 0 },
        recent: S.choices.slice(-3), history: talkHistory.slice(-6)
      };
    }
    var sendFree = function (evidenceId) {
      var inp = document.getElementById("talk-input");
      var text = evidenceId ? "" : (inp && inp.value.trim());
      if (!text && !evidenceId) return;
      if (inp) inp.value = "";
      var hit = evidenceId ? null : localParseTopicOnly(text);
      // 已记录过的证词不再复读——交给角色自然应答，证词文件里已经有了
      if (hit && S.facts.indexOf(Core.TOPICS[hit].fact) >= 0) hit = null;
      var turn = '<div class="turn"><span class="who">' + esc(pmB.askerLabel || window.Casefile.html("You")) + "</span>" +
        esc(evidenceId ? window.Casefile.html("(Purpose:") + evLabel(evidenceId) + "）" : String(text).slice(0, 120)) + "</div>";
      var fbList = (CASE.fallbackTexts && CASE.fallbackTexts.dialogue && CASE.fallbackTexts.dialogue[companion.id]) || ["……"];
      var fb = fbList[hash(text || evidenceId || "") % fbList.length];
      var extra = "";
      if (hit) {
        var res = Core.askTopic(S, hit);
        if (res.ok) {
          extra = window.Casefile.html("<div class=\"num\">The testimony has been recorded. ") + esc(res.label) + "</div>";
          announce(window.Casefile.html("Testimonies have been recorded:") + res.label);
        }
      }
      var payload = { mode: evidenceId ? "show" : "dialogue", caseSlug: CASE_SLUG, personaId: companion.id,
        input: text, evidence: evidenceId || undefined, context: agentContext() };
      var renderReply = function (j, note) {
        var reply = (j && j.ok && j.dialogue) ? j.dialogue : fb;
        push("you", evidenceId ? window.Casefile.html("(Purpose:") + evLabel(evidenceId) + "）" : text);
        push("me", reply);
        Voice.speakAs("C01", reply);
        logEl().insertAdjacentHTML("beforeend", turn + '<div class="turn her' + emotionClass(j && j.emotion) + '"><span class="who">' + esc(companion.name) + "</span>" +
          (note ? '<span class="muted num">〔' + esc(note) + "〕</span> " : "") + esc(reply) + extra + "</div>");
        scrollLog();
      };
      // 瞬时失败（服务重启/网络抖动）自动重试一次；仍失败才用备用应答，且明确标注线路状态，不冒充角色本人
      var attempt = function (triesLeft) {
        fetch("/api/agent/act", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
          .then(function (r) { return r.json(); })
          .then(function (j) {
            if (j && j.ok && j.dialogue) renderReply(j, j.degraded ? "Intercom murmur, backup response." : "");
            else if (triesLeft > 0) setTimeout(function () { attempt(triesLeft - 1); }, 700);
            else renderReply(null, window.Casefile.html("Intercom's down. Backup response."));
          })
          .catch(function () {
            if (triesLeft > 0) setTimeout(function () { attempt(triesLeft - 1); }, 700);
            else renderReply(null, window.Casefile.html("Intercom's down. Backup response."));
          });
      };
      attempt(1);

    };
    Array.prototype.forEach.call(ov.querySelectorAll("[data-t-show]"), function (b) {
      b.onclick = function () { sendFree(b.getAttribute("data-t-show")); };
    });
    document.getElementById("talk-go").onclick = function () { sendFree(null); };
    document.getElementById("talk-input").onkeydown = function (e) { if (e.key === "Enter" && this.value.trim()) sendFree(null); };
    document.getElementById("talk-end").onclick = function () { ov.classList.add("hidden"); render(); };
  }


  function sceneDesc(loc) {
    return (Core.LOCATIONS[loc] && Core.LOCATIONS[loc].desc) || "";
  }

  // 关键线索用于进度口径；core=false 的排除项仍会显示在墙上，但不占 0 / 8 分母。
  function totalCoreCluesForWall() {
    return Object.keys(Core.CLUES).filter(function (id) { return Core.CLUES[id].core !== false; }).length;
  }
  function coreFoundCountForWall() {
    return Object.keys(Core.CLUES).filter(function (id) {
      return Core.CLUES[id].core !== false && S.clues.indexOf(id) >= 0;
    }).length;
  }

  function renderWall() {
    if (S.clues.length === 0 && S.facts.length === 0)
      return window.Casefile.html("<p class=\"muted\">There's no evidence yet.</p>");
    var facts = S.facts.map(function (f) {
      return '<div class="ev"><div class="h">' + esc(evLabel(f)) +
        ' <span class="num">' + esc(evLine(f)) + "</span></div></div>";
    }).join("");
    var clues = S.clues.map(function (id) {
      var c = Core.CLUES[id];
      var record = S.clueRecords && S.clueRecords[id];
      var origin = record && Core.LOCATIONS[record.location]
        ? window.Casefile.html("Found in ") + Core.LOCATIONS[record.location].name
        : window.Casefile.html("Survey secured.");
      return '<div class="ev"><div class="h">' + (c.core ? "<span class=\"badge\">Chile</span>" : "") +
        "<strong>" + esc(c.title) + '</strong> <span class="num">' + esc(c.line) + "</span></div>" +
        '<div class="note muted">' + esc(c.note) + "</div>" +
        '<div class="ev-origin">' + esc(origin) + window.Casefile.html(" • Automatically save after first viewing</div></div>");
    }).join("");
    return facts + clues;
  }

  // ---- 决策打断屏（关键分歧：选项带决策维度，入 ChoiceRecord）----
  function renderDecision(p) {
    var bridge = p.bridge || window.Casefile.html("You have completed this phase of your investigation. You will review the information that has been confirmed before deciding what to do next.");
    var pd1 = PM("decision");
    // 与该决策直接相关的发现（when 门控命中项 ∩ 已掌握）——让选择有据可依，而非凭空站队
    var when = p.when || {};
    var related = heldEvidence().filter(function (id) {
      return (when.afterClues || []).indexOf(id) >= 0 || (when.afterFacts || []).indexOf(id) >= 0;
    });
    var relatedHtml = related.length
      ? '<div class="decision-related"><span class="num">' + esc(pd1.relatedLabel || window.Casefile.html("On this matter, you have learned that:")) + "</span>" +
        related.map(function (id) {
          return '<span class="chip chip-static">' + esc(evLabel(id)) + (evLine(id) ? ' <span class="num">' + esc(evLine(id)) + "</span>" : "") + "</span>";
        }).join("") + "</div>"
      : "";
    var cards = p.options.map(function (o) {
      return '<button class="btn decision-opt" data-decide="' + o.id + '">' + esc(o.label) +
        '<div class="dim">' + o.dimensions.map(function (d) { return esc(d.side); }).join(" · ") + "</div></button>";
    }).join("");
    app.innerHTML =
      topbar(p.prompt.slice(0, 18) + "…", pd1.tag || window.Casefile.html("A turning point")) +
      window.Casefile.html("<div class=\"decision card\"><div class=\"decision-bridge\"><strong>This is where it goes.</strong><p>") + esc(bridge) + '</p>' +
      window.Casefile.html("<p class=\"muted\">Confirmed:") + esc((S.clues || []).map(function (id) { return Core.CLUES[id] && Core.CLUES[id].title; }).filter(Boolean).slice(-5).join("、") || window.Casefile.html("(not yet)")) + "</p>" +
      relatedHtml + '</div>' +
      '<div class="decision-context"><h3>' + esc(p.prompt) + "</h3>" +
      '<div class="decision-opts">' + cards + "</div>" +
      '<div class="actions"><button class="btn ghost" id="decision-defer">' + esc(pd1.deferLabel || window.Casefile.html("I haven't thought about it yet. Let's go back to the scene.")) + "</button></div>" +
      '<p class="muted num">' + esc(pd1.recordNote || "") + "</p></div></div>";
    Array.prototype.forEach.call(app.querySelectorAll("[data-decide]"), function (b) {
      b.onclick = function () {
        var r = Core.decide(S, p.id, b.getAttribute("data-decide"));
        if (r.ok) announce(r.line || window.Casefile.html("Selection effective")); else announce(r.reason || window.Casefile.html("Selection Failed"));
        render();
      };
    });
    document.getElementById("decision-defer").onclick = function () {
      // 暂缓：记下当前线索数，回到现场；再有任何新发现，这个分歧会重新来问你
      snooze = { id: p.id, cluesSeen: (S.clues || []).length };
      announce(window.Casefile.html("Let's continue the investigation - when you have more, you'll be asked about it."));
      render();
    };
  }

  // ---- 自由行动：本地解析优先（确定性），歧义才问 LLM，提案必须命中白名单 ----
  function localParse(text) {
    var t = String(text || "").trim();
    if (!t) return null;
    var loc = Core.LOCATIONS[S.location];
    for (var i = 0; i < loc.hotspots.length; i++) {
      var id = loc.hotspots[i];
      if (/调查|查看|检查|细看|研究|搜/.test(t) && (t.indexOf(Core.CLUES[id].title) >= 0 || Core.CLUES[id].title.indexOf(t.replace(/调查|查看|检查|细看|研究|搜/g, "").trim()) >= 0 && t.replace(/调查|查看|检查|细看|研究|搜/g, "").trim().length >= 2))
        return { type: "examine", target: id };
    }
    for (var k in Core.TOPICS) {
      var tp = Core.TOPICS[k];
      if (/问|询问|打听|聊|说/.test(t) && (t.indexOf(tp.label.slice(0, 3)) >= 0 || t.indexOf(tp.label) >= 0))
        return { type: "ask", target: k };
    }
    for (var lk in Core.LOCATIONS) {
      if (/去|前往|移动|回/.test(t) && t.indexOf(Core.LOCATIONS[lk].name.slice(0, 2)) >= 0)
        return { type: "move", target: lk };
    }
    return null;
  }
  function applyProposal(prop) {
    if (!prop) return false;
    if (prop.type === "examine") {
      var r = Core.examine(S, prop.target);
      if (r.ok) { syncEvidence(prop.target); announce(window.Casefile.html("Find a clue:") + r.clue.title); render(); return true; }
    } else if (prop.type === "ask") {
      var r2 = Core.askTopic(S, prop.target);
      if (r2.ok) { announce(window.Casefile.html("Question:") + r2.label); render(); return true; }
    } else if (prop.type === "move") {
      var r3 = Core.moveTo(S, prop.target);
      if (r3.ok) { announce(window.Casefile.html("Go ahead.") + r3.name); render(); return true; }
    }
    return false;
  }
  function freeFallback() {
    var fb = (CASE.fallbackTexts && CASE.fallbackTexts.actionRefuse) || [window.Casefile.html("This road is not going to work.")];
    return fb[(text || "").length % fb.length];
  }
  var text = "";
  function handleFreeAction(input) {
    text = String(input || "");
    var local = localParse(text);
    if (local && applyProposal(local)) return;
    var loc = Core.LOCATIONS[S.location];
    var allowed = {
      clues: loc.hotspots.filter(function (id) { return S.clues.indexOf(id) < 0; }),
      topics: Object.keys(Core.TOPICS).filter(function (k) { return S.facts.indexOf(Core.TOPICS[k].fact) < 0; }),
      locations: Object.keys(Core.LOCATIONS)
    };
    var payload = {
      mode: "action", input: text,
      context: { phase: S.phase, location: loc.name, knownFacts: S.facts.slice(-10), flags: S.flags.slice(-6),
        recent: S.choices.slice(-3), allowed: allowed }
    };
    fetch("/api/agent/act", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        if (j.ok && j.proposal && applyProposal(j.proposal)) return;
        announce((j.ok && j.dialogue) ? j.dialogue : freeFallback());
      })
      .catch(function () { announce(freeFallback()); }); // 模型失败/离线 → 预设文本，绝不白屏
  }

  // ---- NPC 自由对话（认知边界：LLM 只拿该人物 knownFacts；失败回预设台词）----
  function hash(s) { var h = 0; for (var i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }
  function handleNpcTalk(input, logEl) {
    var pb2 = PM("baker");
    var personaId = pb2.personaId || "C01";
    var ch = (CASE.characters || []).find(function (c) { return c.id === personaId; });
    var known = (ch && ch.knowledge && ch.knowledge.knownFacts) || [];
    var initLoc = (Core.LOCATIONS[S.location || Core.meta && ""] ? S.location : null);
    var payload = {
      mode: "dialogue", caseSlug: CASE_SLUG, personaId: personaId, input: String(input || "").slice(0, 200),
      context: { phase: S.phase, location: pb2.sceneContext || (initLoc && Core.LOCATIONS[initLoc].name) || "", knownFacts: known, flags: S.flags.slice(-6), recent: S.choices.slice(-3) }
    };
    var fb = (CASE.fallbackTexts && CASE.fallbackTexts.dialogue && CASE.fallbackTexts.dialogue[personaId]) || ["……"];
    var fallback = fb[hash(String(input)) % fb.length];
    var turn = window.Casefile.html("<div class=\"turn\"><span class=\"who\">You</span>") + esc(String(input).slice(0, 120)) + "</div>";
    var record = function (reply, note) {
      // 自由提问命中预设话题 → 同一条事实计入证词，不必再点卡（反馈C第4条）；已记录过的不再复读
      var hit = localParseTopicOnly(input);
      var extra = "";
      if (hit && S.facts.indexOf(Core.TOPICS[hit].fact) >= 0) hit = null;
      if (hit) {
        var res = Core.askTopic(S, hit);
        if (res.ok) {
          extra = window.Casefile.html("<div class=\"num\" style=\"margin-top:4px\">The testimony has been recorded. ") + esc(res.label) + " · " + esc(res.line || "") + "</div>";
          var card = app.querySelector('[data-topic="' + hit + '"]');
          if (card) { card.classList.add("done");
            var r = card.querySelector(".r");
            if (r) { r.classList.remove("muted"); r.innerHTML = window.Casefile.html("Testimony recorded · <span class=\"num\">") + esc(res.line || "") + "</span>"; }
            var t = card.querySelector(".t");
            if (t && t.textContent.indexOf("✓") !== 0) t.textContent = "✓ " + t.textContent;
          }
        }
      }
      logEl.insertAdjacentHTML("beforeend", turn + '<div class="turn her"><span class="who">' + esc(pb2.personaName || window.Casefile.html("Role")) + "</span>" +
        (note ? '<span class="muted num">〔' + esc(note) + "〕</span> " : "") + esc(reply) + extra + "</div>");
      logEl.scrollTop = logEl.scrollHeight;
    };
    // 瞬时失败自动重试一次；仍失败才用备用应答，且明确标注线路状态，不冒充角色本人
    var attempt = function (triesLeft) {
      fetch("/api/agent/act", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (j && j.ok && j.dialogue) record(j.dialogue + (j.emotion ? "（" + j.emotion + "）" : ""), j.degraded ? "Intercom murmur, backup response." : "");
          else if (triesLeft > 0) setTimeout(function () { attempt(triesLeft - 1); }, 700);
          else record(fallback, window.Casefile.html("Intercom's down. Backup response."));
        })
        .catch(function () {
          if (triesLeft > 0) setTimeout(function () { attempt(triesLeft - 1); }, 700);
          else record(fallback, window.Casefile.html("Intercom's down. Backup response."));
        });
    };
    attempt(1);
  }
  // 仅匹配话题的本地解析（问询页用）
  function localParseTopicOnly(text) {
    var t = String(text || "");
    for (var k in Core.TOPICS) {
      var tp = Core.TOPICS[k];
      if (/问|讲|说|聊|口哨|哨|锁|闩|百叶|遗言|带子|斑点|搬|修缮|换房|墙/.test(t) &&
          (t.indexOf(tp.label.slice(0, 2)) >= 0 || tp.label.split(/[\s·]/).some(function (w) { return w.length >= 2 && t.indexOf(w) >= 0; })))
        return k;
    }
    return null;
  }

  // ---- 知识卡（知乎知识 → 游戏能力；官方 API 优先，预置池兜底）----
  function knowledgeFor(location) {
    return (CASE.knowledgeCards || []).find(function (kc) {
      return kc.point.location === location &&
        (!kc.point.requireClue || S.clues.indexOf(kc.point.requireClue) >= 0) &&
        !S.decided["k_" + kc.id];
    });
  }
  function openKnowledge(kc) {
    var ov = document.getElementById("world-overlay");
    ov.querySelector(".ov-body").innerHTML =
      window.Casefile.html("<h3>To find knowledge.</h3><p class=\"muted\">") + esc(kc.point.prompt) + "</p>" +
      window.Casefile.html("<div class=\"kc card\"><span class=\"badge\">Knowledge card</span> <strong>") + esc(kc.card.title) + "</strong>" +
      '<p class="muted">' + esc(kc.card.text) + window.Casefile.html("</p><p class=\"num\">Source:") + esc(kc.card.source) + window.Casefile.html(" :: Knowledge interface ") + (window.__sourceApiOk ? "Connected" : window.Casefile.html("Out of line.")) + "</p></div>" +
      window.Casefile.html("<div class=\"actions\"><button class=\"btn\" id=\"kc-apply\">Use this knowledge in the investigation.</button>") +
      window.Casefile.html("<button class=\"btn ghost\" id=\"kc-close\">Let it go first.</button></div>");
    ov.classList.remove("hidden");
    document.getElementById("kc-close").onclick = function () { ov.classList.add("hidden"); };
    document.getElementById("kc-apply").onclick = function () {
      var r = Core.applyKnowledge(S, kc.id);
      if (r.ok) {
        S.decided["k_" + kc.id] = "applied";
        announce(window.Casefile.html("Knowledge has been documented:") + r.label + window.Casefile.html("- It could be connected to the chain of reasoning."));
      }
      ov.classList.add("hidden");
      render();
    };
  }
  // ---- 收束质询状态：开场指认嫌疑人 + 逐环问答（answers[slotIndex]={picked,ok,tries}）----
  var interrogate = { step: -1, suspect: null, answers: {} };
  function resetInterrogate(fromSave) {
    var s = (fromSave && fromSave.interrogate) || null;
    interrogate.step = s ? s.step : -1;
    interrogate.suspect = s ? s.suspect : null;
    interrogate.answers = s ? (s.answers || {}) : {};
    interrogate.hintShown = false;
  }
  function benchDraft() {
    if (!bench.drafts.length)
      bench.drafts.push({ id: "B1", suspect: null, evidence: [], assigns: {}, statement: "", fb: null, committed: false });
    if (!bench.activeId || !bench.drafts.some(function (d) { return d.id === bench.activeId; }))
      bench.activeId = bench.drafts[0].id;
    return bench.drafts.filter(function (d) { return d.id === bench.activeId; })[0];
  }
  function acceptingSlots(evId) {
    return Core.CHAIN_SLOTS.filter(function (s) { return (s.accept || []).indexOf(evId) >= 0; });
  }
  // 质询：按证据与环节的真实支撑关系给分级反馈（支撑/错位/背景），数据全部来自 chainSlots/rejectReasons
  function benchFeedback(draft) {
    return draft.evidence.map(function (ev) {
      var a = draft.assigns[ev] || BG_KEY;
      var fits = acceptingSlots(ev);
      if (a === BG_KEY) {
        if (!fits.length) {
          var why = (CASE.rejectReasons || {})[ev];
          return { ev: ev, kind: "bg", text: window.Casefile.html("o Contextualized and conservative.") + (why || window.Casefile.html("It does not in itself constitute a modus operandi.")) };
        }
        return { ev: ev, kind: "mis", text: window.Casefile.html("Don't rush into the background -- it's actually holding.") + fits.map(function (s) { return s.label; }).join("」「") + "」。", suggest: fits[0].key };
      }
      var slot = null;
      Core.CHAIN_SLOTS.forEach(function (s) { if (s.key === a) slot = s; });
      if (slot && (slot.accept || []).indexOf(ev) >= 0)
        return { ev: ev, kind: "ok", text: "✓ 「" + slot.label + window.Casefile.html("* This ring is set up *") + evLabel(ev) + window.Casefile.html("It's really down here.") };
      if (fits.length)
        return { ev: ev, kind: "mis", text: window.Casefile.html("It's really pointing at the \"") + fits.map(function (s) { return s.label; }).join("」「") + window.Casefile.html("I can't get it.") + (slot ? slot.label : a) + window.Casefile.html("On."), suggest: fits[0].key };
      var why2 = (CASE.rejectReasons || {})[ev];
      return { ev: ev, kind: "mis", text: window.Casefile.html("This is actually a background/exclusion:") + (why2 || window.Casefile.html("It does not constitute any modus operandi.")), suggest: BG_KEY };
    });
  }
  // ---- 第三章：证词与物证 · 收束质询（一问一答，按当夜顺序重演案情）----
  var interrogateCompanion = function () {
    var cast = CASE.characters || [];
    return cast.filter(function (c) { return c.role === "detective"; })[0] || cast[0] || { id: "", name: window.Casefile.html("Peer investigators") };
  };
  function interrogateScript() {
    var pd = PM("deduce");
    return Core.CHAIN_SLOTS.map(function (slot, i) {
      var over = CASE.interrogation && CASE.interrogation[slot.key];
      return {
        i: i, key: slot.key, label: slot.label,
        prompt: (over && over.prompt) || (pd.hints && pd.hints[slot.key]) || window.Casefile.html("About '") + slot.label + window.Casefile.html("What do you have in mind?"),
        hint: (over && over.hint) || "",
        confirm: (over && over.confirm) || "✓ 「" + slot.label + window.Casefile.html("This ring, it's locked.")
      };
    });
  }
  // 每问的选项：该环正解（已掌握的）在前，再补已掌握的其它证据作干扰，至多 5 项
  function questionOptions(slotIndex) {
    var slot = Core.CHAIN_SLOTS[slotIndex];
    var held = heldEvidence();
    var seen = {}, opts = [];
    (slot.accept || []).forEach(function (id) {
      if (held.indexOf(id) >= 0 && !seen[id]) { seen[id] = 1; opts.push(id); }
    });
    held.forEach(function (id) { if (!seen[id] && opts.length < 5) { seen[id] = 1; opts.push(id); } });
    return opts;
  }
  function firstOpenQuestion() {
    for (var i = 0; i < Core.CHAIN_SLOTS.length; i++) if (!interrogate.answers[i]) return i;
    return -1;
  }
  function renderInterrogate() {
    var pd = PM("deduce");
    if (!Core.CHAIN_SLOTS.length) { deduceStage = "chain"; return renderChainRecap(); }
    if (!interrogate.suspect) return renderSuspectStep(pd);
    if (interrogate.step < 0 || interrogate.step >= Core.CHAIN_SLOTS.length) return renderInterrogateClosing(pd);
    return renderQuestionStep(pd);
  }
  function renderSuspectStep(pd) {
    var susScene = (CASE.interrogation && CASE.interrogation._suspects) || 'inn-night.jpg';
    var who = interrogateCompanion();
    var bust = assetPath("characters", who.id, (CASE.characters || []).indexOf(who));
    var suspects = (CASE.characters || []).filter(function (c) { return c.role !== "detective"; });
    var accBy = {};
    ((CASE.accusation || {}).options || []).forEach(function (o) { accBy[o.id] = o.line || ""; });
    app.innerHTML =
      topbar(chapterTitle("conflicts"), pd.tag || window.Casefile.html("Cross-examination")) +
      '<div class="q-stage"><img class="q-bust" src="' + bust + '" alt="" onerror="this.style.display=\'none\'">' +
      '<div class="q-main"><div class="q-who num">' + esc(who.name) + "</div>" +
      window.Casefile.html("<p class=\"q-line\">\"The evidence is on the table. Now tell me...<b>You think it's done?</b>Think again, and I'll follow your answer.\"</p>") +
      '<div class="q-opts">' + suspects.map(function (c) {
        var roleLabel = ({ culprit: window.Casefile.html("Suspect"), victim: window.Casefile.html("Parties"), witness: window.Casefile.html("Witnesses") })[c.role] || c.role || "";
        return '<button class="q-opt" data-q-suspect="' + c.id + '"><div class="q-sus-main"><b>' + esc(c.name) + '</b>' +
          '<div class="muted" style="font-size:12px;text-align:left">' + esc(accBy[c.id] || c.portrait || "") + '</div></div><span class="muted">' + esc(roleLabel) + "</span></button>";
      }).join("") + "</div>" +
      window.Casefile.html("<p class=\"muted num\" style=\"margin-top:14px\">This is your judgement and does not represent the truth — the truth is determined by the evidence behind it and by the final designation.</p>") +
      "</div></div></div>";
    var stg2 = app.querySelector(".vn-stage"); if (stg2) { stg2.scrollTop = 0; window.scrollTo(0, Math.max(0, stg2.getBoundingClientRect().top + window.pageYOffset - 8)); }
    Array.prototype.forEach.call(app.querySelectorAll("[data-q-suspect]"), function (b) {
      b.onclick = function () {
        interrogate.suspect = b.getAttribute("data-q-suspect");
        interrogate.step = firstOpenQuestion();
        render();
      };
    });
  }
  function renderQuestionStep(pd) {
    var q = interrogateScript()[interrogate.step];
    var qScene = (CASE.interrogation && CASE.interrogation[q.key] && CASE.interrogation[q.key].scene) || 'inn-night.jpg';
    var who = interrogateCompanion();
    var bust = assetPath("characters", who.id, (CASE.characters || []).indexOf(who));
    var opts = questionOptions(interrogate.step);
    var ans = interrogate.answers[interrogate.step];
    var answeredOk = ans && ans.ok;
    var feedback = "";
    if (ans && ans.picked) {
      var reason = (CASE.rejectReasons || {})[ans.picked];
      feedback = ans.ok
        ? '<div class="q-fb ok">' + esc(q.confirm) + "</div>"
        : '<div class="q-fb bad">「' + esc(evLabel(ans.picked)) + "？」" + esc(reason || window.Casefile.html("This one doesn't match this one -- think about it.")) + "</div>";
    }
    var dots = Core.CHAIN_SLOTS.map(function (s2, i) {
      var a = interrogate.answers[i];
      return '<span class="q-dot ' + (a ? (a.ok ? "ok" : "mis") : (i === interrogate.step ? "cur" : "")) + '"></span>';
    }).join("");
    var suspectName = ((CASE.characters || []).filter(function (c) { return c.id === interrogate.suspect; })[0] || {}).name || window.Casefile.html("Him.");
    app.innerHTML =
      topbar(chapterTitle("conflicts"), pd.tag || window.Casefile.html("Cross-examination")) +
      '<div class="vn-stage vn-tall"><div class="vn-bg" style="background-image:url(\'' + esc(storyAssetPath(qScene, "inn-night.jpg")) + '\')"></div>' +
      '<div class="vn-bg-fig" style="background-image:url(\'' + esc(storyAssetPath(qScene, "inn-night.jpg")) + '\')"></div>' +
      '<div class="q-progress num" data-q-slot="' + interrogate.step + "\" style=\"position:relative;z-index:2\">The chain of reasoning. <b>" + Object.keys(interrogate.answers).filter(function (k) { return interrogate.answers[k] && interrogate.answers[k].ok; }).length + "</b>/" + Core.CHAIN_SLOTS.length + dots + "</div>" +
      '<div class="q-stage q-stage-float"><img class="q-bust" src="' + bust + '" alt="" onerror="this.style.display=\'none\'">' +
      '<div class="q-main"><div class="q-who num">' + esc(who.name) + window.Casefile.html(" • Paragraph ") + (interrogate.step + 1) + window.Casefile.html(" Ring . ") + esc(q.label) + "</div>" +
      '<p class="q-line">「' + esc(q.prompt) + "」</p>" +
      (ans && !ans.ok && ans.tries > 1 ? window.Casefile.html("<p class=\"q-line muted\">\"You said yes.") + esc(suspectName) + "... well, go on.</p>" : "") +
      '<div class="q-opts">' + opts.map(function (id) {
        return '<button class="q-opt" data-q-opt="' + id + '"><b>' + esc(evLabel(id)) + "</b>" + (evLine(id) ? '<span class="num">' + esc(evLine(id)) + "</span>" : "") + "</button>";
      }).join("") +
      (interrogate.step > 0 ? "<button class=\"q-opt q-hint\" data-q-prev2=\"1\">The previous ring.</button>" : "") +
      window.Casefile.html("<button class=\"q-opt q-hint\" data-q-hint=\"1\">Let me think about it. Give me a hint.</button>") +
      window.Casefile.html("<button class=\"q-opt q-skip\" data-q-skip=\"1\">Zoo, this ring is left behind.</button></div>") +
      (interrogate.hintShown ? '<div class="q-fb hint">' + esc(q.hint || window.Casefile.html("Get back to the scene, put on the \"and the \"") + q.label + window.Casefile.html("\"It's not like I'm going to have to take a look at it.\"")) + "</div>" : "") +
      feedback +
      (answeredOk ? "<div class=\"actions\"><button class=\"btn\" data-q-next=\"1\">Next question.</button></div>" : "") +
      "</div></div></div>";
    var stg = app.querySelector(".vn-stage"); if (stg) { stg.scrollTop = 0; window.scrollTo(0, Math.max(0, stg.getBoundingClientRect().top + window.pageYOffset - 8)); }
    Array.prototype.forEach.call(app.querySelectorAll("[data-q-self]"), function (b) {
      b.onclick = function () {
        var v2 = b.getAttribute("data-q-self");
        var i3 = interrogate.step;
        var slot3 = Core.CHAIN_SLOTS[i3];
        var heldOk = (slot3.accept || []).filter(function (id) { return heldEvidence().indexOf(id) >= 0; })[0];
        if (v2 === "know" && heldOk) Core.setSlot(S, i3, heldOk); // 自认已解且掌握证词 → 入链
        interrogate.answers[i3] = { picked: v2 === "know" ? "Yes." : window.Casefile.html("I don't know."), ok: true, self: true, tries: 1 };
        if (window.SFX) window.SFX.play("softclick");
        render();
      };
    });
    var glo = app.querySelector("[data-q-goloc]");
    if (glo) glo.onclick = function () { S.phase = "explore"; render(); };
    var pv2 = app.querySelector("[data-q-prev2]");
    if (pv2) pv2.onclick = function () {
      if (interrogate.step > 0) { interrogate.step -= 1; interrogate.hintShown = false; delete interrogate.answers[interrogate.step]; Core.setSlot(S, interrogate.step, null); }
      render();
    };
    Array.prototype.forEach.call(app.querySelectorAll("[data-q-opt]"), function (b) {
      b.onclick = function () {
        var ev2 = b.getAttribute("data-q-opt");
        var i = interrogate.step;
        var slot = Core.CHAIN_SLOTS[i];
        var ok = (slot.accept || []).indexOf(ev2) >= 0;
        var prev = interrogate.answers[i] || { tries: 0 };
        interrogate.answers[i] = { picked: ev2, ok: ok, tries: (prev.tries || 0) + 1 };
        if (ok) Core.setSlot(S, i, ev2); // 正解才扣链；错选不入链，只给台词反驳
        interrogate.hintShown = false;
        render();
      };
    });
    var hb = app.querySelector("[data-q-hint]");
    if (hb) hb.onclick = function () { interrogate.hintShown = true; render(); };
    var sk = app.querySelector("[data-q-skip]");
    if (sk) sk.onclick = function () {
      interrogate.hintShown = false;
      interrogate.step = firstOpenQuestion() === interrogate.step ? Core.CHAIN_SLOTS.length : firstOpenQuestion();
      render();
    };
    var nx = app.querySelector("[data-q-next]");
    if (nx) nx.onclick = function () {
      interrogate.hintShown = false;
      var next = firstOpenQuestion();
      interrogate.step = next < 0 ? Core.CHAIN_SLOTS.length : next;
      render();
    };
  }
  function renderInterrogateClosing(pd) {
    var who = interrogateCompanion();
    var bust = assetPath("characters", who.id, (CASE.characters || []).indexOf(who));
    var suspectName = ((CASE.characters || []).filter(function (c) { return c.id === interrogate.suspect; })[0] || {}).name || window.Casefile.html("Him.");
    var okCount = Object.keys(interrogate.answers).filter(function (k) { return interrogate.answers[k] && interrogate.answers[k].ok; }).length;
    var unresolved = Core.CHAIN_SLOTS.map(function (s2, i) { return { i: i, label: s2.label }; })
      .filter(function (x) { return !interrogate.answers[x.i] || !interrogate.answers[x.i].ok; });
    var unresolvedHtml = unresolved.length
      ? window.Casefile.html("<p class=\"muted\" style=\"margin:8px 0\">And... ") + unresolved.length + window.Casefile.html(" The ring is still pending--</p>") +
        '<div class="q-opts">' + unresolved.map(function (x) {
          return '<button class="q-opt" data-q-reopen="' + x.i + "\">Question." + esc(x.label) + "」</button>";
        }).join("") +
        "<button class=\"q-opt\" data-q-back=\"1\">Go back to the scene and check it out.</button></div>"
      : window.Casefile.html("<p class=\"q-line\">\"Each of the eight rings is bound to the full...") + esc(suspectName) + window.Casefile.html("There is no room for argument. And this is what will be done tonight.\"</p>");
    app.innerHTML =
      topbar(chapterTitle("conflicts"), pd.tag || window.Casefile.html("Cross-examination")) +
      '<div class="q-stage"><img class="q-bust" src="' + bust + '" alt="" onerror="this.style.display=\'none\'">' +
      '<div class="q-main"><div class="q-who num">' + esc(who.name) + window.Casefile.html(" • Closure</div>") +
      window.Casefile.html("<p class=\"q-line\">\"You identified him.") + esc(suspectName) + window.Casefile.html("Eight steps. You've got it. ") + okCount + window.Casefile.html(" A few.</p>") +
      unresolvedHtml +
      '<div class="actions">' +
        '<button class="btn" data-interrogate-submit="1">' + esc(pd.submit || window.Casefile.html("Quit it — submit this chain of reasoning and identify it in court.")) + "</button>" +
      "</div></div></div>";
    Array.prototype.forEach.call(app.querySelectorAll("[data-q-reopen]"), function (b) {
      b.onclick = function () {
        interrogate.step = parseInt(b.getAttribute("data-q-reopen"), 10);
        delete interrogate.answers[interrogate.step];
        render();
      };
    });
    var back = app.querySelector("[data-q-back]");
    if (back) back.onclick = function () { S.phase = "explore"; render(); };
    var sub = app.querySelector("[data-interrogate-submit]");
    if (sub) sub.onclick = function () {
      Core.submitChain(S);            // 引擎裁决 + 进入 deduce
      deduceStage = "chain";          // 指认屏之后直接进第四章复盘
      render();                       // accusationPending 会在 render 顶部拦截出指认屏
    };
  }

  // ---- 仪式/和解准备：把故事中的承诺逐项带入下一章，不再伪装成证据链 ----
  function renderRitual() {
    var held = heldEvidence();
    var v = S.chainVerdict;
    var pd2 = PM("deduce");
    var hintMap = pd2.hints || pd2.requirementHints || {};
    var slots = Core.CHAIN_SLOTS.map(function (slot, i) {
      var cur = S.chain[i];
      var sv = v && v.slots[i];
      var candidateIds = (slot.choices || held).filter(function (id, index, list) {
        return list.indexOf(id) === index;
      });
      var options = candidateIds.length ? candidateIds.map(function (id) {
        var have = held.indexOf(id) >= 0;
        var selected = cur === id;
        return '<button type="button" class="ritual-option ' + (selected ? "selected" : "") + (!have ? " locked" : "") + '" ' +
          (have ? 'data-ritual-slot="' + i + '" data-ritual-id="' + esc(id) + '"' : "disabled") + '>' +
          '<span class="ritual-option-head"><strong>' + (selected ? "✓ " : !have ? "Locked... " : "") + esc(evLabel(id)) + '</strong><span class="num">' + esc(evLine(id)) + '</span></span>' +
          '<span class="ritual-option-note">' + esc(have ? evHint(id) : window.Casefile.html("I haven't found this in the story yet.")) + '</span></button>';
      }).join("") : window.Casefile.html("<div class=\"ritual-empty\">This is a story that has not been used yet, so go back to the scene.</div>");
      var verdict = sv ? '<div class="ritual-verdict ' + (sv.ok ? "ok" : "bad") + '">' +
        (sv.ok ? "Zen, this commitment is in place." : "✗ " + esc(sv.reason || window.Casefile.html("I can't get this material."))) + "</div>" : "";
      return '<section class="ritual-item ' + (sv ? (sv.ok ? "ok" : "bad") : "") + '">' +
        '<div class="ritual-item-title"><span class="ritual-index">0' + (i + 1) + '</span><div><h3>' + esc(slot.label) + '</h3>' +
        '<p>' + esc(slot.hint || hintMap[slot.key] || window.Casefile.html("Choose a true commitment from the story.")) + '</p></div></div>' +
        '<div class="ritual-options">' + options + '</div>' + verdict + '</section>';
    }).join("");
    var allOk = v && v.ok;
    app.innerHTML =
      topbar(pd2.title || window.Casefile.html("Prepare for ceremony."), pd2.tag || "") +
      '<p class="muted ritual-lead">' + esc(pd2.intro || window.Casefile.html("It's not about collating evidence, it's about deciding what you're going to take to the next scene.")) + '</p>' +
      '<div class="ritual-board">' + slots + '</div>' +
      (v ? '<p class="ritual-summary ' + (allOk ? "ok" : "bad") + '">' +
        (allOk ? esc(pd2.allOk || window.Casefile.html("All three commitments are ready.")) : esc(pd2.notOk || window.Casefile.html("There is another commitment that is not really understood."))) + '</p>' : "") +
      (roomCode ? "<div class=\"card room-vote\"><strong>Collaborative proposals</strong><p class=\"muted\">Select the action you support, the votes in the room will be synchronized.</p><button class=\"btn\" data-vote=\"enter\">Let's go to the next scene.</button><button class=\"btn ghost\" data-vote=\"submit\">Make sure you're ready.</button><div id=\"vote-count\" class=\"num\"></div></div>" : "") +
      '<div class="actions">' +
        '<button class="btn ghost" id="back-explore">' + esc(pd2.backExplore || window.Casefile.html("Go back to the scene.")) + '</button>' +
        '<button class="btn ghost" id="back-conflicts">' + esc(pd2.backBench || window.Casefile.html("Look back at the front chapter.")) + '</button>' +
        '<button class="btn" id="submit-chain">' + esc(pd2.submit || window.Casefile.html("Confirm all three.")) + '</button>' +
        '<button class="btn danger" id="to-vigil">' + esc(pd2.toVigil || window.Casefile.html("Let's go to the next scene.")) + '</button>' +
      '</div>';

    Array.prototype.forEach.call(app.querySelectorAll("[data-ritual-slot]"), function (button) {
      button.onclick = function () {
        var i = parseInt(button.getAttribute("data-ritual-slot"), 10);
        var r = Core.setSlot(S, i, button.getAttribute("data-ritual-id"));
        if (!r.ok && r.reason) announce(r.reason);
        S.chainVerdict = null; S.chainSubmitted = false;
        render();
      };
    });
    document.getElementById("back-explore").onclick = function () { S.phase = "explore"; render(); };
    document.getElementById("back-conflicts").onclick = function () { deduceStage = "conflicts"; render(); };
    document.getElementById("submit-chain").onclick = function () {
      var res = Core.submitChain(S);
      announce(res.ok ? (pd2.submittedOk || window.Casefile.html("Three are ready to be established.")) : (pd2.submittedBad || window.Casefile.html("There's one that's not working.")));
      render();
    };
    document.getElementById("to-vigil").onclick = function () { Core.enterVigil(S); render(); };
    Array.prototype.forEach.call(app.querySelectorAll("[data-vote]"), function (b) {
      b.onclick = function () {
        fetch("/api/rooms/" + encodeURIComponent(roomCode), {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "vote", choice: b.getAttribute("data-vote"), playerId: playerId })
        }).then(function (r) { return r.json(); }).then(function (j) {
          if (j.room) sharedVotes = j.room.votes || [];
          render();
        }).catch(function () { announce(window.Casefile.html("Collaborative voting is temporarily unavailable.")); });
      };
    });
    var voteCount = document.getElementById("vote-count");
    if (voteCount) voteCount.textContent = sharedVotes.map(function (vote) { return vote.action + " " + vote.count + window.Casefile.html("Tickets"); }).join(" · ");
  }

  // ---- 推理链 ----
  // ---- 第四章：推理链复盘（质询结果的只读呈现；裁决一律来自 submitChain）----
  function renderChainRecap() {
    var held = heldEvidence();
    var v = S.chainVerdict;
    var slots = Core.CHAIN_SLOTS.map(function (slot, i) {
      var cur = S.chain[i];
      var cls = "slot", verdict = "";
      if (v) {
        var sv = v.slots[i];
        cls += sv.ok ? " ok" : " bad";
        verdict = '<div class="verdict ' + (sv.ok ? "ok" : "bad") + '">' +
          (sv.ok ? "It's a setup." : "✗ " + esc(sv.reason || window.Casefile.html("I can't catch it."))) + "</div>";
      }
      return '<div class="' + cls + '"><div class="k">' + esc(slot.label) + "</div>" +
        '<div class="picked">' + (cur ? "✓ " + esc(evLabel(cur)) : window.Casefile.html("<span class=\"muted\">Vacancies</span>")) + "</div>" + verdict + "</div>";
    }).join("");
    var allOk = v && v.ok;
    var pd2 = PM("deduce");
    app.innerHTML =
      topbar(pd2.title || window.Casefile.html("Deduction"), pd2.tag || "") +
      '<p class="muted">' + esc(pd2.intro || "") + "</p>" +
      '<div class="chain">' + slots + "</div>" +
      (v ? '<p class="' + (allOk ? "" : "muted") + '">' +
        (allOk ? esc(pd2.allOk || window.Casefile.html("- The whole chain's tied up.")) : esc(pd2.notOk || window.Casefile.html("There's a ring on the chain that's not buttoned -- it can go straight to the night watch."))) + "</p>" : "") +
      (roomCode ? "<div class=\"card room-vote\"><strong>Collaborative proposals</strong><p class=\"muted\">Select the action you support, the votes in the room will be synchronized.</p><button class=\"btn\" data-vote=\"enter\">♪ Into the watch ♪</button><button class=\"btn ghost\" data-vote=\"submit\">First submit the reasoning.</button><div id=\"vote-count\" class=\"num\"></div></div>" : "") +
      '<div class="actions">' +
        '<button class="btn ghost" id="back-interrogate">' + esc(pd2.backBench || window.Casefile.html("Go back to the questions and answer the suspended rings.")) + "</button>" +
        '<button class="btn ghost" id="back-explore">' + esc(pd2.backExplore || window.Casefile.html("← Investigate further")) + "</button>" +
        '<button class="btn danger" id="to-vigil">' + esc(pd2.toVigil || window.Casefile.html("To the end.")) + "</button>" +
      "</div>";
    var bi = document.getElementById("back-interrogate");
    if (bi) bi.onclick = function () { deduceStage = "conflicts"; render(); };
    Array.prototype.forEach.call(app.querySelectorAll("[data-vote]"), function (b) {
      b.onclick = function () {
        fetch("/api/rooms/" + encodeURIComponent(roomCode), {
          method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "vote", playerId: playerId, vote: b.getAttribute("data-vote") })
        }).then(function (r) { return r.json(); }).then(function (j) {
          var vc = document.getElementById("vote-count");
          if (vc) vc.textContent = window.Casefile.html("Votes cast:") + JSON.stringify(j.votes || {});
        }).catch(function () {});
      };
    });
    var be = document.getElementById("back-explore");
    if (be) be.onclick = function () { S.phase = "explore"; render(); };
    document.getElementById("to-vigil").onclick = function () {
      try { sessionStorage.setItem("zhiverse-vigil-snap-" + CASE_SLUG, JSON.stringify(Core.serialize(S))); } catch (e) {}
      var r = Core.enterVigil(S);
      if (r.ok) { interactText = ""; render(); }
    };
  }

  // ---- 场景还原浮层：⌖ 标记点开即达的文字对应场景 ----
  function openSceneOverlay(refId) {
    var ref = (CASE.sceneRefs || {})[refId];
    if (!ref) return;
    var ov = el('<div class="clue-closeup" role="dialog" aria-label="' + esc(ref.title) + '">' +
      '<div class="cu-card">' +
        '<div class="cu-media"><img class="cu-img" src="' + esc(storyAssetPath(ref.image, "")) + '" alt="' + esc(ref.title) + window.Casefile.html("\" onerror=\"this.classList.add('missing')\"><button class=\"cu-close\" aria-label=\"Put it away.\">×</button></div>") +
        window.Casefile.html("<div class=\"cu-info\"><div class=\"cu-kicker num\">The scene is back.</div><h3>") + esc(ref.title) + "</h3>" +
        (ref.quote ? '<blockquote class="cu-quote"><p>「' + esc(ref.quote.text) + '」</p><cite class="num">' + esc(CASE.meta.source || window.Casefile.html("Original Text")) + " · " + esc(ref.quote.line) + "</cite></blockquote>" : "") +
        window.Casefile.html("<div class=\"actions\"><button class=\"btn\" id=\"cu-ok\">Close this page.</button></div></div></div></div>"));
    document.body.appendChild(ov);
    Array.prototype.forEach.call(document.querySelectorAll(".clue-closeup"), function (old) { if (old !== ov) old.parentNode.removeChild(old); });
    if (window.SFX) window.SFX.play("softclick");
    var close = function () { if (ov.parentNode) ov.parentNode.removeChild(ov); };
    ov.querySelector(".cu-close").onclick = close;
    ov.querySelector("#cu-ok").onclick = close;
    ov.onclick = function (e) { if (e.target === ov) close(); };
  }
  function renderVigil() {
    stage.classList.add("night");
    var info = Core.vigilChoices(S);
    var beat = info.beat;
    var pv = PM("vigil");
    var beatCfg = null;
    (CASE.vigil && CASE.vigil.beats || []).forEach(function (b) { if (b.beat === beat) beatCfg = b; });
    var narr = (beatCfg && beatCfg.narr) || "";
    var meta = (beatCfg && beatCfg.choiceMeta) || {};
    var lbl = function (c) { return (meta[c] && meta[c].label) || c; };
    var total = (CASE.vigil && CASE.vigil.beats || []).length;
    var body;

    if (info.auto) {
      body = '<div class="vigil-choices">' + (info.next || []).map(function (c) {
        return '<button class="btn ghost" data-v="' + c + '">' + esc(lbl(c)) + "</button>";
      }).join("") + "</div>";
    } else if (info.choices) {
      var btns = (info.choices || []).map(function (c) {
        var isGate = info.gateChoice === c;
        var disabled = isGate && !info.strikeEnabled;
        return '<button class="btn ' + (isGate ? "danger" : "ghost") + '" data-v="' + c + '"' +
          (disabled ? ' aria-disabled="true"' : "") + ">" + esc(lbl(c)) + "</button>";
      }).join("");
      body = '<div class="vent-light on" aria-hidden="true"></div>' +
        '<div class="vigil-choices">' +
          (beat > 1 ? "<button class=\"btn ghost\" data-v-prev=\"1\">Let's go back and look at it.</button>" : "") +
          btns + "</div>" +
        (info.strikeEnabled || !info.gateChoice ? "" :
          '<button class="lock lock-btn" data-lock-remedy="1">🔒 ' + esc((beatCfg && beatCfg.lockHint) || "").replace("{action}", lbl(info.gateChoice)) + window.Casefile.html("(click to see remedy)</button>") +
          '<div class="lock-remedy hidden" id="lock-remedy"></div>');
    }

    app.innerHTML =
      topbar(pv.title || window.Casefile.html("The end."), (pv.tagTemplate || window.Casefile.html("No. beat")).replace("{beat}", beat).replace("{total}", total)) +
      '<div class="vigil-scene">' + sceneImg("vigil", pv.imgAlt || window.Casefile.html("The end."), "vigil-img") +
      '<p class="vigil-narr">' + esc(narr) + "</p>" +
      ((beatCfg && beatCfg.ref && CASE.sceneRefs && CASE.sceneRefs[beatCfg.ref]) ? '<button class="btn ghost" data-scene-ref="' + beatCfg.ref + "\">. . . . " + esc(CASE.sceneRefs[beatCfg.ref].title) + "</button>" : "") +
      body + "</div>";

    var pv3 = app.querySelector("[data-v-prev]");
    if (pv3) pv3.onclick = function () {
      if (S.vigilBeat > 1) { S.vigilBeat -= 1; Voice.stop && Voice.stop(); render(); }
    };
    Array.prototype.forEach.call(app.querySelectorAll("[data-scene-ref]"), function (b) {
      b.onclick = function () { openSceneOverlay(b.getAttribute("data-scene-ref")); };
    });
    Array.prototype.forEach.call(app.querySelectorAll("[data-lock-remedy]"), function (b) {
      b.onclick = function () {
        var panel = document.getElementById("lock-remedy");
        if (!panel) return;
        if (!panel.classList.contains("hidden")) { panel.classList.add("hidden"); return; }
        var missing = (Core.KEY_EVIDENCE || []).filter(function (id) { return !Core.has(S, id); });
        var locOf = function (evId) {
          var names = [];
          Object.keys(Core.LOCATIONS || {}).forEach(function (lid) {
            if ((Core.LOCATIONS[lid].hotspots || []).indexOf(evId) >= 0) names.push(Core.LOCATIONS[lid].name);
          });
          return names[0] || window.Casefile.html("All over the place.");
        };
        panel.innerHTML = missing.length
          ? window.Casefile.html("<p class=\"num\" style=\"margin:6px 0\">These key evidences are still missing:</p>") +
            missing.map(function (id) {
              return '<div class="remedy-row">• <b>' + esc(evLabel(id)) + '</b> <span class="num">' + esc(locOf(id)) + "</span></div>";
            }).join("") +
            "<div class=\"actions\" style=\"margin-top:10px\"><button class=\"btn\" id=\"remedy-go\">Go back to the scene and check it out.</button></div>"
          : window.Casefile.html("<p class=\"num\" style=\"margin:6px 0\">The key evidence is in fact complete — think about what they've become, and then act.</p>");
        panel.classList.remove("hidden");
        var go = document.getElementById("remedy-go");
        if (go) go.onclick = function () { S.phase = "explore"; render(); };
      };
    });
    Array.prototype.forEach.call(app.querySelectorAll("[data-v]"), function (b) {
      b.onclick = function () {
    Voice.stop();
        var choice = b.getAttribute("data-v");
        if (b.getAttribute("aria-disabled") === "true") {
          announce(PM("vigil").strikeBlocked || window.Casefile.html("You haven't read the sound yet.")); return;
        }
        var r = Core.vigilAct(S, choice);
        if (!r.ok && r.reason) { announce(r.reason); return; }
        render();
        // 用户手势上下文内播下一拍的旁白 MP3
        setTimeout(function () {
          try {
            var nb = S.vigilBeat;
            var ap = { 1: "vigil-beat1", 2: "vigil-beat2", 3: "vigil-beat3", 4: "vigil-beat4" };
            if (nb >= 1 && nb <= 4 && ap[nb]) new Audio("assets/audio/" + ap[nb] + ".mp3").play().catch(function () {});
          } catch (e) {}
        }, 100);
      };
    });
  }

  // ---- 结算 ----
  function renderEnding() {
    stage.classList.remove("night");
    var rep = Core.buildReport(S);
    var arch = Core.computeArchetype(S);
    closeCurrentSlot(rep, arch); // 本局卷宗移入「已结案」陈列，腾出归档架（重复渲染自动幂等）
    var truths = rep.truth.map(function (t) {
      return '<div class="truth ' + (t.hit ? "hit" : "miss") + '"><span class="mk">' +
        (t.hit ? "✓" : "○") + "</span><div>" + esc(t.text) +
        ' <span class="num">' + esc(t.line) + "</span></div></div>";
    }).join("");

    var pe2 = PM("ending");
    var closingByType = ({ TRUE: "", NORMAL: "", BAD: "" });
    var endDef = Core.ENDINGS[S.endingId] || {};
    closingByType.TRUE = endDef.closing || "";
    closingByType.NORMAL = endDef.closing || "";
    closingByType.BAD = endDef.closing || "";
    var snake = rep.endingType === "TRUE" ? snakePlate() : "";

    var fin = CASE.finale || null;
    var finHtml = "";
    if (fin) {
      var deathQ = (fin.death || []).map(function (t2) { return '<p class="st-line dlg">' + esc(t2) + "</p>"; }).join("");
      var revQ = (fin.reveals || []).map(function (r2) {
        return '<blockquote class="cu-quote"><p>「' + esc(r2.text) + '」</p></blockquote>';
      }).join("");
      var finLead = rep.endingType === "TRUE"
        ? "Here's the picture you're showing yourself."
        : window.Casefile.html("This is the truth that you were unable to see with your own eyes — the choice to go back to the night watch, and you can stand in front of this door.");
      finHtml = '<section class="card finale-reveal"><h3>' + esc(fin.title) + "</h3>" +
        '<p class="muted" style="margin:6px 0 12px">' + finLead + "</p>" +
        '<img class="finale-img" src="assets/' + esc(fin.image) + '" alt="' + esc(fin.title) + '">' +
        '<div class="finale-quotes">' + deathQ + "</div>" +
        window.Casefile.html("<h4 style='margin:14px 0 6px'>Holmes' final explanation.</h4>") + revQ + "</section>";
    }
    app.innerHTML =
      '<div class="banner ' + rep.endingType + '">' +
        '<div class="kind">' + esc((pe2.kinds || {})[rep.endingType] || rep.endingType) + "</div>" +
        "<h1>" + esc(rep.endingTitle) + "</h1>" +
        '<div class="pct">' + rep.restorePercent + "%</div>" +
        window.Casefile.html("<div class=\"num\" style=\"color:var(--brass)\">The truth is back.</div>") +
        snake +
      "</div>" +
      '<div class="metrics">' +
        metric(window.Casefile.html("The pieces of the truth."), rep.truth.filter(function (t) { return t.hit; }).length + " / " + rep.truth.length) +
        metric(window.Casefile.html("Core Thread"), rep.coreCluesFound + " / " + rep.coreCluesTotal) +
        metric(window.Casefile.html("The chain of reasoning."), rep.chainSubmitted ? (rep.chainOk ? "All buttons" : window.Casefile.html("There's a loop.")) : window.Casefile.html("Not submitted")) +
      "</div>" +
      finHtml +
      '<section class="card"><h3>' + esc(pe2.truthHeader || window.Casefile.html("The full truth")) + '</h3><p class="muted" style="margin:6px 0 14px">' +
        esc(endDef.closing || endingClosing(rep.endingType)) + "</p>" + truths +
        '<p class="muted" style="margin-top:10px">' + esc(pe2.hitLegend || "") + "</p>" +
      "</section>" +
      (rep.accusation && rep.accusation.picked ? window.Casefile.html("<section class=\"card\" style=\"margin-top:16px\"><h3>Identification of echoes</h3><p>") +
        (rep.accusation.right ? "Your identification is consistent with the truth — the case file will be closed accordingly." : window.Casefile.html("You identified ' + esc ' (rep.accusation.nicked) + ' , but the truth is different. The reduction is low.")) + '</p></section>' : "") +
      '<section class="card" style="margin-top:16px"><h3>' + esc(pe2.recapHeader || window.Casefile.html("Review the complete chain")) + "</h3>" +
        '<p class="muted" style="margin:6px 0 12px">' + esc((CASE.worldLines && CASE.worldLines.recapNote) || window.Casefile.html("The correct resolution of each ring goes hand in hand with your submission.")) + "</p>" +
        chainRecap(rep) +
      "</section>" +
      '<section class="card" style="margin-top:16px"><h3>' + esc(pe2.portraitHeader || window.Casefile.html("Select a personal image")) + "</h3>" +
        window.Casefile.html("<p class=\"muted\" style=\"margin:6px 0 12px\">The image is determined by the pure rule engine from the dimension of your choice (the same bureau selects the same picture forever);") + esc(worldLineNote) + "</p>" +
        window.Casefile.html("<div class=\"portrait-wrap\"><canvas id=\"share-card\" width=\"540\" height=\"720\" aria-label=\"Select Personal Image Sharing Card\"></canvas>") +
        window.Casefile.html("<div class=\"portrait-side\"><div class=\"arch\"><span class=\"num\">Prototype</span><h3 id=\"arch-name\"></h3><p id=\"arch-tag\" class=\"muted\"></p></div>") +
        '<div id="stats-block" class="muted">' + esc(pe2.statsPending || "") + "</div>" +
        '<button class="btn" id="download-card">' + esc(pe2.download || window.Casefile.html("Download Sharing Card")) + "</button></div></div>" +
      "</section>" +
      window.Casefile.html("<div class=\"actions\"><button class=\"btn ghost\" id=\"back-to-vigil\">Let's go back to the night watch.</button>") +
        '<button class="btn" id="restart">' + esc(pe2.restart || window.Casefile.html("Let's do it again.")) + "</button></div>";

    document.getElementById("back-to-vigil").onclick = function () {
      var snap = null;
      try { snap = sessionStorage.getItem("zhiverse-vigil-snap-" + CASE_SLUG); } catch (e) {}
      if (!snap) return;
      var restored = Core.hydrate(JSON.parse(snap));
      if (!restored) return;
      S = restored; S.endingId = null; S.phase = "vigil"; S.vigilBeat = 1;
      subview = "baker"; deduceStage = "chain";
      statsSent = false;
      window.scrollTo(0, 0);
      render();
    };
    document.getElementById("restart").onclick = function () {
      S = Core.createInitialState();
      subview = "baker";
      deduceStage = "conflicts";
      bakerStage = (CASE.story && CASE.story.generatedReader) ? "story" : ((CASE.deductions && CASE.deductions.length) ? "deduction" : "topics"); deductionState = null;
      statsSent = false;
      clearSave();
      app.classList.add("hidden");
      intro.classList.remove("hidden");
      document.body.classList.remove("in-game");
      stage.classList.remove("night");
      // 复位序幕入口
      bindIntro();
      window.scrollTo(0, 0);
    };
    // 平行世界线标注 + 画像（纯规则）+ 众生相（真实落库，不足时演示数据显式标注）
    var worldLineNote = window.Casefile.html("Everything that follows this Bureau is a parallel world branch of \"player change/AI promotion\" and not an original scenario (originally:") + esc(CASE.worldLines && CASE.worldLines.originLabel || window.Casefile.html("Conan Doyle.")) + "）。";
    document.getElementById("arch-name").textContent = arch.top.name;
    document.getElementById("arch-tag").textContent = arch.top.tagline;
    drawShareCard(arch.top, rep, worldLineNote);
    document.getElementById("download-card").onclick = function () {
      var a = document.createElement("a");
      a.download = window.Casefile.html("Insight - Choose Personal Image -") + arch.top.name + ".png";
      a.href = document.getElementById("share-card").toDataURL("image/png");
      a.click();
    };
    if (!statsSent) {
      statsSent = true;
      fetch("/api/stats", { method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ records: S.choices.map(function (c) {
          return { event: c.event, option: c.option, dimensions: c.dimensions, endingId: S.endingId, sessionId: SESSION_ID };
        }) }) }).catch(function () {});
    }
    fetch("/api/stats").then(function (r) { return r.json(); }).then(function (j) {
      var blk = document.getElementById("stats-block");
      if (!blk) return;
      blk.innerHTML = "";
      var agg = j.primary || {};
      var lines = [];
      (S.choices || []).forEach(function (c) {
        var e = agg.byEvent && agg.byEvent[c.event];
        if (e && e.options) {
          var total = Object.keys(e.options).reduce(function (n, k) { return n + e.options[k]; }, 0);
          var mine = e.options[c.option] || 0;
          var pct = total ? Math.round(mine * 100 / total) : 0;
          lines.push("<p>" + (j.demoMode ? "(demonstration data)" : "") + pct + window.Casefile.html("% Players at this step have the same choice as you.") + esc(c.option) + "】</p>");
        }
      });
      var end = agg.endings || {};
      var endTotal = Object.keys(end).reduce(function (n, k) { return n + end[k]; }, 0);
      lines.push(window.Casefile.html("<p class=\"num\">Ending distribution:") + Object.keys(end).map(function (k) { return k + " " + Math.round(end[k] * 100 / (endTotal || 1)) + "%"; }).join(" · ") + "</p>");
      blk.innerHTML = lines.join("") || '<p class="muted">' + esc(pe2.statsEmpty || "") + "</p>";
    }).catch(function () {
      var blk = document.getElementById("stats-block");
      if (blk) blk.innerHTML = '<p class="muted">' + esc(pe2.statsOffline || "") + "</p>";
    });
    window.scrollTo(0, 0);
  }

  // Canvas 3:4 分享卡（适配知乎移动端配图）
  function drawShareCard(top, rep, worldLineNote) {
    var cv = document.getElementById("share-card");
    if (!cv || !cv.getContext) return;
    var ctx = cv.getContext("2d");
    var grad = ctx.createLinearGradient(0, 0, 0, 720);
    grad.addColorStop(0, "#1c1710"); grad.addColorStop(1, "#0d0b08");
    ctx.fillStyle = grad; ctx.fillRect(0, 0, 540, 720);
    ctx.strokeStyle = "#b8863b"; ctx.lineWidth = 3; ctx.strokeRect(14, 14, 512, 692);
    ctx.fillStyle = "#b8863b"; ctx.font = "16px Georgia"; ctx.textAlign = "center";
    ctx.fillText(window.Casefile.html("• Choose a personal image."), 270, 70);
    ctx.fillStyle = "#e8d5a8"; ctx.font = "bold 44px Georgia, 'SimSun', serif";
    ctx.fillText("「" + top.name + "」", 270, 150);
    ctx.fillStyle = "#cbb98f"; ctx.font = "15px Georgia";
    wrapText(ctx, top.tagline, 270, 200, 440, 22);
    ctx.fillStyle = "#9b8e78"; ctx.font = "14px Georgia"; ctx.textAlign = "left";
    ctx.fillText(window.Casefile.html("Three key choices for the Bureau."), 40, 300);
    ctx.fillStyle = "#e8d5a8"; ctx.font = "15px Georgia";
    var picks = (S.choices || []).slice(-3);
    picks.forEach(function (c, i) {
      wrapText(ctx, (i + 1) + ". " + c.event + " → " + c.option + "（" + (c.dimensions || []).map(function (d) { return d.side; }).join("·") + "）", 40, 330 + i * 52, 460, 20);
    });
    ctx.fillStyle = "#b8863b"; ctx.font = "17px Georgia"; ctx.textAlign = "center";
    ctx.fillText(window.Casefile.html("World Line:") + (rep.endingTitle || ""), 270, 540);
    ctx.fillStyle = "#9b8e78"; ctx.font = "12px Georgia";
    wrapText(ctx, worldLineNote, 270, 580, 440, 18);
    ctx.fillStyle = "#6d5532"; ctx.font = "11px Georgia";
    ctx.fillText(window.Casefile.html("# Know # # The story is adapted from the public novel, AI generates content for information only"), 270, 680);
  }
  function wrapText(ctx, text, x, y, maxW, lh) {
    var line = "", yy = y;
    for (var i = 0; i < text.length; i++) {
      var test = line + text[i];
      if (ctx.measureText(test).width > maxW && line) { ctx.fillText(line, x, yy); line = text[i]; yy += lh; }
      else line = test;
    }
    if (line) ctx.fillText(line, x, yy);
  }

  // ---- 证据墙浮层（侧栏入口；任意阶段可回看已掌握的证据与行号）----
  function openWall() {
    var ov = document.getElementById("evidence-overlay");
    if (!ov || !S) return;
    ov.querySelector(".ov-body").innerHTML =
      window.Casefile.html("<h3>Evidence Wall <span class=\"num\">Key Thread ") + coreFoundCountForWall() + " / " + totalCoreCluesForWall() + "</span></h3>" +
      window.Casefile.html("<p class=\"evidence-help\">Access: Click on the golden hotspot in the scene, first viewed and archived; green hotspot indicates acquired. Current stage:") + esc(chapterTitle(CH_ORDER[chapterIdx()])) + "。</p>" +
      window.Casefile.html("<div class=\"evidence-meter\" aria-label=\"Progress in the collection of key leads\"><span style=\"width:") + (totalCoreCluesForWall() ? Math.round(coreFoundCountForWall() / totalCoreCluesForWall() * 100) : 0) + '%"></span></div>' +
      window.Casefile.html("<p class=\"muted\">Current Co-archive ") + S.clues.length + window.Casefile.html(" A search lead, of which ") + coreFoundCountForWall() + window.Casefile.html(" Each leads are numbered in the original line and can be traced back; the facts arising from the inquiry are kept on the wall alone.</p>") +
      renderWall();
    ov.classList.remove("hidden");
  }
  function closeWall() {
    var ov = document.getElementById("evidence-overlay");
    if (ov) ov.classList.add("hidden");
  }

  // ---- 案卷归档：多卷宗管理（调阅/标注/销毁）+ 结案卷宗陈列 ----
  function fmtDate(iso) {
    try { var d = new Date(iso); return (d.getMonth() + 1) + window.Casefile.html("Month") + d.getDate() + window.Casefile.html("Day ") + ("0" + d.getHours()).slice(-2) + ":" + ("0" + d.getMinutes()).slice(-2); } catch (e) { return ""; }
  }
  function slotChapter(slot) {
    var b = slot.blob || {}, c = b.core || {};
    if (!c.phase) return window.Casefile.html("Investigations have not yet started");
    if (c.phase === "ending") return chapterTitle("ending");
    if (c.phase === "vigil") return chapterTitle("vigil");
    if (c.phase === "deduce") return chapterTitle(b.deduceStage === "chain" ? "deduce" : "conflicts");
    if (c.phase === "explore") return chapterTitle("explore");
    return chapterTitle("baker");
  }
  function openArchive() {
    var ov = document.getElementById("archive-overlay");
    if (!ov) return;
    if (activeSlotId()) saveNow(); // 有当前卷宗才补记进度；序幕/空态下不凭空开卷
    renderArchiveBody();
    ov.classList.remove("hidden");
  }
  function closeArchive() {
    var ov = document.getElementById("archive-overlay");
    if (ov) ov.classList.add("hidden");
  }
  function renderArchiveBody() {
    var body = document.getElementById("archive-body");
    if (!body) return;
    var slots = listSlots().slice().sort(function (a, b) {
      return ((b.blob && b.blob.savedAt) || "").localeCompare((a.blob && a.blob.savedAt) || "");
    });
    var closed = listClosed();
    var kinds = (PM("ending").kinds || {});
    var activeId = activeSlotId();

    var slotCards = slots.map(function (s) {
      var b = s.blob || {};
      var clues = b.core ? ((b.core.clues || []).length + window.Casefile.html(" Threads... ") + (b.core.facts || []).length + window.Casefile.html(" Testimony")) : "—";
      return '<div class="arch-folder' + (s.id === activeId ? " current" : "") + '">' +
        '<div class="arch-row1"><strong class="arch-name">' + esc(s.label || window.Casefile.html("Unnamed File")) + "</strong>" +
        '<span class="arch-badge">' + (s.id === activeId ? "Current investigation" : window.Casefile.html("In abeyance")) + "</span></div>" +
        '<div class="arch-row2 num">' + esc(slotChapter(s)) + " · " + esc(clues) + (b.savedAt ? " · " + esc(fmtDate(b.savedAt)) : "") + "</div>" +
        '<div class="arch-actions">' +
          '<button class="btn" data-arch-load="' + s.id + '"' + (b.core ? "" : " disabled aria-disabled=\"true\"") + ">Access</button>" +
          '<button class="btn ghost" data-arch-rename="' + s.id + "\">* Reissued for technical reasons.</button>" +
          '<button class="btn ghost" data-arch-del="' + s.id + "\">Destruction</button>" +
        "</div>" +
        window.Casefile.html("<input class=\"arch-rename-input hidden\" maxlength=\"16\" placeholder=\"Name this file.\">") +
      "</div>";
    }).join("") || window.Casefile.html("<p class=\"muted\">There is no ongoing investigation on the file sheet — from the start, progress will automatically be recorded here.</p>");

    var closedCards = closed.map(function (c) {
      return window.Casefile.html("<div class=\"arch-folder closed\"><div class=\"arch-row1\"><span class=\"arch-seal\">Conclusion</span>") +
        "<strong>" + esc(c.label || c.endingTitle) + "</strong>" +
        '<span class="arch-badge done">' + esc(kinds[c.endingType] || c.endingType) + "</span></div>" +
        '<div class="arch-row2 num">' + esc(c.endingTitle) + window.Casefile.html(" • Restoration ") + c.restore + "%" +
        (c.arch ? window.Casefile.html(" • Images") + esc(c.arch) + "」" : "") + " · " + esc(fmtDate(c.date)) + "</div>" +
        '<div class="arch-actions"><button class="btn ghost" data-arch-del2="' + esc(c.id) + "\">Destruction of records</button></div></div>";
    }).join("") || window.Casefile.html("<p class=\"muted\">The file — every time the truth is revealed — is sealed here.</p>");

    body.innerHTML =
      window.Casefile.html("<h3>Documentation</h3>") +
      window.Casefile.html("<p class=\"muted num\" style=\"text-align:center\">The progress is automatically recorded in the current file. ") + SLOT_CAP + window.Casefile.html(" Investigation</p>") +
      window.Casefile.html("<h4>Under investigation</h4>") + slotCards +
      window.Casefile.html("<h4>Closed</h4>") + closedCards;

    Array.prototype.forEach.call(body.querySelectorAll("[data-arch-load]"), function (b) {
      b.onclick = function () {
        var id = b.getAttribute("data-arch-load");
        saveNow(); // 先保住手头进度
        var slot = listSlots().filter(function (s) { return s.id === id; })[0];
        var blob = slot && slot.blob;
        if (!blob || !blob.core) return;
        var loaded = Core.hydrate(blob.core);
        if (!loaded) { deleteSlot(id); renderArchiveBody(); return; }
        S = loaded;
        deduceStage = blob.deduceStage || "conflicts";
        subview = blob.subview || (S.phase === "intro" ? "baker" : "explore");
        resetInterrogate(blob.interrogate);
        setActiveSlot(id);
        closeArchive();
        intro.classList.add("hidden");
        app.classList.remove("hidden");
        document.body.classList.add("in-game");
        announce(window.Casefile.html("Viewed") + (slot.label || window.Casefile.html("File")) + "」· " + slotChapter(slot));
        render();
      };
    });
    Array.prototype.forEach.call(body.querySelectorAll("[data-arch-rename]"), function (b) {
      b.onclick = function () {
        var id = b.getAttribute("data-arch-rename");
        var card = b.parentNode.parentNode;
        var input = card.querySelector(".arch-rename-input");
        if (!input) return;
        input.classList.remove("hidden");
        input.value = (listSlots().filter(function (s) { return s.id === id; })[0] || {}).label || "";
        input.focus();
        var commit = function () {
          renameSlot(id, input.value);
          renderArchiveBody();
        };
        input.onkeydown = function (e) { if (e.key === "Enter") commit(); };
        input.onblur = commit;
      };
    });
    var bindDestroy = function (attr, onConfirm) {
      Array.prototype.forEach.call(body.querySelectorAll("[" + attr + "]"), function (b) {
        b.onclick = function () {
          if (!b.classList.contains("armed")) {
            b.classList.add("armed");
            b.textContent = window.Casefile.html("Confirm destruction?");
            setTimeout(function () { b.classList.remove("armed"); b.textContent = window.Casefile.html("Destruction"); }, 2600);
            return;
          }
          onConfirm(b.getAttribute(attr));
        };
      });
    };
    bindDestroy("data-arch-del", function (id) {
      var wasActive = id === activeSlotId();
      deleteSlot(id);
      if (wasActive && S && S.phase !== "ending" && intro.classList.contains("hidden")) {
        // 销毁的是进行中的当前卷宗：回到序幕另起
        S = Core.createInitialState();
        subview = "baker"; deduceStage = "conflicts"; resetInterrogate(null);
      storyIdx = 0;
      storyMax = 0;
        closeArchive();
        app.classList.add("hidden"); intro.classList.remove("hidden");
        document.body.classList.remove("in-game");
        stage.classList.remove("night");
        bindIntro();
      }
      renderArchiveBody();
    });
    bindDestroy("data-arch-del2", function (id) {
      writeClosed(listClosed().filter(function (c) { return c.id !== id; }));
      renderArchiveBody();
    });
  }

  function metric(l, v) {
    return '<div class="metric"><div class="v">' + esc(v) + '</div><div class="l muted">' + esc(l) + "</div></div>";
  }
  // 结算页的推理链复盘：每槽「你的提交 vs 正解」，全部带原文行号
  function chainRecap(rep) {
    return Core.CHAIN_SLOTS.map(function (slot, i) {
      var picked = rep.chainSlots ? rep.chainSlots[i] : null;
      var pickedTxt = picked && picked.evidence
        ? esc(evLabel(picked.evidence)) + (picked.ok ? " <span class='num' style='color:#3a6b3a'>It's a setup.</span>" : window.Casefile.html(" <span class='num' style='color:var(--blood)'>It's over.</span>"))
        : window.Casefile.html("<span class='muted'>Vacancies</span>");
      var answers = slot.accept.map(function (id) {
        return esc(evLabel(id)) + " <span class='num'>" + esc(evLine(id) || "") + "</span>";
      }).join(" / ");
      return '<div class="ev"><div class="h"><strong>' + esc(slot.label) + "</strong>" +
        window.Casefile.html("<span class='muted'>　You have submitted:") + pickedTxt + "</span></div>" +
        window.Casefile.html("<div class=\"note muted\">Correct:") + answers + "</div></div>";
    }).join("") +
    window.Casefile.html("<p class=\"muted\" style=\"margin-top:10px\">Key vigil evidence:") +
    rep.keyEvidence.map(function (k) { return esc(evLabel(k.id)) + (k.got ? " ✓" : " ○"); }).join(" · ") + "</p>";
  }
  function endingClosing(type) {
    return ({
      TRUE: window.Casefile.html("You understood the room. Whistle, ventilator, dummy rope, and fixed bed all led to one answer. Your cane drove the creature back to the man who sent it."),
      NORMAL: window.Casefile.html("Helen survived the night, but part of the room’s mechanism remains unexplained."),
      BAD: window.Casefile.html("You pulled the rope. It never led to a servant. You brought death to the pillow yourself.")
    })[type] || "";
  }
  // 蚀刻风蛇形插画，仅 TRUE 结局、仅结算页出现（遵守分层可见性）
  function snakePlate() {
    return '<svg class="snake-plate" viewBox="0 0 360 120" fill="none" ' +
      window.Casefile.html('stroke="#b8863b" stroke-width="2" aria-label="斑点带子——一条沼泽蝰">') +
      '<path d="M20 60 Q60 20 100 60 T180 60 T260 60 Q300 60 330 40" />' +
      '<path d="M20 68 Q60 28 100 68 T180 68 T260 68 Q300 68 330 48" opacity="0.5"/>' +
      '<circle cx="332" cy="42" r="4" fill="#b8863b"/>' +
      '<g opacity="0.8">' +
      '<circle cx="70" cy="47" r="3"/><circle cx="120" cy="72" r="3"/>' +
      '<circle cx="170" cy="47" r="3"/><circle cx="220" cy="72" r="3"/>' +
      '<circle cx="270" cy="52" r="3"/></g></svg>';
  }

  // ---- 序幕（数据驱动：CASE.intro；无配置时保留页面静态文案）----
  (function fillIntro() {
    var it = CASE.intro || {};
    var k = document.getElementById("intro-kicker");
    var t = document.getElementById("intro-title");
    var x = document.getElementById("intro-text");
    var b = document.getElementById("intro-go");
    if (k && it.kicker) k.textContent = it.kicker;
    if (t && it.title) t.textContent = it.title;
    if (x && it.text) x.textContent = it.text;
    if (b && it.button) b.textContent = it.button;
    // 序幕背景：优先用卷宗索引里的封面，其次用案件的第一张场景图。
    var intro = document.getElementById("intro");
    if (!intro) return;
    var setBackdrop = function (src) { if (src) { intro.style.setProperty("--intro-bg", 'url("' + String(src).replace(/"/g, "%22") + '")'); intro.classList.add("has-backdrop"); } };
    var scenes = (CASE.assets && CASE.assets.scenes) || {};
    var firstScene = scenes[Object.keys(scenes)[0]];
    var slug = (CASE.meta && CASE.meta.slug) || new URLSearchParams(location.search).get("case");
    if (!slug || location.protocol === "file:") { setBackdrop(it.image || firstScene); return; }
    fetch("cases/index.json", { cache: "force-cache" })
      .then(function (r) { return r.json(); })
      .then(function (j) { var hit = (j.cases || []).find(function (c) { return c.slug === slug; }); setBackdrop(it.image || (hit && hit.cover) || firstScene); })
      .catch(function () { setBackdrop(it.image || firstScene); });
  })();

  // ---- 序幕入口 ----
  function bindIntro() {
    var go = document.getElementById("intro-go");
    go.onclick = function () {
      if (!beginNewCase()) return; // 当前卷宗有进展则自动归档另起新卷；归档架满则引导清理
      S = Core.createInitialState();
      subview = "baker";
      deduceStage = "conflicts";
      resetInterrogate(null);
      storyIdx = 0;
      storyMax = 0;
      bakerStage = (CASE.deductions && CASE.deductions.length) ? "deduction" : "topics"; deductionState = null;
      intro.classList.add("hidden");
      app.classList.remove("hidden");
      document.body.classList.add("in-game");
      render();
    };
    // 继续上次的调查（本地存档）
    var resume = document.getElementById("intro-resume");
    var saved = loadSave();
    if (saved && saved.core && saved.caseSlug !== CASE_SLUG) { clearSave(); saved = null; }
    var iarch = document.getElementById("intro-archive");
    if (iarch) iarch.onclick = openArchive;
    if (resume) {
      if (saved && saved.core) {
        resume.classList.remove("hidden");
        resume.textContent = window.Casefile.html("Resume Investigation ↻ ") + slotChapter({ blob: saved });
        resume.onclick = function () {
          S = Core.hydrate(saved.core);
          if (!S) { clearSave(); return; }
          deduceStage = saved.deduceStage || "conflicts";
          subview = saved.subview || (S.phase === "intro" ? "baker" : "explore");
          if (saved.bakerStage) bakerStage = saved.bakerStage;
          // UI 升级前停在旧资料卡、且尚未获得任何信息的卷宗，安全迁回新序幕。
          if (CASE.story && CASE.story.generatedReader && S.phase === "intro" && !(S.facts || []).length && bakerStage === "topics") {
            bakerStage = "story";
            storyIdx = 0;
          }
          resetInterrogate(saved.interrogate);
      if (saved.storyIdx !== undefined) storyIdx = saved.storyIdx;
          intro.classList.add("hidden");
          app.classList.remove("hidden");
          document.body.classList.add("in-game");
          announce(window.Casefile.html("Continues from where last interrupted."));
          render();
        };
      } else resume.classList.add("hidden");
    }
  }

  // 侧栏品牌与导航（数据驱动：CASE.caseBrand / CASE.caseNav；证据墙项接浮层）
  (function buildNav() {
    // 未提供专属导航的世界包使用统一游戏内工作台，避免包切换后侧栏空白。
    var brand = CASE.caseBrand || {
      title: (CASE.meta && CASE.meta.title) || window.Casefile.html("The Case Archive"),
      label: window.Casefile.t("Case file")
    };
    var defaultNav = [
      { label: window.Casefile.html("Current investigation"), href: "play.html?case=" + encodeURIComponent(CASE_SLUG), active: true },
      { label: window.Casefile.html("Character Files"), href: "characters.html?case=" + encodeURIComponent(CASE_SLUG) },
      // 游戏内侧栏承载调查资料入口，首页仍保持无侧栏的案卷馆布局。
      { label: window.Casefile.html("Relationships"), href: "relations.html?case=" + encodeURIComponent(CASE_SLUG) },
      { label: window.Casefile.html("Key Objects"), href: "objects.html?case=" + encodeURIComponent(CASE_SLUG) },
      { label: window.Casefile.html("Scene Routes"), href: "scenes.html?case=" + encodeURIComponent(CASE_SLUG) },
      { label: window.Casefile.html("Themes"), href: "themes.html?case=" + encodeURIComponent(CASE_SLUG) },
      { label: window.Casefile.html("Evidence Wall"), action: "wall" },
      { label: window.Casefile.html("Case filing"), action: "archive" },
      { label: window.Casefile.html("Back to the Archive"), href: "index.html" }
    ];
    var navItems = CASE.caseNav && CASE.caseNav.length ? CASE.caseNav.slice() : defaultNav;
    // 归档入口兜底：自定义导航也要有「案卷归档」（放在证据墙之后）
    if (!navItems.some(function (item) { return item.action === "archive" || item.label === window.Casefile.html("Case filing"); })) {
      var wallIdx = -1;
      for (var ni2 = 0; ni2 < navItems.length; ni2++) {
        if (navItems[ni2].action === "wall" || navItems[ni2].label === window.Casefile.html("Evidence Wall")) { wallIdx = ni2; break; }
      }
      navItems.splice(wallIdx < 0 ? navItems.length : wallIdx + 1, 0, { label: window.Casefile.html("Case filing"), action: "archive" });
    }
    // 自定义世界包也自动获得通用资料页入口，避免每本小说都复制一套导航配置。
    function ensureArchiveLink(label, href, afterLabel) {
      if (navItems.some(function (item) { return item.label === label; })) return;
      var item = { label: label, href: href };
      var at = navItems.findIndex(function (entry) { return entry.label === afterLabel; });
      navItems.splice(at < 0 ? navItems.length : at + 1, 0, item);
    }
    ensureArchiveLink(window.Casefile.html("Relationships"), "relations.html?case=" + encodeURIComponent(CASE_SLUG), window.Casefile.html("Character Files"));
    // 全篇知识图谱是独立的剧透档案视图，不能只藏在首页或人物档案页里。
    ensureArchiveLink(window.Casefile.html("Knowledge Graph"), "knowledge-graph.html?case=" + encodeURIComponent(CASE_SLUG), window.Casefile.html("Relationships"));
    ensureArchiveLink(window.Casefile.html("Key Objects"), "objects.html?case=" + encodeURIComponent(CASE_SLUG), window.Casefile.html("Relationships"));
    var t = document.getElementById("nav-title");
    var c = document.getElementById("nav-case-label");
    var n = document.getElementById("nav-links");
    var kicker = document.getElementById("case-kicker");
    if (t) t.textContent = brand.title || "";
    if (c) c.textContent = window.Casefile.t(brand.label || "");
    if (kicker) kicker.textContent = window.Casefile.t(brand.label || "Case file") + "  /  " + (brand.title || "");
    if (!n) return;
    n.innerHTML = navItems.map(function (item) {
      if (item.action === "wall") return '<a href="#" data-nav-wall>' + esc(item.label) + "</a>";
      if (item.action === "archive") return '<a href="#" data-nav-archive>' + esc(item.label) + "</a>";
      return '<a href="' + esc(item.href) + '"' + (item.active ? ' class="active"' : "") + ">" + esc(item.label) + "</a>";
    }).join("");
    var w = n.querySelector("[data-nav-wall]");
    if (w) w.onclick = function (e) { e.preventDefault(); openWall(); };
    var na = n.querySelector("[data-nav-archive]");
    if (na) na.onclick = function (e) { e.preventDefault(); openArchive(); };
  })();

  // 启动：不再自动跳回上次进度——序幕给出「从头开始 / 继续上次调查 / 调阅归档」三个入口，
  // 是否续玩由玩家在开场页自己决定（进度已自动记入当前卷宗，随时可续）。
  bindIntro();
  pollRoom();
  if (roomCode) setInterval(pollRoom, 2500);
  // 证据墙浮层（游戏内侧栏入口）
  var ov = document.getElementById("evidence-overlay");
  if (ov) {
    var x = ov.querySelector(".ov-close");
    if (x) x.onclick = closeWall;
    ov.addEventListener("click", function (e) { if (e.target === ov) closeWall(); });
  }
  // 案卷归档浮层（序幕 + 游戏内侧栏共用）
  var aov = document.getElementById("archive-overlay");
  if (aov) {
    var ax = aov.querySelector(".ov-close");
    if (ax) ax.onclick = closeArchive;
    aov.addEventListener("click", function (e) { if (e.target === aov) closeArchive(); });
  }
  var wov = document.getElementById("world-overlay");
  if (wov) {
    var wx = wov.querySelector(".ov-close");
    if (wx) wx.onclick = function () { wov.classList.add("hidden"); };
    wov.addEventListener("click", function (e) { if (e.target === wov) wov.classList.add("hidden"); });
  }
  // 知乎知识接口连通性探测（失败不阻塞，客户端回退预置池）
  fetch("/api/sources/search?lang=" + window.Casefile.locale).then(function (r) { return r.json(); })
    .then(function (j) { window.__sourceApiOk = !!(j && Array.isArray(j.hits)); })
    .catch(function () { window.__sourceApiOk = false; });
  // 暴露给 QA/白盒需要时可读（不改变任何逻辑，仅供检查）
  window.__speckledState = function () { return S; };
})();
