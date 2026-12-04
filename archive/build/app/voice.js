/* voice.js — 简单可靠的语音播放
 * 原理：查表 → 找文件 → 播。没有 manifest 解析失败、没有 hash 计算、没有复杂查找。
 * 音频映射在加载时从 manifest.json 构建，同时硬编码已知的简单命名文件作为兜底。
 */
(function (root) {
  "use strict";

  /* ---- 开关（持久化） ---- */
  var voiceOn = (function () { try { return localStorage.getItem("zhiverse-voice") !== "off"; } catch (e) { return true; } })();

  /* ---- 用户手势解锁 ---- */
  var unlocked = false;
  document.addEventListener("click", function () {
    if (unlocked) return;
    unlocked = true;
    try {
      var ctx = new (root.AudioContext || root.webkitAudioContext)();
      var buf = ctx.createBuffer(1, 1, 22050);
      var s = ctx.createBufferSource(); s.buffer = buf; s.connect(ctx.destination); s.start(0);
    } catch (e) {}
  });

  /* ---- 当前播放的音频（用于停止） ---- */
  var current = null;

  // 保留原版配音开关，改为朗读当前案件的英文文本。
  function play(name) {
    var data = root.__CASE__ || root.SpeckledCase;
    if (!data) return;
    var match = /^vigil-beat(\d+)$/.exec(name);
    var beat = match && (data.vigil?.beats || []).find(function (entry) { return entry.beat === Number(match[1]); });
    var line = name === "intro" ? data.intro?.text : beat?.narr;
    if (line) speakAs("narrator", line);
  }

  /* ---- 停止 ---- */
  function stop() {
    if (current) { try { current.pause(); } catch (e) {} current = null; }
    try { if (root.speechSynthesis) root.speechSynthesis.cancel(); } catch (e) {}
  }

  /* ---- 角色说话（speechSynthesis 按性格调参数） ---- */
  var PROFILES = {
    C01: { pitch: 1.25, rate: 0.85 },
    C02: { pitch: 0.70, rate: 1.15 },
    C03: { pitch: 0.50, rate: 0.80 },
    C04: { pitch: 0.85, rate: 1.00 },
    C05: { pitch: 1.35, rate: 1.05 }
  };
  var englishVoice = null;
  function pickVoice() {
    if (englishVoice !== null) return englishVoice;
    try {
      var vs = root.speechSynthesis ? root.speechSynthesis.getVoices() : [];
      for (var i = 0; i < vs.length; i++) if ((root.Casefile && root.Casefile.locale === "zh" ? /^zh(?:-|$)/i : /^en(?:-|$)/i).test(vs[i].lang)) { englishVoice = vs[i]; return englishVoice; }
      englishVoice = false;
    } catch (e) { englishVoice = false; }
    return englishVoice;
  }
  function speakAs(charId, text) {
    if (!voiceOn || !text) return;
    stop();
    try {
      if (!root.speechSynthesis) return;
      var p = PROFILES[charId] || { pitch: 1.0, rate: 1.0 };
      var u = new SpeechSynthesisUtterance(String(text).slice(0, 400));
      u.lang = root.Casefile && root.Casefile.locale === "zh" ? "zh-CN" : "en-US"; u.pitch = p.pitch; u.rate = p.rate; u.volume = 1.0; u.rate = Math.max(p.rate, 0.9);
      var v = pickVoice(); if (v) u.voice = v;
      root.speechSynthesis.speak(u);
    } catch (e) {}
  }

  /* ---- 开关 ---- */
  function toggle() {
    voiceOn = !voiceOn;
    try { localStorage.setItem("zhiverse-voice", voiceOn ? "on" : "off"); } catch (e) {}
    if (!voiceOn) stop();
    return voiceOn;
  }

  /* ---- 浮动按钮 ---- */
  function mount() {
    if (document.getElementById("voice-float-btn")) return;
    var b = document.createElement("button");
    b.id = "voice-float-btn";
    b.style.cssText = "position:fixed;right:14px;bottom:14px;z-index:99;width:44px;height:44px;" +
      "border-radius:50%;border:1px solid #b8863b;background:#14110dcc;color:#e8d5a8;font-size:19px;cursor:pointer";
    function render() { b.textContent = voiceOn ? "🔊" : "🔇"; b.style.opacity = voiceOn ? "1" : "0.4"; }
    b.onclick = function (e) { e.stopPropagation(); toggle(); render(); };
    render();
    document.body.appendChild(b);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();

  /* ---- API ---- */
  root.Voice = {
    play: play,
    speakAs: speakAs,
    stop: stop,
    toggle: toggle,
    isOn: function () { return voiceOn; }
  };
})(typeof globalThis !== "undefined" ? globalThis : this);
