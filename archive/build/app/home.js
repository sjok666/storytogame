/* home.js — 首页（四段，内容无关）：
 * ① 精选游戏：人工精修、即点即玩（tier=featured）
 * ② 知乎故事来源：开放内容真实返回（标题/摘要/文章编号），选择文章→改编预览→生成
 * ③ 我的生成记录：生成中/可试玩/失败；可继续或重试（与 /api/cases 对账，校验未过不标可玩）
 * ④ 折叠的开发中入口：多人房间 / 直接上传
 * 承诺区分：精选=品质承诺；生成=「AI 生成 · 未精修」初版，页面处处显式标注。
 * 降级：知乎接口异常时显示明确标注的预置内容，不伪装实时；不支持搜索就不做假搜索框。
 */
(function () {
  "use strict";

  var grid = document.getElementById("case-grid");
  var statusEl = document.getElementById("status");
  var GEN_KEY = "zhiverse-generations-v1";
  var generation = { checked: false, available: false, message: window.Casefile.html("Checking the generation service…") };

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) {
      return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c];
    });
  }
  function responseMessage(payload, fallback) {
    return (payload && (payload.message || (payload.error && payload.error.message))) || fallback;
  }
  function setStatus(msg, kind) {
    statusEl.textContent = msg || "";
    statusEl.style.color = kind === "error" ? "#e08b7a" : kind === "ok" ? "#9bbf7a" : "#d8c7a399";
  }
  function renderGenerationStatus() {
    var el = document.getElementById("generation-status");
    if (!el) return;
    el.textContent = generation.message;
    el.style.color = generation.available ? "#9bbf7a" : "#d8c7a3";
  }
  function loadGenerationStatus() {
    return fetch("/api/generate/status", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        generation.checked = true;
        generation.available = Boolean(j && j.available);
        generation.message = (j && j.message) || window.Casefile.html("Story generation service status is unknown.");
        renderGenerationStatus();
      })
      .catch(function () {
        generation.checked = true;
        generation.available = false;
        generation.message = window.Casefile.html("It is not possible to confirm the status of the story generation service for the time being, but please refresh it later.");
        renderGenerationStatus();
      });
  }

  /* ---------- ① 精选游戏 ---------- */
  function caseCard(c) {
    var cover = c.cover
      ? '<img class="cover" src="' + esc(c.cover) + '" alt="' + esc(c.title) + '" loading="lazy" onerror="this.classList.add(\'placeholder\');this.removeAttribute(\'src\');this.textContent=\'Case file\'">'
      : window.Casefile.html("<div class=\"cover placeholder\">Case files</div>");
    return '<div class="case">' + cover +
      '<div class="body"><div class="t">' + esc(c.title) + " <small>" + esc(c.subtitle || "") + "</small></div>" +
      '<div class="blurb">' + esc(c.blurb || "") + "</div>" +
      '<div class="meta">' + esc(window.Casefile.t(c.genre || "Interactive fiction")) + " · " + esc(c.minutes || "10") + window.Casefile.html(" min · ") + esc(c.license || c.source || "") + "</div>" +
      window.Casefile.html("<div class=\"meta\"><span class=\"badge soft\">Featured · Handcrafted</span></div></div>") +
      '<div class="foot"><a class="btn" href="' + esc(c.play || ("play.html?case=" + c.slug)) + '">Play Case →</a></div></div>';
  }
  function renderCases(list) {
    if (!list.length) { grid.innerHTML = window.Casefile.html("<p class=\"muted\">There are no selected works.</p>"); return; }
    if (window.Casefile.locale === "zh") {
      Promise.all(list.map(function (item) {
        return window.Casefile.loadCase(item.slug).then(function (data) {
          return Object.assign({}, item, {title:data.meta.title,subtitle:data.meta.subtitle || "",blurb:data.meta.blurb || data.intro.text,license:window.Casefile.t(item.license)});
        }).catch(function () { return item; });
      })).then(function (localized) { grid.innerHTML = localized.map(caseCard).join(""); });
      return;
    }
    grid.innerHTML = list.map(caseCard).join("");
  }
  function loadCases() {
    var fallback = [{
      slug: "speckled-band", title: window.Casefile.html("The Speckled Band"), subtitle: window.Casefile.html("A Night at Stoke Moran"),
      blurb: window.Casefile.html("A veiled visitor, a locked bedroom, and a dying warning. Follow Helen Stoner to Stoke Moran and trace the low whistle that sounded on the night her sister died."),
      genre: window.Casefile.html("Detective Mystery"), minutes: "12–18", license: window.Casefile.html("Public Domain (Gutenberg #1661)"),
      cover: "assets/helenroom.jpg", play: "play.html?case=speckled-band"
    }, {
      slug: "lamplighter", title: window.Casefile.html("The Lamplighter"), subtitle: window.Casefile.html("Nanping · 1999"),
      blurb: window.Casefile.html("A father has kept the harbor light burning for thirty years. His daughter brings home a demolition agreement, and you have one night to hear them both."),
      genre: window.Casefile.html("Branching Drama"), minutes: "8–12", license: window.Casefile.html("Original work"),
      cover: "assets/tower.jpg", play: "play.html?case=lamplighter"
    }, {
      slug: "canterville", title: window.Casefile.html("The Canterville Ghost"), subtitle: window.Casefile.html("1884 · A Manor Nobody Wanted"),
      blurb: "A bloodstain keeps returning and chains rattle at midnight. Follow Virginia into the garden and learn why a ghost has waited three centuries to be heard.",
      genre: window.Casefile.html("Branching Drama · Listening and Empathy"), minutes: "8–12", license: window.Casefile.html("Public Domain"),
      cover: "assets/hall.jpg", play: "play.html?case=canterville"
    }];
    if (location.protocol === "file:") { renderCases(fallback); return; }
    fetch("/api/cases", { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (j) {
        var list = (j.cases || []).filter(function (c) { return c.tier === "featured"; });
        renderCases(list.length ? list : fallback);
      })
      .catch(function () { renderCases(fallback); });
  }

  /* ---------- ② 知乎故事来源（首页选文区） ---------- */
  function loadZhihu() {
    var box = document.getElementById("zhihu-list");
    if (!box) return;
    box.innerHTML = window.Casefile.html('<div class="zhihu-searchbar"><input id="zhihu-search" placeholder="Search novels, authors, or keywords" aria-label="Search stories"><button class="btn" id="zhihu-search-btn">Search</button><button class="btn ghost" id="zhihu-clear-btn">All</button></div><div id="zhihu-results" aria-live="polite"></div>');
    var input = document.getElementById("zhihu-search");
    var results = document.getElementById("zhihu-results");
    var current = 0;
    function request(keyword) {
      var requestId = ++current;
      results.innerHTML = window.Casefile.html('<p class="muted">Searching stories…</p>');
      fetch("/api/sources/search?lang=" + window.Casefile.locale + "&q=" + encodeURIComponent(keyword), { cache: "no-store" })
        .then(function (response) { if (!response.ok) throw new Error("Search failed"); return response.json(); })
        .then(function (json) {
          if (requestId !== current) return;
          var hits = json.hits || [];
          results.innerHTML = hits.map(function (item, index) {
            var provider = {library:window.Casefile.html("Library"), wikisource:window.Casefile.html("Wikisource"), gutenberg:window.Casefile.html("Project Gutenberg")}[item.source] || item.source;
            return '<article class="zhihu-item"><span class="source-badge">' + esc(window.Casefile.t(provider)) + '</span><h3 data-case-content>' + esc(item.title) + '</h3><div class="source-meta" data-case-content>' + esc([item.author, item.year].filter(Boolean).join(" · ")) + '</div><p data-case-content>' + esc(item.excerpt || "") + '</p><button class="btn ghost" data-work="' + index + '">Choose a section</button><div class="source-sections"></div></article>';
          }).join("") || window.Casefile.html('<p class="muted">No stories matched your search.</p>');
          results.querySelectorAll("[data-work]").forEach(function (button) {
            button.onclick = function () {
              var hit = hits[Number(button.dataset.work)], target = button.nextElementSibling;
              button.disabled = true; target.textContent = window.Casefile.t(window.Casefile.html("Loading sections…"));
              fetch("/api/sources/work?source=" + encodeURIComponent(hit.source) + "&id=" + encodeURIComponent(hit.id))
                .then(function (r) { if (!r.ok) throw new Error("Work unavailable"); return r.json(); })
                .then(function (j) {
                  var sectionCount = j.work.sections.length;
                  target.innerHTML = window.Casefile.html('<select aria-label="Choose a section" data-case-content>') + j.work.sections.map(function (section) { return '<option value="' + esc(section.id) + '">' + esc(section.title) + ' · ' + esc(section.charCount) + '</option>'; }).join("") + window.Casefile.html('</select><button class="btn">Preview</button>');
                  target.querySelector("button").onclick = function () {
                    var sectionId = target.querySelector("select").value;
                    fetch("/api/story/import", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({source:hit.source,id:hit.id,sectionId:sectionId})})
                      .then(function (r) { if (!r.ok) throw new Error("Import failed"); return r.json(); })
                      .then(function (j) {
                        var doc = j.document;
                        runPreview({workId:hit.id,title:doc.title,author:hit.author || "",source:hit.url || hit.source,text:doc.paragraphs.map(function (paragraph) { return paragraph.text; }).join("\n\n"),sourceScope:doc.truncated ? "excerpt" : (sectionCount === 1 ? "full" : "excerpt")});
                      }).catch(function () { setStatus(window.Casefile.t(window.Casefile.html("The source could not load. Try again.")), "error"); });
                  };
                }).catch(function () { target.textContent = window.Casefile.t(window.Casefile.html("The source could not load. Try again.")); })
                .finally(function () { button.disabled = false; });
            };
          });
        }).catch(function () { if (requestId === current) results.innerHTML = window.Casefile.html('<p class="muted">Search is unavailable. You can still upload a novel below.</p>'); });
    }
    document.getElementById("zhihu-search-btn").onclick = function () { request(input.value.trim()); };
    document.getElementById("zhihu-clear-btn").onclick = function () { input.value = ""; request(""); };
    input.onkeydown = function (event) { if (event.key === "Enter") request(input.value.trim()); };
    request("");
  }

  var GEN_KEY = "zhiverse-generations-v1";
  function getGens() { try { return JSON.parse(localStorage.getItem(GEN_KEY) || "[]"); } catch (e) { return []; } }
  function upsertGen(rec, previousSlug) {
    var g = getGens();
    var i = -1;
    for (var k = 0; k < g.length; k++) {
      if (g[k].slug === rec.slug || (previousSlug && g[k].slug === previousSlug)) { i = k; break; }
    }
    if (i >= 0) g[i] = Object.assign(g[i], rec); else g.unshift(rec);
    localStorage.setItem(GEN_KEY, JSON.stringify(g.slice(0, 20)));
    renderMine();
  }
  // 数据库删除成功后同步移除本机索引，避免首页留下指向不存在案件的入口。
  function removeGen(slug) {
    localStorage.setItem(GEN_KEY, JSON.stringify(getGens().filter(function (item) { return item.slug !== slug; })));
    renderMine();
  }

  function confirmForm() {
    return '<div class="confirm-form">' +
      window.Casefile.html("<label style=\"display:block;margin:10px 0\"><input type=\"radio\" name=\"faith\" value=\"faithful\" checked> Faithful adaptation</label>") +
      window.Casefile.html("<label style=\"display:block;margin:10px 0\"><input type=\"radio\" name=\"faith\" value=\"parallel\"> Allow alternate endings</label>") +
      window.Casefile.html("<label style=\"display:block;margin:10px 0\">Source coverage <select id=\"source-scope\"><option value=\"unknown\" selected>Unknown</option><option value=\"full\">Full text</option><option value=\"excerpt\">Excerpt</option></select></label>") +
      window.Casefile.html("<label style=\"display:block;margin:14px 0\"><input type=\"checkbox\" id=\"auth-ok\"> I have permission to adapt this text and understand the result is an AI-generated draft.</label>") +
      window.Casefile.html("<div class=\"actions\"><button class=\"btn\" id=\"gen-start\" disabled>Generate →</button>") +
      window.Casefile.html("<button class=\"btn ghost\" id=\"gen-cancel\">Cancel</button></div></div>");
  }
  function runPreview(article) {
    var ov = document.getElementById("preview-modal");
    var body = document.getElementById("preview-body");
    if (!ov || !body) {
      setStatus(window.Casefile.html("Modifying the preview window to load failed. Please refresh the page and try again."), "error");
      return;
    }
    var close = document.getElementById("preview-close");
    if (close) close.onclick = function () { ov.classList.add("hidden"); };
    body.innerHTML = window.Casefile.html("<p class=\"muted\">AI is judging whether or not this is suitable for adaptation and for what to play... (approximately 10-20 seconds)</p>");
    ov.classList.remove("hidden");
    // 原文预览不依赖模型服务；改编评估失败时仍可阅读已选章节。
    function showSourcePreview() {
      var title = document.createElement("h3"); title.setAttribute("data-case-content", ""); title.textContent = article.title;
      var sourcePreview = document.createElement("div");
      sourcePreview.className = "source-preview"; sourcePreview.setAttribute("data-case-content", ""); sourcePreview.textContent = article.text;
      body.prepend(sourcePreview); body.prepend(title);
    }
    showSourcePreview();
    var bind = function (j) {
      if (!j || !j.ok) {
        body.innerHTML = window.Casefile.html("<div class=\"card\"><h3>Generation Unavailable</h3><p class=\"muted\">") +
          esc(window.Casefile.t("The adaptation preview is not complete, please try again later.")) +
          window.Casefile.html("</p><p class=\"num\">Knowing that content can continue to browse, story-generation services can continue to adapt from here.</p>") +
          window.Casefile.html("<div class=\"actions\"><button class=\"btn ghost\" id=\"gen-cancel\">Close</button></div></div>");
        showSourcePreview();
        body.querySelector("#gen-cancel").onclick = function () { ov.classList.add("hidden"); };
        return;
      }
      var suit = j && j.suitable;
      var estimatedMinutes = j.estimate && Number(j.estimate.minutes);
      var timeText = estimatedMinutes ? window.Casefile.html("Approximately ") + estimatedMinutes + " " + window.Casefile.t("min") : window.Casefile.html("Time to match play to estimate");
      body.innerHTML =
        '<div class="card"><h3>' + esc(article.title) + "</h3>" +
          window.Casefile.html("<p class=\"muted\">The judgment:") + " " + (j.isMystery ? window.Casefile.t("Logic/Suspension") : window.Casefile.html("I don't think so.")) + " · " + window.Casefile.html("I'm sure. ") + esc(j.confidence == null ? "?" : j.confidence) + ") · " + '<span data-case-content>' + esc(j.genreNote || "") + '</span>' + "</p>" +
          window.Casefile.html("<p>Play Direction:<b>") + '<span data-case-content>' + esc(j.playStyle || "") + '</span>' + "</b></p>" +
          window.Casefile.html("<p>Projected size:") + esc((j.estimate && j.estimate.characters) || "?") + window.Casefile.html(" People... ") + esc((j.estimate && j.estimate.scenes) || "?") + window.Casefile.html(" Scene... ") + esc(timeText) + "</p>" +
          (suit ? "<p class=\"num\">Generates the first edition of the \"AI-generated-unrefined\" game, which is different from the quality of the selected game.</p>" : '<p style="color:#c9963f">⚠ ' + esc(j.degradedNote || window.Casefile.html("The work cannot be faithfully carried while it is currently in operation and is not generated.")) + "</p>") +
          "</div>" + (suit ? confirmForm() : window.Casefile.html("<div class=\"actions\"><button class=\"btn ghost\" id=\"gen-cancel\">Close</button></div>"));
      showSourcePreview();
      if (article.sourceScope && body.querySelector("#source-scope")) body.querySelector("#source-scope").value = article.sourceScope;
      if (!suit) {
        // 当前运行时不兼容时不展示生成入口，避免把其他体裁伪装成调查推理游戏。
        body.querySelector("#gen-cancel").onclick = function () { ov.classList.add("hidden"); };
        return;
      }
      var auth = body.querySelector("#auth-ok");
      var start = body.querySelector("#gen-start");
      var cancel = body.querySelector("#gen-cancel");
      auth.onchange = function () { start.disabled = !auth.checked; };
      cancel.onclick = function () { ov.classList.add("hidden"); };
      start.onclick = function () {
        var faith = (body.querySelector('input[name="faith"]:checked') || {}).value || "faithful";
        var sourceScope = (body.querySelector("#source-scope") || {}).value || article.sourceScope || "unknown";
        var slug = "story-" + Date.now().toString(36);
        var source = article.source || article.author || "Story library";
        upsertGen({ slug: slug, title: article.title, source: source, state: "running", mode: faith, sourceScope: sourceScope, text: article.text, ts: Date.now() });
        ov.classList.add("hidden");
        document.getElementById("sec-mine").scrollIntoView({ behavior: "smooth" });
        fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ text: article.text, slug: slug, title: article.title, source: source, sourceScope: sourceScope, mode: faith }) })
          .then(function (r) { return r.json().then(function (j2) { return { http: r.status, j: j2 }; }); })
          .then(function (res) {
            var generatedSlug = (res.j && res.j.slug) || slug;
            if ((res.http === 200 || res.http === 201) && res.j.ok) {
              upsertGen({ slug: generatedSlug, title: article.title, source: source, state: "ready", mode: faith, sourceScope: sourceScope, ts: Date.now() }, slug);
              // 生成完成后直接进入调查，不再把用户留在首页素材区手动寻找“我的游戏”。
              location.assign((res.j && res.j.play) || ("play.html?case=" + encodeURIComponent(generatedSlug)));
            } else {
              upsertGen({ slug: slug, title: article.title, source: source, state: "failed", reason: responseMessage(res.j, "HTTP " + res.http), mode: faith, sourceScope: sourceScope, text: article.text, ts: Date.now() });
            }
          })
          .catch(function (e) { upsertGen({ slug: slug, title: article.title, source: source, state: "failed", reason: e.message, mode: faith, sourceScope: sourceScope, text: article.text, ts: Date.now() }); });
      };
    };
    fetch("/api/generate/preview", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text: article.text }) })
      .then(function (r) { return r.json(); })
      .then(bind)
      .catch(function (e) { bind({ ok: false, reason: e.message }); });
  }

  /* ---------- ③ 我的生成记录 ---------- */
  function renderMine() {
    var box = document.getElementById("mine-list");
    if (!box) return;
    var g = getGens();
    if (!g.length) { box.innerHTML = window.Casefile.html("<p class=\"muted\">Choose a story above or upload your own to generate a case.</p>"); return; }
    fetch("/api/cases", { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
      var ready = {};
      (j.cases || []).forEach(function (c) { ready[c.slug] = 1; });
      box.innerHTML = g.map(function (x) {
        var state = x.state === "running" ? (ready[x.slug] ? "ready" : "running") : x.state;
        var chip = state === "ready" ? "<span class=\"badge\">Playable · AI-generated draft</span>"
          : state === "running" ? "<span class=\"badge soft\">Generating...</span>"
          : window.Casefile.html("<span class=\"badge\" style=\"background:#7a2418;color:#fff\">Failed</span>");
        var hasText = Boolean(x.text && String(x.text).trim().length >= 200);
        var action = state === "ready"
          ? '<a class="btn" href="play.html?case=' + esc(x.slug) + "\">Keep playing.</a>" +
            '<button class="btn ghost" data-regenerate="' + esc(x.slug) + '"' + (hasText ? '' : ' disabled title="' + esc(window.Casefile.t('The original text is required to regenerate this case.')) + '"') + ">Regenerate</button>"
          : (state === "failed" ? '<button class="btn ghost" data-regenerate="' + esc(x.slug) + '"' + (hasText ? '' : ' disabled title="' + esc(window.Casefile.t('The original text is required to regenerate this case.')) + '"') + ">Retry Generation</button>" : "");
        var reason = state === "failed" && x.reason ? window.Casefile.html("<p class=\"muted\" style=\"font-size:12.5px;margin:4px 0 0\">Reason:") + esc(x.reason) + "</p>" : "";
        return '<div class="zhihu-item"><div style="display:flex;gap:12px;align-items:center;justify-content:space-between;flex-wrap:wrap">' +
          '<div><strong data-case-content>' + esc(x.title) + "</strong> " + chip + reason + '</div><div class="actions" style="margin:0">' + action +
          (state !== "running" ? '<button class="btn ghost" data-delete="' + esc(x.slug) + "\" style=\"color:#e08b7a;border-color:#7a2418\">Delete</button>" : '') + "</div></div></div>";
      }).join("");
      [].slice.call(box.querySelectorAll("[data-regenerate]")).forEach(function (b) {
        b.onclick = function () {
          var rec = null;
          getGens().forEach(function (x) { if (x.slug === b.getAttribute("data-regenerate")) rec = x; });
          if (!rec || !rec.text) return;
          if (!window.confirm(window.Casefile.t("Regenerate this case and its artwork?") + "\n" + rec.title)) return;
          rec.state = "running"; upsertGen(rec);
          fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ text: rec.text, slug: rec.slug, title: rec.title, source: rec.source, mode: rec.mode, sourceScope: rec.sourceScope || "unknown", force: true }) })
            .then(function (r) { return r.json().then(function (j) { return { ok: r.ok && j.ok, payload: j }; }); })
            .then(function (result) {
              var j = result.payload || {};
              upsertGen({ slug: rec.slug, title: rec.title, source: rec.source, state: result.ok ? "ready" : "failed", reason: responseMessage(j, window.Casefile.html("Failed to generate")), mode: rec.mode, sourceScope: rec.sourceScope, text: rec.text, ts: Date.now() });
              if (result.ok) location.assign(j.play || ("play.html?case=" + encodeURIComponent(rec.slug)));
            })
            .catch(function (e) { upsertGen({ slug: rec.slug, title: rec.title, source: rec.source, state: "failed", reason: e.message, mode: rec.mode, sourceScope: rec.sourceScope, text: rec.text, ts: Date.now() }); });
        };
      });
      [].slice.call(box.querySelectorAll("[data-delete]")).forEach(function (b) {
        b.onclick = function () {
          var slug = b.getAttribute("data-delete");
          var rec = getGens().filter(function (item) { return item.slug === slug; })[0];
          if (!slug || !window.confirm(window.Casefile.t("Delete this case and its artwork? This cannot be undone.") + "\n" + ((rec && rec.title) || slug))) return;
          b.disabled = true; b.textContent = window.Casefile.html("Deleting...");
          fetch("/api/cases/" + encodeURIComponent(slug), { method: "DELETE" })
            .then(function (r) { return r.json().then(function (j) { return { ok: r.ok && j.ok, payload: j }; }); })
            .then(function (result) {
              if (!result.ok) throw new Error(responseMessage(result.payload, window.Casefile.html("Failed to delete")));
              removeGen(slug);
            })
            .catch(function (e) { b.disabled = false; b.textContent = window.Casefile.html("Delete"); setStatus(window.Casefile.html("Failed to delete:") + e.message, "error"); });
        };
      });
    }).catch(function () { box.innerHTML = window.Casefile.html("<p class=\"muted\">The generation of records requires local services online.</p>"); });
  }

  /* ---------- ④ 折叠入口：直传生成（多人房间交互由 room.js 接管） ---------- */
  function bindLegacy() {
    var genBtn = document.getElementById("generate-btn");
    if (genBtn) genBtn.onclick = function () {
      var text = document.getElementById("novel-text").value;
      if (!text || text.trim().length < 200) { setStatus(window.Casefile.html("Please paste the body of at least 200 words first."), "error"); return; }
      setStatus(window.Casefile.html("Generating... (including scenery, may take a few minutes)"));
      fetch("/api/generate", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: text }) })
        .then(function (r) { return r.json(); })
        .then(function (j) {
          if (j.ok) location.assign(j.play || ("play.html?case=" + encodeURIComponent(j.slug || "")));
          else setStatus("✗ " + (j.message || window.Casefile.html("Failed to generate")), "error");
        })
        .catch(function (e) { setStatus("✗ " + e.message, "error"); });
    };
    var fileInput = document.getElementById("novel-file");
    var fileName = document.getElementById("file-name");
    var textArea = document.getElementById("novel-text");
    if (fileInput) fileInput.onchange = function () {
      var f = fileInput.files && fileInput.files[0];
      if (!f) return;
      fileName.textContent = f.name;
      var isPdf = /\.pdf$/i.test(f.name) || f.type === "application/pdf";
      var reader = new FileReader();
      reader.onload = function () {
        var content = String(reader.result || "");
        if (isPdf) {
          setStatus(window.Casefile.html("Extracting PDF text..."));
          fetch("/api/source/extract", { method: "POST", headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ format: "pdf", dataBase64: content }) })
            .then(function (r) { return r.json(); })
            .then(function (j) {
              if (!j.ok) throw new Error(responseMessage(j, window.Casefile.html("PDF Text Ripping Failed")));
              textArea.value = j.text || "";
              setStatus(window.Casefile.html("Extracted ") + (j.characters || textArea.value.length) + window.Casefile.html(" text, you can start generating."), "ok");
            })
            .catch(function (e) { textArea.value = ""; setStatus(window.Casefile.html("PDF import failed:") + e.message, "error"); });
          return;
        }
        // 原文超过生成上限时拒绝导入，避免截断后误把残文当全文分析。
        if (content.length > 160000) {
          setStatus(window.Casefile.html("The file is more than 160,000 characters and is not imported this time; please submit them separately after the original volume."), "error");
          fileName.textContent = window.Casefile.html("Not Imported");
          return;
        }
        textArea.value = content;
      };
      if (isPdf) reader.readAsDataURL(f); else reader.readAsText(f, "utf-8");
    };
  }

  /* ---------- 继续上次的调查（精选包本地存档） ---------- */
  function bindResume() {
    var btn = document.getElementById("hero-resume");
    if (!btn) return;
    var slugs = ["speckled-band", "lamplighter"];
    var found = null;
    slugs.forEach(function (s) {
      if (found) return;
      try {
        var save = JSON.parse(localStorage.getItem("zhiverse-save-" + s + "-v1") || "null");
        if (save && save.core && save.core.phase && save.core.phase !== "ending") found = s;
      } catch (e) {}
    });
    if (found) {
      btn.classList.remove("hidden");
      btn.onclick = function () { location.href = "play.html?case=" + found + "&resume=1"; };
    }
  }

  /* ---------- 启动 ---------- */
  loadCases();
  loadGenerationStatus().then(loadZhihu);
  renderMine();
  bindLegacy();
  bindResume();
})();
