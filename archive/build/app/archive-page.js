(function(){
  "use strict";
  // 案件档案页只负责展示调查资料，点击人物后切换当前档案。
  var root=document.getElementById("content");if(!root)return;
  function esc(v){return String(v==null?"":v).replace(/[&<>"]/g,function(c){return({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[c]})}
  var SLUG = (new URLSearchParams(location.search).get("case") || "speckled-band").replace(/[^A-Za-z0-9_-]/g, "");
  var CREATOR = new URLSearchParams(location.search).get("creator") === "1";
  // 侧栏链接按包参数化，保证进入资料页后仍停留在当前世界包。
  [].slice.call(document.querySelectorAll(".case-menu a[href]")).forEach(function (a) {
    var href = a.getAttribute("href") || "";
    var route = href.split("?")[0];
    if (["play.html", "characters.html", "scenes.html", "themes.html", "relations.html", "objects.html"].indexOf(route) < 0) return;
    a.href = route + "?case=" + encodeURIComponent(SLUG);
  });
  // 优先读取数据库中的用户案例，静态案例作为离线兜底。
  window.Casefile.loadCase(SLUG)
    .then(function(d){
    // 档案页和播放器共用世界包资源契约，旧包没有声明时回退到历史目录。
    function sheetFallbackId(id) { var m2 = { C01: "calm", C02: "keen", C03: "furious", C04: "calm" }; return id + "-" + (m2[id] || "calm"); }
function assetPath(kind, key, index, variant) {
      var bucket = d.assets && d.assets[kind];
      // 设定板与头像是两个独立资产，必须先处理 sheet，避免被 characters 映射提前截获。
      if (variant === "sheet" && d.assets && d.assets.sheets && d.assets.sheets[key]) return d.assets.sheets[key];
      var configured = bucket && bucket[key];
      if (typeof configured === "string" && configured) return configured;
      if (variant === "sheet") return "assets/characters/" + index + "-sheet.jpg";
      if (kind === "characters") return "assets/characters/" + index + "-bust.jpg";
      return "assets/" + key + ".jpg";
    }
    document.title = (d.meta && d.meta.title ? d.meta.title : SLUG) + window.Casefile.html(" • Archives");
    var logoTitle = document.querySelector(".case-logo b");
    if (logoTitle && d.meta && d.meta.title) logoTitle.textContent = d.meta.title;
    var footerCase = document.querySelector(".menu-bottom");
    if (footerCase && d.meta && d.meta.title) footerCase.innerHTML = window.Casefile.t("CASE /") + " " + esc(d.meta.title);
    var chars=d.characters||[], selected=0;
    function charId(c, i) { return (c && (c.id || c.key)) || ("C" + String(i + 1).padStart(2, "0")); }
    var charById = {}; chars.forEach(function (c, i) { charById[charId(c, i)] = i; });
    var requestedCharacter = new URLSearchParams(location.search).get("character") || "";
    // 从知识图谱跳转时，直接打开对应人物，而不是默认落在第一张档案。
    if (Object.prototype.hasOwnProperty.call(charById, requestedCharacter)) selected = charById[requestedCharacter];
    var graphNodes = d.graphNodes || {};
    var relations = Array.isArray(d.relations) ? d.relations : [];
    // 合并人物档案中的关系，避免世界包只声明部分 relations 时关系图缺线。
    var relationKeys = {};
    relations.forEach(function (r) {
      relationKeys[[r.from, r.to].sort().join("::")] = true;
    });
    chars.forEach(function (c, i) {
      Object.keys(c.relationships || {}).forEach(function (rid) {
        var a = charId(c, i), b = rid;
        if (charById[b] === undefined) return;
        var key = [a, b].sort().join("::");
        if (relationKeys[key]) return;
        var other = chars[charById[b]] || {};
        relations.push({ id: "derived-" + a + "-" + b, from: a, to: b, type: inferredRelation(a, b), basis: (c.name || a) + window.Casefile.html(" and ") + (other.name || b) + window.Casefile.html(" It's a personal profile."), secret: false });
        relationKeys[key] = true;
      });
    });
    function relationNodes() {
      var nodes = {};
      Object.keys(graphNodes).forEach(function (id) { nodes[id] = graphNodes[id]; });
      chars.forEach(function (c, i) {
        var id = charId(c, i);
        if (nodes[id]) return;
        var angle = (Math.PI * 2 * i / Math.max(chars.length, 1)) - Math.PI / 2;
        nodes[id] = { x: 50 + Math.cos(angle) * 32, y: 48 + Math.sin(angle) * 32 };
      });
      return nodes;
    }
    function relationName(id) {
      var i = charById[id]; return i === undefined ? id : (chars[i].name || id);
    }
    function normalizedGraphNodes() {
      var out = {}, ids = chars.map(function (c, i) { return charId(c, i); });
      ids.forEach(function (id, i) {
        var angle = (Math.PI * 2 * i / Math.max(ids.length, 1)) - Math.PI / 2;
        var fallback = { x:50 + Math.cos(angle) * 32, y:50 + Math.sin(angle) * 32 };
        var p = graphNodes[id] || {};
        out[id] = Number.isFinite(Number(p.x)) && Number.isFinite(Number(p.y)) &&
          Number(p.x) >= 0 && Number(p.x) <= 100 && Number(p.y) >= 0 && Number(p.y) <= 100
          ? { x:Number(p.x), y:Number(p.y) } : fallback;
      });
      return out;
    }
    function shortRelationLabel(value) {
      var text = String(value || window.Casefile.html("Relations")).replace(/\s+/g, " ").trim();
      return text.length > 6 ? text.slice(0, 6) + "…" : text;
    }
    // 给相近连线的标签寻找不重叠的位置，详情面板仍保留完整关系名称。
    function relationLabelPosition(p1, p2, value, occupied) {
      var text = shortRelationLabel(value);
      var dx = p2.x - p1.x, dy = p2.y - p1.y;
      var length = Math.sqrt(dx * dx + dy * dy) || 1;
      var nx = -dy / length, ny = dx / length;
      var mx = (p1.x + p2.x) / 2, my = (p1.y + p2.y) / 2;
      // SVG 字号使用 viewBox 单位，中文字符实际占用接近 3 个单位，预留足够宽度才能正确避让。
      var width = Math.max(10, Math.min(32, text.length * 3.2)), height = 4.2;
      var offsets = [0, 3, -3, 6, -6, 9, -9];
      function overlaps(a, b) {
        return Math.abs(a.x - b.x) < (a.w + b.w) / 2 + 1.2 && Math.abs(a.y - b.y) < (a.h + b.h) / 2 + 1.2;
      }
      for (var i = 0; i < offsets.length; i++) {
        var x = Math.max(3 + width / 2, Math.min(97 - width / 2, mx + nx * offsets[i]));
        var y = Math.max(5, Math.min(95, my + ny * offsets[i] - 2));
        var box = { x: x, y: y, w: width, h: height };
        if (!occupied.some(function (item) { return overlaps(box, item); })) {
          occupied.push(box);
          return { x: x, y: y, text: text };
        }
      }
      var fallback = { x: mx, y: Math.max(5, Math.min(95, my - 2)), w: width, h: height };
      occupied.push(fallback);
      return { x: fallback.x, y: fallback.y, text: text };
    }
    function inferredRelation(a, b) {
      var roles = String((chars[charById[a]] || {}).role || "") + " " + String((chars[charById[b]] || {}).role || "");
      if (/双胞胎|兄弟/.test(roles)) return window.Casefile.html("Twins.");
      if (/女儿/.test(roles) && /一家之主|父亲|公使/.test(roles)) return window.Casefile.html("Father and daughter.");
      if (/女主人/.test(roles) && /一家之主|丈夫|公使/.test(roles)) return window.Casefile.html("Couple.");
      if (/幽灵/.test(roles) && /女儿/.test(roles)) return window.Casefile.html("Ghosts and listeners");
      if (/继父/.test(roles) && /继女/.test(roles)) return window.Casefile.html("Stepfather and stepdaughter");
      return window.Casefile.html("Relationships");
    }
    function objectItems() {
      var raw = Array.isArray(d.objects) ? d.objects : (d.objects && typeof d.objects === "object" ? Object.keys(d.objects).map(function (id) { var x=d.objects[id]||{}; x.id=x.id||id; return x; }) : []);
      if (raw.length) return raw;
      var names = d.propNames || {}, byLocation = {};
      Object.keys(d.propAssets || {}).forEach(function (location) { (d.propAssets[location] || []).forEach(function (id) { byLocation[id] = location; }); });
      var clues = d.clues || {};
      var truth = Array.isArray(d.truth) ? d.truth : [];
      function sourceFor(name) {
        var tokens = [], groups = String(name || "").match(/[\u4e00-\u9fa5]{2,}/g) || [];
        groups.forEach(function (g) { for (var i=0;i<g.length-1;i++) tokens.push(g.slice(i, i+2)); });
        var found = "", bestScore = 0;
        function walk(value) {
          if (value == null) return;
          if (typeof value === "string") {
            var score = tokens.filter(function (token) { return token.indexOf(window.Casefile.html("It's...")) < 0 && value.indexOf(token) >= 0; }).length;
            if (score > bestScore) { bestScore = score; found = value; }
            return;
          }
          if (Array.isArray(value)) { value.forEach(function (item) { walk(item); }); return; }
          if (typeof value === "object") Object.keys(value).forEach(function (key) { walk(value[key]); });
        }
        // 排除 propNames/assets 本身，避免把物件名称误当成原文证据。
        walk({ facts:d.facts, truth:d.truth, locations:d.locations, relations:d.relations, characters:d.characters }); return found;
      }
      function clueFor(id, name) {
        var mappedKey = d.objectClueMap && d.objectClueMap[id];
        if (mappedKey && clues[mappedKey]) return clues[mappedKey];
        var keys = Object.keys(clues);
        for (var i=0;i<keys.length;i++) {
          var clue = clues[keys[i]] || {}, title = String(clue.title || "");
          if (title.indexOf(name) >= 0 || name.indexOf(title) >= 0) return clue;
          if ((id === "P04" && title.indexOf(window.Casefile.html("Milk.")) >= 0) || (id === "P06" && title.indexOf(window.Casefile.html("Firecrackers.")) >= 0) || (id === "P07" && title.indexOf(window.Casefile.html("Matches")) >= 0)) return clue;
          if (String(name).indexOf(window.Casefile.html("Dog whip.")) >= 0 && title.indexOf(window.Casefile.html("Dog whip.")) >= 0) return clue;
        }
        var truthHit = truth.filter(function (item) { return (item.evidenceAny || []).some(function (key) { return String(key) === id || String(name).indexOf(String(key)) >= 0; }); })[0];
        if (truthHit) return { core:true, line:truthHit.line, note:truthHit.text, inspect:truthHit.text };
        return null;
      }
      var ids = Object.keys(names);
      if (!ids.length) ids = Object.keys(clues).filter(function (id) { return clues[id] && clues[id].core; });
      return ids.map(function (id) {
        var name = names[id] || (clues[id] && clues[id].title) || id, clue = clueFor(id, name) || clues[id] || {}, source = sourceFor(name), description = clue.inspect || clue.note || source || window.Casefile.html("There is no structured description of the investigation. Please return to the original language and look at the evidence.");
        return { id:id, name:name, kind:clue.core === false ? "Supporting objects" : window.Casefile.html("Key Objects"), core:clue.core !== false, location:byLocation[id] || window.Casefile.html("Investigation files"), description:description, significance:clue.note || "", evidence:[{text:description, anchor:clue.line || ""}], asset:"assets/props/" + id + ".jpg" };
      });
    }
    if(root.dataset.type==="relations"){
      // === 动态发现过滤 ===
      var saveData = null;
      try { saveData = JSON.parse(localStorage.getItem("zhiverse-save-" + SLUG + "-v1") || "null"); } catch(e) {}
      var playerFacts = (saveData && saveData.core && saveData.core.facts) || [];
      var playerClues = (saveData && saveData.core && saveData.core.clues) || [];
      var playerPhase = (saveData && saveData.core && saveData.core.phase) || "";
      var hasEnding = playerPhase === "ending";
      if (!saveData || !saveData.core) { playerFacts = []; playerClues = []; }
      var CHAR_DISCOVERY = {};
      (d.kg && d.kg.entities || []).forEach(function(e) {
        if (e.type !== "character") return;
        var matched = chars.find(function(c) { return c.name === e.name; });
        if (matched) CHAR_DISCOVERY[charId(matched, chars.indexOf(matched))] = e.discoverOn;
      });
      if (!Object.keys(CHAR_DISCOVERY).length) {
        chars.forEach(function(c, i) {
          var cid = charId(c, i);
          if (/海伦/.test(c.name)) CHAR_DISCOVERY[cid] = "intro";
          else if (/福尔摩斯/.test(c.name)) CHAR_DISCOVERY[cid] = "intro";
          else if (/华生/.test(c.name)) CHAR_DISCOVERY[cid] = "intro";
          else if (/罗伊洛特/.test(c.name)) CHAR_DISCOVERY[cid] = "topic_locked";
          else if (/朱莉娅/.test(c.name)) CHAR_DISCOVERY[cid] = "topic_whistle";
        });
      }
      function isTriggerDiscovered(trigger) {
        if (!trigger || trigger === "intro") return true;
        if (trigger === "ending") return hasEnding;
        if (trigger.indexOf("topic_") === 0) {
          var topicKey = trigger.replace("topic_", "");
          var topic = d.topics && d.topics[topicKey];
          if (topic && topic.fact) return playerFacts.indexOf(topic.fact) >= 0;
          return playerFacts.indexOf(topicKey) >= 0;
        }
        if (trigger.indexOf("clue_") === 0) return playerClues.indexOf(trigger.replace("clue_", "")) >= 0;
        return false;
      }
      function isCharDiscovered(cid) { return isTriggerDiscovered(CHAR_DISCOVERY[cid]); }
      var discoveredCharIds = {};
      chars.forEach(function(c, i) {
        var cid = charId(c, i);
        if (isCharDiscovered(cid)) discoveredCharIds[cid] = true;
      });
      var nodeMap = relationNodes();
      var visibleRelations = relations.filter(function (r) { return !r.secret && discoveredCharIds[r.from] && discoveredCharIds[r.to] && isTriggerDiscovered(r.discoverOn); });
      var hiddenRelations = relations.length - visibleRelations.length;
      var undiscoveredChars = chars.filter(function(c, i) { return !discoveredCharIds[charId(c, i)]; }).length;
      root.innerHTML=window.Casefile.html("<div class=\"relation-layout\"><section class=\"relation-board\"><span class=\"tag\">ARCHIVE ROOM / RELATION MAP</span><h2>Relationships</h2><p>Click on the person or link to see the basis for the relationship and change.</p><div class=\"relation-canvas\"><svg id=\"relation-map\" class=\"relation-svg\" viewBox=\"0 0 100 100\" role=\"img\" aria-label=\"Relationships\"></svg><div id=\"relation-avatars\" class=\"rel-avatar-layer\" aria-hidden=\"true\"></div></div></section><aside class=\"relation-sidebar\"><div class=\"info-card\"><h4>Relationship Chart Description</h4><div class=\"relation-key\"><i></i><span>Confirmed relationship</span></div><div class=\"relation-key\"><i class=\"dashed\"></i><span>Discovery after closure</span></div><p class=\"relation-count\">Current Presentation <b>")+visibleRelations.length+window.Casefile.html("</b> Relationships; archives shared <b>")+relations.length+window.Casefile.html("</b> Article.")+(undiscoveredChars?window.Casefile.html("<br>There's more. <b>")+undiscoveredChars+"</b> A character has not yet been met.":'')+window.Casefile.html("</p></div><div class=\"info-card\"><h4>Basis of relationship</h4><div id=\"relation-detail\" class=\"relation-detail\">Click on the figure or link to see.</div></div><div class=\"info-card\"><h4>Investigation entrance</h4><p class=\"relation-count\">The relationship chart is an information page and is not a substitute for proof validation in the game.</p><a class=\"btn\" href=\"play.html?case=")+encodeURIComponent(SLUG)+"\">Into the investigation.</a></div></aside></div>";
      var svg=root.querySelector("#relation-map"), avatarLayer=root.querySelector("#relation-avatars"), NS="http://www.w3.org/2000/svg";
      svg.setAttribute("xmlns:xlink", "http://www.w3.org/1999/xlink");
      // 关系图采用固定的环形节点与独立标签带，避免长姓名和关系文案互相覆盖。
      var ordered = chars.map(function(c,i){return charId(c,i);});
      ordered.forEach(function(id,i){var angle=(Math.PI*2*i/Math.max(ordered.length,1))-Math.PI/2; nodeMap[id]={x:50+Math.cos(angle)*34,y:48+Math.sin(angle)*31};});
      var nodeRadius = ordered.length >= 10 ? 3.7 : ordered.length >= 7 ? 4.1 : 4.6;
      var relationLabelSlots = [];
      function el(tag, attrs){var x=document.createElementNS(NS,tag);Object.keys(attrs||{}).forEach(function(k){x.setAttribute(k,attrs[k]);});return x;}
      // 头像使用 SVG 上层的普通图片图层，避免外部图片 clipPath 在浏览器中被裁空。
      function detail(title, text, change){var box=root.querySelector("#relation-detail");box.innerHTML="<strong>"+esc(title)+window.Casefile.html("</strong><p>Based on:")+esc(text||window.Casefile.html("No anchor for original"))+"</p>"+(change?window.Casefile.html("<p>Change:")+esc(change)+"</p>":"");}
      visibleRelations.forEach(function(r){var p1=nodeMap[r.from],p2=nodeMap[r.to];if(!p1||!p2)return;var line=el("line",{x1:p1.x,y1:p1.y,x2:p2.x,y2:p2.y,class:"edge-line"});var labelPos=relationLabelPosition(p1,p2,r.type,relationLabelSlots);var label=el("text",{x:labelPos.x,y:labelPos.y,class:"edge-label"});label.textContent=labelPos.text;var hit=el("line",{x1:p1.x,y1:p1.y,x2:p2.x,y2:p2.y,stroke:"transparent","stroke-width":12,class:"edge-hit"});hit.addEventListener("click",function(){detail((relationName(r.from))+" · "+(r.type||window.Casefile.html("Relations"))+" · "+(relationName(r.to)),r.basis,r.changeNote);});svg.appendChild(line);svg.appendChild(hit);svg.appendChild(label);});
      Object.keys(nodeMap).forEach(function(id){var idx=charById[id];if(idx===undefined||!discoveredCharIds[id])return;var p=nodeMap[id],g=el("g",{class:"node"}),base=el("circle",{cx:p.x,cy:p.y-2,r:nodeRadius,fill:"#191411"}),ring=el("circle",{cx:p.x,cy:p.y-2,r:nodeRadius,fill:"none"}),text=el("text",{x:p.x,y:p.y+7}),fallback=el("text",{x:p.x,y:p.y+1,class:"node-fallback"}),src=new URL(assetPath("characters",id,idx),location.href).href,avatar=document.createElement("img");avatar.className="rel-avatar";avatar.src=src;avatar.alt=chars[idx].name||id;avatar.style.left=p.x+"%";avatar.style.top=(p.y-2)+"%";avatar.style.width=(nodeRadius*2)+"%";avatar.addEventListener("error",function(){avatar.style.display="none";fallback.textContent=(chars[idx].name||id).slice(0,1);});avatar.addEventListener("click",function(){detail(chars[idx].name||id,(chars[idx].persona&&chars[idx].persona.identity)||chars[idx].role||window.Casefile.html("People's file nodes"));});if(avatarLayer)avatarLayer.appendChild(avatar);text.textContent=chars[idx].name||id;g.appendChild(base);g.appendChild(ring);g.appendChild(fallback);g.appendChild(text);g.addEventListener("click",function(){detail(chars[idx].name||id,(chars[idx].persona&&chars[idx].persona.identity)||chars[idx].role||window.Casefile.html("People's file nodes"));});svg.appendChild(g);});
      if(hiddenRelations) root.querySelector(".relation-count").innerHTML += window.Casefile.html("<br>There's more. <b>")+hiddenRelations+window.Casefile.html("</b> The relationship has not yet been revealed.");
      return;
    }
    if(root.dataset.type==="objects"){
      var objects = objectItems(), coreCount = objects.filter(function(o){return o.core !== false && o.kind !== window.Casefile.html("Supporting objects");}).length;
      root.innerHTML=window.Casefile.html("<section class=\"object-page\"><span class=\"tag\">ARCHIVE ROOM / OBJECT BIBLE</span><div class=\"object-toolbar\"><h2>Key Objects</h2><small>")+coreCount+window.Casefile.html(" Key items . ")+objects.length+window.Casefile.html(" File Object</small></div><p>The object is not decorative, but an evidence node that can be investigated, retraced and alter the credibility of the reasoning.</p><div class=\"object-grid\">")+objects.map(function(o){var evidence=Array.isArray(o.evidence)?o.evidence[0]||{}:{};return '<article class="object-card '+(o.core===false||o.kind===window.Casefile.html("Supporting objects")?"is-supporting":"")+'"><img src="'+esc(o.asset||o.image||("assets/props/"+o.id+".jpg"))+'" alt="'+esc(o.name||o.id)+'" loading="lazy" onerror="this.classList.add(\'missing\')"><div class="object-card-body"><span class="object-id">' + window.Casefile.t("Object") + ' · '+'<span data-case-content>'+esc(o.id||"—")+'</span> · '+esc(o.kind||window.Casefile.html("Key Objects"))+'</span><h3>'+esc(o.name||o.id||window.Casefile.html("Unnamed Object"))+'</h3><p>'+esc(o.description||o.significance||window.Casefile.html("No description for now."))+window.Casefile.html("</p><div class=\"object-meta\">The scene:")+esc((d.locations[o.location] && d.locations[o.location].name) || o.location || window.Casefile.html("Investigation files"))+'</div>'+(evidence.text?'<div class="object-evidence">'+esc(evidence.text)+(evidence.anchor?'<br><small>'+esc(evidence.anchor)+'</small>':'')+'</div>':'')+'</div></article>';}).join("")+'</div></section>';
      return;
    }
    if(root.dataset.type==="themes"){var themeItems=Array.isArray(d.themes)&&d.themes.length?d.themes:(Array.isArray(d.coreIdeas)&&d.coreIdeas.length?d.coreIdeas:(d.truth||[]));var themeIntro=(d.phaseMeta&&((d.phaseMeta.deduce&&d.phaseMeta.deduce.intro)||(d.phaseMeta.bench&&d.phaseMeta.bench.intro)))||((d.meta&&d.meta.blurb)||"");root.innerHTML=window.Casefile.html("<div class=\"reading-layout\"><article class=\"paper reading-main\"><span class=\"tag\">Core proposition / CORE IDEAS</span><h2>")+esc((d.meta&&d.meta.title)||SLUG)+'</h2><p>'+esc(themeIntro)+window.Casefile.html("</p><div class=\"reading-rule\">Read: Read the narrative before returning to the evidence. Do not let “sounds reasonable” replace “can be proved”.</div><small class=\"source-note\">Original:")+'<span data-case-content>'+esc((d.meta&&d.meta.source)||window.Casefile.html("Unmarked"))+'</span>'+window.Casefile.html("</small></article><aside class=\"truth-list\"><h3>The key points of the retraceable story.</h3>")+themeItems.map(function(t,i){var label=t.title||t.name||((t.fact&&d.factLabels&&d.factLabels[t.fact])||(window.Casefile.html("Points . ")+String(i+1).padStart(2,"0")));var text=t.text||t.summary||t.description||t.body||"";return '<div class="truth-item"><span>0'+(i+1)+'</span><h4>'+esc(label)+'</h4><p>'+esc(text)+'</p><small>'+esc(t.line||t.anchor||"")+'</small></div>'}).join("")+'</aside></div>';return}
    if(root.dataset.type==="scenes"){var keys=Object.keys(d.locations||{}), active=0;function scene(){var k=keys[active],s=d.locations[k]||{};root.innerHTML='<div class="scene-layout"><aside class="scene-list">'+keys.map(function(x,i){return '<button class="'+(i===active?"selected":"")+'" data-scene="'+i+'"><span>SCENE 0'+(i+1)+'</span><b>'+esc(d.locations[x].name)+'</b><small>'+(d.locations[x].hotspots||[]).length+window.Casefile.html(" An investigation point.</small></button>")}).join("")+'</aside><article class="scene-file"><img class="scene-hero" src="'+assetPath("scenes",k)+'" alt="'+esc(s.name)+'" onerror="this.classList.add(\'missing\')"><div class="scene-body"><span class="tag">'+window.Casefile.t('Location')+' / '+esc(s.name || k)+'</span><h2>'+esc(s.name)+window.Casefile.html("</h2><p>This is not the background, but the physical evidence of the case.</p><div class=\"hotspots\">")+(s.hotspots||[]).map(function(h){return '<span>'+esc(h)+'</span>'}).join("")+'</div><div class="prop-strip">'+((d.propAssets||{})[k]||[]).map(function(pid){var nm=(d.propNames||{})[pid]||pid;return '<figure class="prop"><img src="assets/props/'+pid+'.jpg" alt="'+esc(nm)+' 关键道具图" loading="lazy" onerror="this.parentNode.remove()"><figcaption>'+esc(nm)+'</figcaption></figure>'}).join("")+'</div><a class="btn" href="play.html?case='+encodeURIComponent(SLUG)+"\">Enter the scenes.</a></div></article></div>";root.querySelectorAll("[data-scene]").forEach(function(b){b.onclick=function(){active=Number(b.dataset.scene);scene()}})}scene();return}
    function render() {
      var c = chars[selected] || {};
      var b = c.bible || {}, v = c.voice || {}, persona = c.persona || {}; var genderAge = (b.gender || persona.gender || '?') + ' · ' + (b.ageRange || persona.ageRange || '?');
      var evQuotes = (persona.evidence || []).map(function (q) { return '<div class="ev-quote">' + esc(q) + '</div>'; }).join('');
      var relList = (c.relationships ? Object.keys(c.relationships) : []).map(function (rid) {
        var other = chars[charById[rid]] || {}; var r = c.relationships[rid];
        return '<div class="kv"><small>' + esc(other.name || rid) + window.Casefile.html("</small><span>Trust. ") + (r.trust != null ? r.trust : '—') + window.Casefile.html(" / Stand by. ") + (r.suspicion != null ? r.suspicion : '—') + '</span></div>';
      }).join('');
      root.innerHTML = (
        window.Casefile.html("<aside class=\"char-list\"><div class=\"list-title\">Subjects of investigation <small>") + chars.length + window.Casefile.html(" People</small></div>") +
          chars.map(function (x, i) {
            return '<button class="char-btn' + (i === selected ? ' selected' : '') + '" data-i="' + i + '">' +
               '<img src="' + assetPath("characters", charId(x, i), i) + '" alt="" onerror="this.style.visibility=\'hidden\'">' +
              '<span><b>' + esc(x.name) + '</b><small>' + esc(((x.bible && x.bible.identity) || x.role || '').slice(0, 22)) + '</small></span></button>';
          }).join('') + '</aside>' +
        '<article class="char-center">' +
          '<div class="model-stage"><img class="sheet" src="' + assetPath("characters", charId(c, selected), selected, "sheet") + '" alt="' + esc(c.name) + window.Casefile.html(" Three-view panel \"onload\" = \"this.parentNode.classlist.add\" ('has-image') \"Data-f\" \"assets/portraits/\"") + sheetFallbackId(charId(c, selected)) + '.jpg">' +
            '<div class="model-placeholder"><span>CHARACTER MODEL / SHEET</span><strong>' + esc(c.name || window.Casefile.html("Unnamed character")) + window.Casefile.html("</strong><small>Sets the chart to be generated . Retains the personal modeling contract</small></div></div>") +
          window.Casefile.html("<div class=\"sec-title\">Identity and appearance</div><p style=\"margin:0;font-size:14px\">") + esc(((b.identity) ? b.identity + '。' : '') + (c.portrait || '')) + '</p>' +
          window.Casefile.html("<div class=\"sec-title\">Character and expression</div><p style=\"margin:0;font-size:14px\">") + esc((b.personality ? (b.personality.traits || []).join('、') : '') + '。' + (b.speech ? b.speech.style : '') + '。') + '</p>' +
          window.Casefile.html("<div class=\"sec-title\">Motive and arc light</div><p style=\"margin:0;font-size:14px\">") + esc(b.motivation ? ((b.motivation.surfaceGoal || '') + window.Casefile.html(";deep:") + (b.motivation.deepGoal || '') + window.Casefile.html("Fear:") + (b.motivation.fear || '')) : '') + '</p>' +
          '<p style="margin:6px 0 0;font-size:14px">' + esc(b.arc || '') + '</p>' +
          window.Casefile.html("<div class=\"sec-title\">Original sources</div>") + (evQuotes || window.Casefile.html("<p class=\"muted\" style=\"font-size:13px\">(Personal relations and testimony section)</p>")) +
          window.Casefile.html("<p class=\"tag-infer\">The contents of the \"inferment/adaptation set\" are reasonably designed and are not original; the rest refer back to the original line number.</p>") +
          (CREATOR ? window.Casefile.html("<div class=\"sec-title\">Creative material (creative view only)</div>") +
            window.Casefile.html("<div class=\"ev-quote\"><b>Appearance hint</b><br>") + esc(c.appearancePrompt || '') + '</div>' +
            window.Casefile.html("<div class=\"ev-quote\"><b>Set graph hints</b><br>") + esc(c.sheetPrompt || '') + '</div>' +
            window.Casefile.html("<div class=\"ev-quote\"><b>Sound hints</b><br>") + esc((v.timbre || '') + ' ' + (v.prompt || '')) + '</div>' +
            "<p><a class=\"back\" href=\"javascript:void(0)\" id=\"export-json\">Exporting a character, JSON</a></p>" : '') +
        '</article>' +
        '<aside class="char-right">' +
          window.Casefile.html("<div class=\"info-card\"><h4>Basic information</h4>") +
            window.Casefile.html("<div class=\"kv\"><small>Name</small><span>") + esc(c.name) + '</span></div>' +
            window.Casefile.html("<div class=\"kv\"><small>Sex/age</small><span>") + esc(genderAge) + '</span></div>' +
            window.Casefile.html("<div class=\"kv\"><small>Identity</small><span>") + esc(b.identity || c.role || '') + '</span></div>' +
            "<div class=\"kv\"><small>Story function</small><span>" + esc(c.role || '') + '</span></div></div>' +
          window.Casefile.html("<div class=\"info-card\"><h4>Sound Settings</h4>") +
            '<p style="margin:0;font-size:13px">' + esc(((v.timbre || '') + (v.pitch ? ' · ' + v.pitch : '') + (v.pace ? ' · ' + v.pace : ''))) + '</p>' +
            '<p class="muted" style="font-size:12px;margin:6px 0 0">' + esc(v.emotion || '') + '</p></div>' +
          window.Casefile.html("<div class=\"info-card\"><h4>Current relationship (initial value)</h4>") + (relList || '<p class="muted">—</p>') +
            window.Casefile.html("<p class=\"tag-infer\">Trust/security in the game will float with your choice.</p></div>") +
          window.Casefile.html("<div class=\"info-card\"><h4>Relationship map (objective layer)</h4>") +
            '<div class="mini-rel-canvas"><svg id="rel-graph" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid meet"></svg><div id="rel-avatars" class="rel-avatar-layer" aria-hidden="true"></div></div>' +
            window.Casefile.html("<div class=\"rel-detail\" id=\"rel-detail\"><span class=\"muted\">Click to view the relationship basis.</span></div>") +
            '<p class="secret-note" id="secret-note"></p></div>' +
        '</aside>');

      // 角色列表切换：每次选择重新渲染当前人物档案与关系信息。
      root.querySelectorAll("[data-i]").forEach(function (button) {
        button.onclick = function () {
          selected = Number(button.getAttribute("data-i"));
          render();
        };
      });

      /* 关系图：程序绘制（头像节点 + 连线 + 标签）；secret 关系结案前不渲染 */
      var svg = root.querySelector('#rel-graph');
      var avatarLayer = root.querySelector('#rel-avatars');
      var NS = 'http://www.w3.org/2000/svg';
      svg.setAttribute('viewBox', '0 0 100 100');
      svg.setAttribute('preserveAspectRatio', 'xMidYMid meet');
      var miniNodes = normalizedGraphNodes();
      var visible = relations.filter(function (r) { return !r.secret; });
      var secretCount = relations.length - visible.length;
      var miniLabelSlots = [];
      visible.forEach(function (r) {
        var p1 = miniNodes[r.from], p2 = miniNodes[r.to];
        if (!p1 || !p2) return;
        var line = document.createElementNS(NS, 'line');
        line.setAttribute('x1', p1.x); line.setAttribute('y1', p1.y);
        line.setAttribute('x2', p2.x); line.setAttribute('y2', p2.y);
        line.setAttribute('class', 'edge-line');
        var hit = document.createElementNS(NS, 'line');
        hit.setAttribute('x1', p1.x); hit.setAttribute('y1', p1.y);
        hit.setAttribute('x2', p2.x); hit.setAttribute('y2', p2.y);
        hit.setAttribute('class', 'edge-hit');
        var label = document.createElementNS(NS, 'text');
        var labelPos = relationLabelPosition(p1, p2, r.type, miniLabelSlots);
        label.setAttribute('x', labelPos.x); label.setAttribute('y', labelPos.y);
        label.setAttribute('text-anchor', 'middle');
        label.setAttribute('class', 'edge-label');
        label.textContent = labelPos.text;
        hit.addEventListener('click', function () {
          root.querySelector('#rel-detail').innerHTML =
            '<strong>' + esc(r.type) + '</strong>' +
            (r.direction && r.direction !== 'undirected' ? ' <span class="num">（' + esc(r.direction) + '）</span>' : '') +
            window.Casefile.html("<div class=\"muted\" style=\"font-size:12.5px;margin-top:6px\">Based on:") + esc(r.basis || '') + '</div>' +
            '<div class="muted" style="font-size:12.5px">' + esc(r.changeNote || '') + '</div>';
        });
        svg.appendChild(line); svg.appendChild(hit); svg.appendChild(label);
      });
      Object.keys(miniNodes).forEach(function (cid) {
        var idx = charById[cid]; if (idx === undefined) return;
        var p = miniNodes[cid];
        var g = document.createElementNS(NS, 'g');
        g.setAttribute('class', 'node' + (cid === charId(chars[selected], selected) ? ' selected' : ''));
        var clip = document.createElementNS(NS, 'clipPath');
        clip.setAttribute('id', 'clip-' + cid);
        clip.setAttribute('clipPathUnits', 'userSpaceOnUse');
        var cc = document.createElementNS(NS, 'circle');
        cc.setAttribute('cx', p.x); cc.setAttribute('cy', p.y - 1.5); cc.setAttribute('r', 5);
        clip.appendChild(cc); svg.appendChild(clip);
        var img = document.createElementNS(NS, 'image');
        img.setAttribute('href', assetPath("characters", cid, idx));
        img.setAttribute('x', p.x - 4.5); img.setAttribute('y', p.y - 6.5);
        img.setAttribute('width', 9); img.setAttribute('height', 11);
        img.setAttribute('clip-path', 'url(#clip-' + cid + ')');
        img.setAttribute('preserveAspectRatio', 'xMidYMin slice');
        img.setAttribute('style', 'filter:brightness(1.5) sepia(.25)');
        var ring = document.createElementNS(NS, 'circle');
        ring.setAttribute('cx', p.x); ring.setAttribute('cy', p.y - 1.5); ring.setAttribute('r', 4);
        ring.setAttribute('fill', 'none');
        var name = document.createElementNS(NS, 'text');
        name.setAttribute('x', p.x); name.setAttribute('y', p.y + 9);
        name.textContent = (chars[idx] || {}).name || cid;
        var avatar = document.createElement('img');
        avatar.className = 'rel-avatar';
        avatar.src = new URL(assetPath("characters", cid, idx), location.href).href;
        avatar.alt = (chars[idx] || {}).name || cid;
        avatar.style.left = p.x + '%';
        avatar.style.top = (p.y - 1.5) + '%';
        avatar.style.width = '10%';
        avatar.addEventListener('error', function () { avatar.style.display = 'none'; });
        avatar.addEventListener('click', function () { selected = idx; render(); });
        if (avatarLayer) avatarLayer.appendChild(avatar);
        var hit2 = document.createElementNS(NS, 'circle');
        hit2.setAttribute('cx', p.x); hit2.setAttribute('cy', p.y - 1.5); hit2.setAttribute('r', 9);
        hit2.setAttribute('fill', 'transparent');
        hit2.addEventListener('click', function () { selected = idx; render(); });
        g.appendChild(img); g.appendChild(ring); g.appendChild(name); g.appendChild(hit2);
        svg.appendChild(g);
      });
      root.querySelector('#secret-note').textContent = secretCount > 0
        ? window.Casefile.html("There's more. ") + secretCount + " " + window.Casefile.t("The relationship was not revealed - it was opened upon completion of the case.")
        : '';
      var exportBtn = root.querySelector('#export-json');
      if (exportBtn) exportBtn.onclick = function () {
        var blob = new Blob([JSON.stringify(c, null, 2)], { type: 'application/json' });
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = SLUG + '-character-' + c.id + '.json';
        a.click();
      };
    }

    render();
    if (requestedCharacter && selected >= 0) {
      window.requestAnimationFrame(function () {
        var profile = root.querySelector(".char-center");
        if (profile) profile.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }
  }).catch(function(){root.innerHTML=window.Casefile.html("<p>The case file has failed to be accessed through local services.</p>")});
})();
