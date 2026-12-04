(function () {
  "use strict";
  // 档案馆只读案卷数据，不复制游戏规则，保证展示层与运行层职责分离。
  var root = document.getElementById("archive-room");
  if (!root) return;
  var nav = root.querySelector(".archive-nav");
  var panels = root.querySelectorAll(".archive-panel");
  function esc(value) {
    return String(value == null ? "" : value).replace(/[&<>"]/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c];
    });
  }
  function render(data) {
    var chars = data.characters || [];
    var locations = data.locations || {};
    var truths = data.truth || [];
    root.querySelector("[data-panel=characters]").innerHTML =
      window.Casefile.html("<h3>Personal relationship files</h3><div class=\"archive-grid\">") +
      chars.map(function (c) {
        return "<article class=\"archive-item\"><strong>" + esc(c.name) +
          "</strong><small>" + esc(c.role) + "</small><p>" + esc(c.portrait || "") + "</p></article>";
      }).join("") + "</div>";
    root.querySelector("[data-panel=scenes]").innerHTML =
      window.Casefile.html("<h3>Scene Routes</h3><div class=\"archive-grid\">") +
      Object.keys(locations).map(function (key) {
        return "<article class=\"archive-item\"><strong>" + esc(locations[key].name) +
          "</strong><small>" + esc((locations[key].hotspots || []).length) + window.Casefile.html(" It's a lead to investigate.</small><p>From observing the evidence, back to the chain of reasoning.</p></article>");
      }).join("") + "</div>";
    root.querySelector("[data-panel=themes]").innerHTML =
      window.Casefile.html("<h3>Reading the Themes</h3><div class=\"archive-quote\">The real answer is not hidden in an explanation, but at the moment when you are willing to connect the clues.</div>") +
      truths.slice(0, 4).map(function (t) { return "<p>• " + esc(t.text) + " <small>" + esc(t.line) + "</small></p>"; }).join("");
    root.querySelector("[data-panel=reading]").innerHTML =
      window.Casefile.html("<h3>Quote Chapters</h3><p>Original evidence, role motivations and game trails were kept in the same file.</p>") +
      window.Casefile.html("<a class=\"btn\" href=\"play.html?case=speckled-band\">Enter playable files</a>");
  }
  nav.addEventListener("click", function (event) {
    var button = event.target.closest("button");
    if (!button) return;
    nav.querySelectorAll("button").forEach(function (item) { item.classList.remove("active"); });
    button.classList.add("active");
    panels.forEach(function (panel) { panel.classList.toggle("active", panel.dataset.panel === button.dataset.panel); });
  });
  window.Casefile.loadCase("speckled-band").then(render).catch(function () {});
})();
