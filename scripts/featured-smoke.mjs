import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const base = process.argv[2] ?? "http://127.0.0.1:3000";
const cases = [
  { slug: "speckled-band", ending: "The Speckled Band", gate: "strike" },
  { slug: "lamplighter", ending: "One Table Beneath the Light", gate: "letter" },
  { slug: "canterville", ending: "Blossom · peace", gate: "tears" },
];

async function request(path, body) {
  const response = await fetch(new URL(path, base), body === undefined ? undefined : {
    method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body),
  });
  assert.equal(response.status, 200, path);
  return response;
}

const home = await (await request("/")).text();
const archive = home.includes('id="case-grid"');
const publicCases = archive ? (await (await request("/api/cases")).json()).cases : [];
const { hits } = await (await request("/api/sources/search?lang=en")).json();
for (const sample of cases) {
  const { slug } = sample;
  const pack = JSON.parse(await readFile(new URL(`../src/lib/featured/cases/${slug}.json`, import.meta.url), "utf8"));
  assert.ok(hits.some((hit) => hit.source === "library" && hit.id === slug), `${slug} is discoverable`);
  assert.ok(archive ? publicCases.some(c => c.slug === slug && c.play) : home.includes(`/cases/${slug}`), `${slug} is linked on home`);
  const page = await (await request(`/cases/${slug}`)).text();
  assert.ok(archive ? page.includes('id="intro"') && page.includes('src="loader.js"') : page.includes(pack.meta.title));
  const assets = new Set(JSON.stringify(pack).match(/\/art\/featured\/[\w./-]+\.webp/g) ?? []);
  await Promise.all([...assets].map(async (path) => {
    assert.match((await request(path)).headers.get("content-type") ?? "", /^image\//);
  }));

  const history = [];
  const api = `/api/featured/${slug}`;
  const replay = async (actions = history, action) => (await request(api, { history: actions, action })).json();
  let view = await replay();
  assert.equal(view.step, "cover");
  assert.equal(view.ending, null);
  assert.equal(JSON.stringify(view).includes(pack.truth[0].text), false, "Truth is absent before play");
  async function act(type, id, index) {
    const action = { type, id, index };
    view = await replay(history, action);
    assert.equal(view.accepted, true, `${slug}: ${type} ${id ?? ""} ${index ?? ""}: ${view.message}`);
    assert.doesNotMatch(JSON.stringify(view), /\p{Script=Han}/u);
    history.push(action);
    return view;
  }

  // 从序幕逐页推进，并验证文本、互动选项和存档重放均能正确装载。
  await act("start");
  for (const story of pack.storyPages) {
    assert.equal(view.step, "story");
    if (story.type === "text") {
      assert.ok(view.story.lines.length > 0);
      assert.ok(view.story.lines.every(({ text }) => !text.startsWith("@")));
      await act("next");
    } else if (story.type === "dedscene") {
      for (const { answerId } of pack.deductions) await act("deduction", answerId);
    } else {
      const accepted = (story.options ?? story.hotspots).findIndex((option) => option.ok);
      assert.ok(accepted >= 0);
      await act(story.type === "choice" ? "story-choice" : "story-spot", undefined, accepted);
    }
  }
  assert.equal(view.step, "interview");
  for (const { id } of view.interview.topics) {
    await act("ask", id);
    assert.ok(view.message);
  }
  await act("explore");
  const exploreStart = [...history];
  const visited = new Set();
  async function visit() {
    const { scene } = view;
    visited.add(scene.id);
    for (const spot of scene.spots) {
      await act("inspect", spot.id);
      if (view.scene.decision) await act("decide", view.scene.decision.options[0].id);
    }
    for (const exit of scene.exits) {
      if (visited.has(exit.id)) continue;
      await act("move", exit.id);
      await visit();
      await act("move", scene.id);
    }
  }
  if (view.scene.decision) await act("decide", view.scene.decision.options[0].id);
  await visit();
  assert.equal(visited.size, 3);
  assert.equal(view.evidence.filter(item => item.note && pack.clues[item.id]).length, Object.keys(pack.clues).length);
  assert.deepEqual(await replay(), view, "Refresh preserves playthrough");
  await act("reason");
  for (const [index, slot] of pack.chainSlots.entries()) {
    const id = slot.accept.find((candidate) => view.evidence.some((item) => item.id === candidate));
    assert.ok(id, `${slug} collected evidence for ${slot.key}`);
    await act(view.reasoning.slots[index].interrogation ? "review-clue" : "slot", id, index);
  }
  await act("check");
  assert.ok(view.reasoning.slots.every((slot) => slot.verdict.ok));
  if (pack.accusation) await act("accuse", pack.accusation.correct);
  await act("vigil");
  const beforeEnding = [...history];
  while (view.vigil && !view.vigil.options.some((choice) => choice.id === sample.gate)) {
    const option = view.vigil.options.find((choice) => ["continue", "stay"].includes(choice.id));
    assert.ok(option, `${slug} leads to the gated choice`);
    await act("act", option.id);
  }
  assert.equal(view.vigil.options.find((choice) => choice.id === sample.gate)?.locked, false);
  await act("act", sample.gate);
  assert.equal(view.ending.title, sample.ending);
  assert.equal(view.ending.report.restorePercent, 100);
  assert.ok(view.ending.archetype?.name);
  assert.deepEqual(await replay(), view);

  // 从最终场景入口重走所有分支，保证原版每个结局仍然可达。
  const endings = new Set();
  async function checkFinales(actions, current) {
    if (current.ending) {
      endings.add(current.ending.title);
      return;
    }
    assert.ok(current.vigil && actions.length < beforeEnding.length + 8, "Vigil remains finite");
    for (const choice of current.vigil.options.filter((choice) => !choice.locked)) {
      const action = { type: "act", id: choice.id };
      await checkFinales([...actions, action], await replay(actions, action));
    }
  }
  await checkFinales(beforeEnding, await replay(beforeEnding));
  assert.deepEqual(endings, new Set(Object.values(pack.endings).map((ending) => ending.title)));

  // 仅收集首个非关键线索，确认不足以解锁最佳结局的动作。
  const sparse = [...exploreStart, { type: "inspect", id: pack.locations[pack.initialLocation].hotspots[0] },
    { type: "reason" }, { type: "check" }];
  if (pack.accusation) sparse.push({ type: "accuse", id: pack.accusation.correct });
  sparse.push({ type: "vigil" });
  let locked = await replay(sparse);
  while (locked.vigil && !locked.vigil.options.some((choice) => choice.id === sample.gate)) {
    const choice = locked.vigil.options.find((item) => ["continue", "stay"].includes(item.id));
    assert.ok(choice);
    locked = await replay(sparse, { type: "act", id: choice.id });
    sparse.push({ type: "act", id: choice.id });
  }
  assert.equal(locked.vigil?.options.find((choice) => choice.id === sample.gate)?.locked, true);
  assert.equal((await replay(sparse, { type: "act", id: sample.gate })).ending, null);
  console.log(`${slug}: ${pack.storyPages.length} story pages, ${visited.size} scenes, ${endings.size} endings and evidence gate passed.`);
}
