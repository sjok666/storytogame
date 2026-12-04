import assert from "node:assert/strict";

const base = (process.argv[2] ?? "http://localhost:3000").replace(/\/$/, "");
let checks = 0;
function check(condition, message) { assert.ok(condition, message); checks++; }
async function request(path, body, expected = 200) {
  const response = await fetch(`${base}${path}`, { ...(body === undefined ? {} : { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) }), signal: AbortSignal.timeout(30_000) });
  const data = await response.json();
  assert.equal(response.status, expected, `${path}: ${JSON.stringify(data)}`);
  checks++;
  return data;
}
function noPrivateFields(value) {
  if (!value || typeof value !== "object") return;
  for (const [key, child] of Object.entries(value)) {
    assert.ok(!["truthFacts", "secrets", "knows", "mustNotRevealBefore"].includes(key), `Private field leaked: ${key}`);
    noPrivateFields(child);
  }
}
async function error(path, body, status, code) {
  const data = await request(path, body, status);
  assert.equal(data.code, code);
  check(typeof data.error === "string" && !/[\u3400-\u9fff]/.test(data.error), "Errors must be English");
}

const health = await request("/api/health");
// 归档入口提供生成与持久化健康状态，独立 Next 服务保留原模型状态契约。
check(health.ok && (health.generation && health.database || health.app === "Casefile" && ["live", "mock"].includes(health.llm)), "Health contract");
if (health.sources) check(health.sources.library.available, "Offline library is available");
const { hits } = await request("/api/sources/search?q=&lang=en");
check(hits.length >= 4 && hits.every(h => h.source === "library" && h.language === "en"), "Empty query returns English library");
const { work } = await request(`/api/sources/work?source=library&id=${encodeURIComponent(hits[0].id)}`);
check(work.sections.length > 0 && work.sections[0].charCount > 0, "Work exposes sections");
const { document } = await request("/api/story/import", { source: "library", id: work.hit.id, sectionId: work.sections[0].id });
check(document.source.kind === "library" && document.language === "en" && document.paragraphs.length > 1, "Import creates attributed paragraphs");
const zhLibrary = await request("/api/sources/search?lang=zh");
check(zhLibrary.hits.some(h => h.language === "zh"), "Chinese library is available");
for (const id of ["demo-night-bus", "demo-lastnight"]) {
  const data = await request(`/api/story/${id}`);
  noPrivateFields(data);
  check(data.spec.meta.language === (id === "demo-night-bus" ? "en" : "zh"), "Demo language");
}
const loaded = await request("/api/story/demo-night-bus");
let state = loaded.state;
const path = "/api/story/demo-night-bus";
let result = await request(`${path}/hotspot`, { state, hotspotId: "hs-phone" });
state = result.state;
check(result.unlockedClue.id === "clue-msg", "Hotspot unlocks evidence");
const pid = result.unlockedClue.paragraphIds[0];
const paragraph = await request(`${path}/paragraph/${pid}`);
check(paragraph.paragraph.text.includes("Riverside"), "Clue source resolves to real text");
result = await request(`${path}/move`, { state, targetSceneId: "scene-store" }); state = result.state;
await error(`${path}/hotspot`, { state, hotspotId: "hs-log" }, 409, "hotspot_locked");
result = await request(`${path}/move`, { state, targetSceneId: "scene-depot" }); state = result.state;
result = await request(`${path}/hotspot`, { state, hotspotId: "hs-ticket" }); state = result.state;
check(state.flags.includes("flag_ticket_found"), "Ticket unlocks gate");
result = await request(`${path}/npc`, { state, charId: "npc-driver", question: "Did you skip Riverside to make up time?" }); state = result.state;
check(typeof result.reply === "string" && result.reply.length > 0 && !/[\u3400-\u9fff]/.test(result.reply), "English witness response");
result = await request(`${path}/move`, { state, targetSceneId: "scene-store" }); state = result.state;
result = await request(`${path}/hotspot`, { state, hotspotId: "hs-log" }); state = result.state;
check(state.flags.includes("flag_route_known"), "Route is reconstructed");
const hypothesis = "The last bus departed late. The driver skipped Riverside to make up time. She rang the bell but was carried past her destination. She got off at the next stop and walked back along the railway. Her sister cancelled a lift, leaving her alone. She slipped on the wet riverside path and fell into the water. It was an accident, not a murder.";
result = await request(`${path}/deduce`, { state, hypothesis, puzzleId: "pz-why-track" }); state = result.state;
check(result.newHits > 0 && result.gainedWeight > 0, "Deduction recognises the explanation");
const repeated = await request(`${path}/deduce`, { state, hypothesis });
check(repeated.gainedWeight === 0, "Repeated deductions do not count twice");
result = await request(`${path}/report`, { state });
check(result.state.ended && result.report.comment && result.report.endingType === "TRUE", "Case closes with a report");
check(!/[\u3400-\u9fff]/.test(result.report.comment), "English report");
await error("/api/story/import", { text: "short" }, 422, "text_too_short");
await error("/api/story/import", { text: "x".repeat(20_001) }, 400, "text_too_long");
await error("/api/story/import", { source: "library", id: "missing", sectionId: "section-1" }, 503, "source_unavailable");
await error("/api/story/import", null, 400, "bad_request");
await error(`${path}/npc`, { question: 4 }, 400, "bad_request");
await error(`${path}/move`, { state, targetSceneId: "missing" }, 409, "scene_not_found");
await error("/api/story/missing", undefined, 404, "spec_not_found");
await error("/api/story/compile", { language: "fr", document }, 400, "bad_request");

if (health.llm === "mock") {
  for (const language of ["en", "zh"]) {
    const response = await fetch(`${base}/api/story/compile`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ document, language }), signal: AbortSignal.timeout(30_000) });
    const events = (await response.text()).split(/\n\n/).filter(Boolean).map(block => ({ event: block.match(/^event: (.+)/m)?.[1], data: JSON.parse(block.match(/^data: (.+)/m)[1]) }));
    const done = events.find(e => e.event === "done")?.data;
    check(done?.mock && done.spec.meta.language === language, "Fallback respects output language");
    noPrivateFields(done);
    const original = await request(`/api/story/${done.specId}/paragraph/p001`);
    check(original.paragraph.text.includes(language === "en" ? "Lin Wan" : "林晚"), "Fallback retains demo source");
  }
}
console.log(`Casefile smoke test passed (${checks} checks).`);
