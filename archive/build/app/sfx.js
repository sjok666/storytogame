/* sfx.js — 程序化音效引擎（零音频资产 · WebAudio 合成）
 * 材质合成：metal/wood/paper/liquid/fabric/beast + chime（发现音），全部由振荡器与
 * 滤波噪声实时生成，案件数据只需一个材质名（clueMedia.sfx）。
 * 纪律：不自动出声——AudioContext 在首次用户手势时解锁；静音开关持久化；环境底噪
 * 单实例、切换淡出，绝不叠加。
 */
(function (root) {
  "use strict";
  var MUTE_KEY = "zhiverse-sfx-off";
  var ctx = null, master = null, ambient = null, ambientKey = null;
  var noise = null;
  var muted = (function () { try { return localStorage.getItem(MUTE_KEY) === "1"; } catch (e) { return false; } })();

  function ensure() {
    var AC = root.AudioContext || root.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.9;
      master.connect(ctx.destination);
    }
    if (ctx.state === "suspended") ctx.resume().catch(function () {});
    return ctx;
  }
  function noiseBuf(c) {
    if (noise) return noise;
    var len = c.sampleRate;
    noise = c.createBuffer(1, len, c.sampleRate);
    var d = noise.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    return noise;
  }
  // 一次性包络：t0 起在 attack 秒内升到 peak，再按 decay 指数回落
  function env(param, t0, peak, attack, decay) {
    param.setValueAtTime(0.0001, t0);
    param.exponentialRampToValueAtTime(Math.max(peak, 0.0001), t0 + attack);
    param.exponentialRampToValueAtTime(0.0001, t0 + attack + decay);
  }
  function burst(c, t0, opts) {
    // 滤波噪声爆：type/dur/freq(from,to)/Q/gain
    var src = c.createBufferSource(); src.buffer = noiseBuf(c); src.loop = true;
    var f = c.createBiquadFilter(); f.type = opts.type || "bandpass"; f.Q.value = opts.Q || 1;
    f.frequency.setValueAtTime(opts.from, t0);
    if (opts.to && opts.to !== opts.from) f.frequency.exponentialRampToValueAtTime(opts.to, t0 + opts.dur);
    var g = c.createGain();
    env(g.gain, t0, opts.gain || 0.3, opts.attack || 0.005, opts.dur);
    src.connect(f); f.connect(g); g.connect(master);
    src.start(t0); src.stop(t0 + opts.dur + (opts.attack || 0.005) + 0.05);
  }
  function tone(c, t0, opts) {
    // 单振荡器：wave/freq(from,to)/dur/gain
    var o = c.createOscillator(); o.type = opts.wave || "sine";
    o.frequency.setValueAtTime(opts.from, t0);
    if (opts.to && opts.to !== opts.from) o.frequency.exponentialRampToValueAtTime(opts.to, t0 + (opts.glide || opts.dur));
    var g = c.createGain();
    env(g.gain, t0, opts.gain || 0.2, opts.attack || 0.005, opts.dur);
    o.connect(g); g.connect(master);
    o.start(t0); o.stop(t0 + opts.dur + (opts.attack || 0.005) + 0.05);
  }

  var MATERIALS = {
    metal: function (c, t) {
      [523, 791, 1204].forEach(function (f, i) {
        tone(c, t, { wave: i ? "triangle" : "square", from: f, to: f * 0.97, dur: 0.5 - i * 0.12, gain: 0.08 / (i + 1) });
      });
      burst(c, t, { type: "bandpass", from: 3200, Q: 6, dur: 0.18, gain: 0.16 });
    },
    wood: function (c, t) {
      tone(c, t, { wave: "sine", from: 170, to: 92, dur: 0.13, gain: 0.4 });
      burst(c, t, { type: "lowpass", from: 900, Q: 1, dur: 0.07, gain: 0.25 });
    },
    paper: function (c, t) {
      for (var i = 0; i < 4; i++)
        burst(c, t + i * 0.075, { type: "highpass", from: 2600 + i * 400, Q: 0.8, dur: 0.05, gain: 0.12 });
    },
    liquid: function (c, t) {
      tone(c, t, { wave: "sine", from: 320, to: 150, dur: 0.22, gain: 0.2 });
      burst(c, t + 0.03, { type: "bandpass", from: 1300, to: 420, Q: 3, dur: 0.3, gain: 0.14 });
    },
    fabric: function (c, t) {
      burst(c, t, { type: "bandpass", from: 750, to: 2300, Q: 2, dur: 0.22, gain: 0.16 });
    },
    beast: function (c, t) {
      tone(c, t, { wave: "sawtooth", from: 92, to: 54, dur: 0.5, gain: 0.16 });
      burst(c, t + 0.05, { type: "lowpass", from: 320, Q: 1, dur: 0.42, gain: 0.14 });
    },
    chime: function (c, t) {
      tone(c, t, { wave: "triangle", from: 587, dur: 0.4, gain: 0.16 });
      tone(c, t + 0.09, { wave: "triangle", from: 880, dur: 0.55, gain: 0.12 });
      burst(c, t + 0.02, { type: "highpass", from: 5200, Q: 0.7, dur: 0.3, gain: 0.04 });
    },
    softclick: function (c, t) {
      tone(c, t, { wave: "sine", from: 640, to: 520, dur: 0.06, gain: 0.1 });
    },
  };

  // 环境底噪：day（白日风）/ night（夜风更低沉）。单实例，重复调用先淡出旧的。
  function stopAmbient() {
    if (!ambient) return;
    try {
      ambient.gain.gain.cancelScheduledValues(ctx.currentTime);
      ambient.gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.4);
      var nodes = ambient; setTimeout(function () { try { nodes.src.stop(); } catch (e) {} }, 1500);
    } catch (e) {}
    ambient = null; ambientKey = null;
  }
  function startAmbient(kind) {
    if (muted || ambientKey === kind) return;
    var c = ensure(); if (!c) return;
    stopAmbient();
    ambientKey = kind;
    var src = c.createBufferSource(); src.buffer = noiseBuf(c); src.loop = true;
    var f = c.createBiquadFilter(); f.type = "lowpass";
    f.frequency.value = kind === "night" ? 240 : 420;
    var lfo = c.createOscillator(); lfo.frequency.value = 0.07;
    var lfoG = c.createGain(); lfoG.gain.value = kind === "night" ? 60 : 120;
    lfo.connect(lfoG); lfoG.connect(f.frequency);
    var g = c.createGain(); g.gain.value = 0.0001;
    g.gain.setTargetAtTime(kind === "night" ? 0.028 : 0.04, c.currentTime, 1.2);
    src.connect(f); f.connect(g); g.connect(master);
    src.start(); lfo.start();
    ambient = { src: src, gain: g };
  }

  // 首次手势解锁：此前创建的环境底噪此刻补播
  function onFirstGesture() {
    if (!ctx || ctx.state === "suspended") ensure();
    if (ambientKey && !ambient) { var k = ambientKey; ambientKey = null; startAmbient(k); }
  }
  if (typeof document !== "undefined")
    document.addEventListener("pointerdown", onFirstGesture, { passive: true });

  var api = {
    play: function (name) {
      if (muted) return;
      var c = ensure(); if (!c) return;
      var fn = MATERIALS[name]; if (fn) fn(c, c.currentTime);
    },
    ambient: startAmbient,
    stopAmbient: stopAmbient,
    isMuted: function () { return muted; },
    toggle: function () {
      muted = !muted;
      try { localStorage.setItem(MUTE_KEY, muted ? "1" : "0"); } catch (e) {}
      if (master) master.gain.value = muted ? 0 : 0.9;
      if (muted) { if (ambient) ambient.gain.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.2); }
      else if (ambientKey && !ambient) { var k = ambientKey; ambientKey = null; startAmbient(k); }
      else if (ambient && !muted) ambient.gain.gain.setTargetAtTime(ambientKey === "night" ? 0.028 : 0.04, ctx.currentTime, 0.3);
      return muted;
    },
  };
  root.SFX = api; // 挂到全局：修复此前 IIFE 有返回值但无人接收、window.SFX 恒为 undefined 的静默失效
  return api;
})(typeof globalThis !== "undefined" ? globalThis : this);
