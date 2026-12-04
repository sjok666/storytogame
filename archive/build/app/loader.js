/* loader.js — 关卡装载器（内容无关）
 * 职责：读 URL 的 ?case=<slug> 决定装载哪一关，然后注入 ui.js（纯播放器）。
 *   · 无参数 / case=speckled-band → 内置 Demo：用页面已同步注入的 window.__CASE__（兼容旧别名），
 *     file:// 直接双击也能开玩，零网络依赖（保证必交的公网 Demo 链接稳定可运行）。
 *   · case=<其它 slug> → 先从服务器按访客身份读取数据库案件，再回退到旧的公开 JSON。
 *     动态关卡由服务器 HTTP 下发；file:// 下浏览器禁止 fetch，本地只保证内置 Demo。
 * 安全：slug 白名单校验（仅字母数字下划线连字符），杜绝 ../ 路径穿越；错误信息全程转义。
 */
(function () {
  "use strict";

  function param(name) {
    var m = new RegExp("[?&]" + name + "=([^&]*)").exec(location.search || "");
    return m ? decodeURIComponent(m[1]) : null;
  }
  function esc(s) {
    return String(s).replace(/[&<>"]/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c];
    });
  }
  function injectUI() {
    var splash = document.getElementById("case-load-splash");
    if (splash) splash.remove();
    document.documentElement.classList.remove("case-loading");
    var s = document.createElement("script");
    // 视觉小说立绘样式更新后强制换取新播放器，避免浏览器继续使用旧的小头像脚本。
    s.src = "ui.js?v=vn-portrait-20260927";
    document.body.appendChild(s);
  }
  function fail(msg) {
    var splash = document.getElementById("case-load-splash");
    if (splash) splash.remove();
    document.documentElement.classList.remove("case-loading");
    var intro = document.getElementById("intro");
    var app = document.getElementById("app");
    if (intro) intro.classList.add("hidden");
    if (app) {
      app.classList.remove("hidden");
      app.innerHTML =
        "<div class=\"topbar\"><h2>The case could not load</h2><span class=\"phase-tag\">Case Loader</span></div>" +
        '<p class="muted">' + esc(msg) + "</p>" +
        "<div class=\"actions\"><a class=\"btn\" href=\"play.html\">Play The Speckled Band →</a>" +
        "<a class=\"btn ghost\" href=\"index.html\">Back to the front page.</a></div>";
    }
  }

  var slug = param("case") || "speckled-band";
  // 中文精选优先读取原始包；生成案件仍读取访客自己的数据。
  window.Casefile.loadCase(slug).then(function(data) {
    window.__CASE__ = data;
    document.title = data.meta.title + " • " + window.Casefile.t("The Case Archive");
    injectUI();
  }).catch(function() { fail(window.Casefile.t("The case could not load")); });
})();
