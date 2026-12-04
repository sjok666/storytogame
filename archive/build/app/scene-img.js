(function (root) {
  "use strict";
  var GIF_KEYS = { vigil: 1, grounds: 1 };
  function tryUpgrade(img) {
    var src = img.getAttribute("src") || "";
    var m = /assets\/([a-z-]+)\.jpg/i.exec(src);
    if (!m || !GIF_KEYS[m[1]] || img.dataset.gifDone) return;
    img.dataset.gifDone = "1";
    var gif = new Image();
    gif.onload = function () { img.src = gif.src; };
    gif.onerror = function () { };
    gif.src = "assets/anim/" + m[1] + ".gif";
  }
  function tryUpgradeAll() {
    [].slice.call(document.querySelectorAll("img")).forEach(tryUpgrade);
  }
  function start() {
    tryUpgradeAll();
    var mo = new MutationObserver(function () { tryUpgradeAll(); });
    mo.observe(document.body, { childList: true, subtree: true });
    setInterval(tryUpgradeAll, 2000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})(typeof globalThis !== "undefined" ? globalThis : this);
