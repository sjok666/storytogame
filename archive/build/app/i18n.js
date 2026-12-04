/* 显式偏好优先于浏览器语言；cookie 为 Next 服务端的共同来源。 */
(function () {
  "use strict";
  var match = document.cookie.match(/(?:^|;\s*)casefile-lang=(en|zh)(?:;|$)/);
  var locale = match ? match[1] : "en";
  if (!match) { try { locale = localStorage.getItem("casefile-lang") === "zh" ? "zh" : "en"; } catch {} }
  document.documentElement.lang = locale === "zh" ? "zh-CN" : "en";
  document.cookie = "casefile-lang=" + locale + "; Max-Age=31536000; Path=/; SameSite=Lax";
  var dictionary = window.CasefileDictionary || {};
  var protectedText = new Set();
  var featured = ["speckled-band", "lamplighter", "canterville"];
  function protect(value) {
    if (typeof value === "string") protectedText.add(value.trim());
    else if (Array.isArray(value)) value.forEach(protect);
    else if (value && typeof value === "object") Object.values(value).forEach(protect);
    return value;
  }
  function t(text) { var entry = dictionary[text]; return entry ? entry[locale] : text; }
  function html(text) {
    // 仅翻译源码中的界面模板，在插入案件正文之前完成，保留标签和事件绑定。
    return text.replace(/(^|>)([^<>]+)(?=<|$)/g, function (_, lead, value) {
      var key = value.trim(); return lead + (key ? value.replace(key, t(key)) : value);
    }).replace(/(aria-label|placeholder|title)=(["'])(.*?)\2/g, function (_, name, quote, value) { return name + "=" + quote + t(value) + quote; });
  }
  function read(url) { return fetch(url, { cache: "no-store", credentials: "same-origin" }).then(function (r) { if (!r.ok) throw new Error("Case unavailable"); return r.json(); }); }
  function loadCase(slug) {
    if (!/^[A-Za-z0-9][A-Za-z0-9_-]{0,63}$/.test(slug)) return Promise.reject(new Error("Invalid case ID"));
    // 仅精选包使用语言变体，用户生成的正文不随界面语言转换。
    var english = function () {
      if (location.protocol === "file:" && slug === "speckled-band" && window.__CASE__) return Promise.resolve(window.__CASE__);
      return read("/api/cases/" + encodeURIComponent(slug)).catch(function () { return read("cases/" + slug + ".json"); });
    };
    return (locale === "zh" && featured.indexOf(slug) >= 0
      ? read("cases/" + slug + ".zh.json").catch(english) : english()).then(protect);
  }
  function translateNode(node) {
    var parent = node.parentElement;
    if (!parent || parent.closest("script,style,code,pre,[data-case-content],.language-toggle")) return;
    var text = node.nodeValue, key = text.trim();
    if (!key || protectedText.has(key)) return;
    var value = t(key);
    if (value !== key) node.nodeValue = text.replace(key, value);
  }
  function translate(root) {
    if (root.nodeType === 3) { translateNode(root); return; }
    if (root.nodeType !== 1 && root !== document) return;
    // 案件正文也可能由内置脚本同步加载，翻译前始终收集原文字符串。
    protect(window.__CASE__ || window.SpeckledCase);
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) translateNode(walker.currentNode);
    var nodes = root.querySelectorAll ? root.querySelectorAll("[placeholder],[aria-label],[title]") : [];
    nodes.forEach(function (el) { ["placeholder", "aria-label", "title"].forEach(function (attr) { var key = el.getAttribute(attr); if (key && !protectedText.has(key) && t(key) !== key) el.setAttribute(attr, t(key)); }); });
  }
  function mount() {
    var header = document.querySelector("header,.case-header,.heading,.topbar") || document.querySelector(".case-menu") || document.body;
    var group = document.createElement("div");
    group.className = "language-toggle"; group.setAttribute("role", "group"); group.setAttribute("aria-label", locale === "zh" ? "界面语言" : "Language");
    ["en", "zh"].forEach(function (lang, index) {
      if (index) group.appendChild(document.createTextNode(" | "));
      var button = document.createElement("button"); button.type = "button"; button.lang = lang; button.textContent = lang === "en" ? "EN" : "中文"; button.setAttribute("aria-pressed", String(locale === lang));
      button.onclick = function () {
        document.cookie = "casefile-lang=" + lang + "; Max-Age=31536000; Path=/; SameSite=Lax";
        try { localStorage.setItem("casefile-lang", lang); } catch {}
        // 整页刷新重新装载原文，避免旧语言案件与新语言界面混用。
        location.reload();
      }; group.appendChild(button);
    });
    header.appendChild(group); translate(document);
    new MutationObserver(function (records) { records.forEach(function (record) { if (record.type === "characterData") translateNode(record.target); else if (record.type === "attributes") { var el=record.target,key=el.getAttribute(record.attributeName); if(key && t(key)!==key)el.setAttribute(record.attributeName,t(key)); } else record.addedNodes.forEach(translate); }); }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "aria-label", "title"] });
  }
  window.Casefile = { locale: locale, t: t, loadCase: loadCase, protect: protect, isContent: function (text) { return protectedText.has(text); }, translate: translate, html: html };
  document.addEventListener("DOMContentLoaded", mount);
})();
