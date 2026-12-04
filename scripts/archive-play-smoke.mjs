import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { createEngine } = require("../archive/build/app/game-core.js");
const origin = process.argv[2] || "http://127.0.0.1:3000";
async function get(path) {
  const response = await fetch(new URL(path, origin));
  assert.equal(response.status, 200, path);
  return response;
}

const homepage = await (await get("/")).text();
assert.match(homepage, /<html lang="en/);
assert.match(homepage, /id="case-grid"/);
assert.match(homepage, /id="upload-entry"/);
const { cases } = await (await get("/api/cases")).json();
const featured = cases.filter((entry) => entry.tier === "featured");
assert.deepEqual(featured.map((entry) => entry.slug), ["speckled-band", "lamplighter", "canterville"]);
assert.ok((await (await get("/api/sources/search?lang=en")).json()).hits.some((item) => item.id === "canterville"));

for (const item of featured) {
  const page = await (await get(`/${item.play}`)).text();
  assert.match(page, /id="intro"/);
  assert.match(page, /src="loader.js"/);
  assert.match((await get(`/${item.cover}`)).headers.get("content-type"), /^image\//);
  const data = await (await get(`/cases/${item.slug}.json`)).json();
  assert.doesNotMatch(JSON.stringify(data), /\p{Script=Han}/u);
  assert.ok(data.storyPages.length > 20);
  const engine = createEngine(data);
  const state = engine.createInitialState();
  for (const topic of Object.keys(data.topics)) engine.askTopic(state, topic);
  assert.ok(engine.bakerDone(state));
  engine.enterExplore(state);
  for (const [location, scene] of Object.entries(data.locations)) {
    assert.ok(engine.moveTo(state, location).ok);
    for (const hotspot of scene.hotspots) assert.ok(engine.examine(state, hotspot).ok);
  }
  for (const [index, slot] of data.chainSlots.entries()) {
    const held = slot.accept.find((id) => engine.has(state, id));
    assert.ok(held, `${item.slug}: ${slot.key}`);
    assert.ok(engine.setSlot(state, index, held).ok);
  }
  assert.ok(engine.submitChain(state).ok);
  if (data.accusation) {
    const wrong = data.accusation.options.find((option) => option.id !== data.accusation.correct);
    const accused = structuredClone(state);
    assert.equal(engine.accuse(accused, wrong.id).right, false);
    const saved = engine.serialize(accused);
    assert.equal(engine.hydrate(saved).accused, wrong.id);
    // 旧存档没有独立的指认字段，也应保留错误指认的评分上限。
    delete saved.accused;
    const restored = engine.hydrate(saved);
    assert.equal(restored.accused, wrong.id);
    assert.equal(engine.accusationPending(restored), false);
    restored.endingId = Object.keys(data.endings).find((id) => data.endings[id].type === "TRUE");
    assert.equal(engine.buildReport(restored).restorePercent, data.accusation.wrongCap || 70);
    assert.ok(engine.accuse(state, data.accusation.correct).right);
  }
  const expectedEndings = Object.keys(data.endings).sort();
  const endings = new Set();
  engine.enterVigil(state);
  function visit(current, depth = 0) {
    assert.ok(depth < 10, "The final scene should terminate");
    if (current.endingId) { endings.add(current.endingId); return; }
    const choices = engine.vigilChoices(current);
    for (const action of choices.choices || choices.next || []) {
      const next = structuredClone(current);
      engine.vigilAct(next, action);
      visit(next, depth + 1);
    }
  }
  visit(state);
  assert.deepEqual([...endings].sort(), expectedEndings, item.slug);
  console.log(`${item.title}: original player, ${data.storyPages.length} story pages, ${endings.size} endings.`);
}
