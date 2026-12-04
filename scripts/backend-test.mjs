import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import ts from "typescript";

// Transpile backend modules in memory; the HTTP stub forbids live network calls.
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const nativeRequire = createRequire(import.meta.url);
const modules = new Map();
function load(name, parent = path.join(root, "index.ts")) {
  if (!name.startsWith(".") && !name.startsWith("@/")) return nativeRequire(name);
  const base = name.startsWith("@/") ? path.join(root, "src", name.slice(2)) : path.resolve(path.dirname(parent), name);
  const filename = [base, `${base}.ts`, `${base}.json`, path.join(base, "index.ts")].find(p => fs.existsSync(p) && fs.statSync(p).isFile());
  assert.ok(filename, `Module not found: ${name}`);
  if (modules.has(filename)) return modules.get(filename).exports;
  const loaded = { exports: {} };
  modules.set(filename, loaded);
  if (filename.endsWith(".json")) loaded.exports = JSON.parse(fs.readFileSync(filename, "utf8"));
  else {
    const { outputText } = ts.transpileModule(fs.readFileSync(filename, "utf8"), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true } });
    const fn = vm.runInThisContext(`(function(exports, require, module) { ${outputText}\n})`, { filename });
    fn(loaded.exports, name => load(name, filename), loaded);
  }
  return loaded.exports;
}
const originalFetch = globalThis.fetch;
const originalNow = Date.now;
const originalKey = process.env.LLM_API_KEY;
const originalJsonMode = process.env.LLM_JSON_MODE;
let handler = () => { throw new Error("Unexpected network call"); };
let calls = 0;
globalThis.fetch = async (url, options) => { calls++; assert.ok(options.signal instanceof AbortSignal); return handler(String(url), options); };
const json = data => new Response(JSON.stringify(data), { headers: { "Content-Type": "application/json" } });

try {
  const { request, providerStatus } = load("@/lib/sources/network");
  let now = originalNow(); Date.now = () => now;
  handler = () => { throw new Error("offline"); };
  for (let i = 0; i < 3; i++) assert.equal(await request("wikisource", `https://example.test/fail-${i}`), null);
  assert.equal(providerStatus("wikisource").available, false);
  let before = calls;
  assert.equal(await request("wikisource", "https://example.test/skipped"), null);
  assert.equal(calls, before);
  now += 60_001;
  handler = () => json({ ok: true });
  assert.deepEqual(await request("wikisource", "https://example.test/cached"), { ok: true });
  before = calls;
  await request("wikisource", "https://example.test/cached");
  assert.equal(calls, before);
  now += 600_001;
  await request("wikisource", "https://example.test/cached");
  assert.equal(calls, before + 1);

  const { htmlToText, wikisource } = load("@/lib/sources/wikisource");
  assert.equal(htmlToText('<div class="ws-noexport"><div>Hidden</div>Still hidden</div><table><tr><td>Table</td></tr></table><p>A &amp; B&#8217;s text.</p><sup class="reference">Note</sup>'), "A & B’s text.");
  handler = (url, options) => {
    assert.equal(options.headers["User-Agent"], "Casefile/1.0 (hackathon demo)");
    const query = new URL(url).searchParams;
    if (query.get("list") === "search") return json({ query: { search: [
      { title: "Author:Ignore", snippet: "bad" },
      { title: "某公司侵害作品信息网络传播权纠纷民事判决书", snippet: "悬疑漫画" },
      { title: "Parliamentary Debate", snippet: "Mystery was mentioned." },
      { title: "Mystery", snippet: "<b>Story</b>" },
      { title: "Mystery/Chapter 1", snippet: "Story chapter." },
    ] } });
    if (query.get("prop") === "categories") return json({ query: { pages: [
      { title: "Mystery", categories: [{ title: "Category:Detective fiction" }] },
      { title: "Mystery/Chapter 1" },
      { title: "Parliamentary Debate", categories: [{ title: "Category:Non-fiction" }] },
    ] } });
    const title = query.get("page");
    return json({ parse: { title, text: { "*": title === "Mystery" ? '<p>Contents</p><a href="/wiki/Mystery/Chapter_1">Chapter One</a><a href="https://evil.test/wiki/Mystery/Fake">Ignore</a>' : '<p>A long mysterious chapter.</p>' }, sections: [] } });
  };
  const found = await wikisource.search("mystery fixture", "en");
  assert.deepEqual(found.map(hit => hit.id), ["en:Mystery", "en:Mystery/Chapter 1"]);
  const chinese = await wikisource.search("悬疑", "zh");
  assert.ok(chinese.some(hit => hit.id === "zh:包公案"));
  assert.ok(chinese.every(hit => !hit.title.includes("判决书")));
  assert.deepEqual((await wikisource.search("聊斋志异", "zh")).map(hit => hit.id), ["zh:聊齋志異"]);
  const work = await wikisource.fetchWork("en:Mystery");
  assert.equal(work.sections.length, 1);
  assert.equal((await wikisource.fetchSection("en:Mystery", work.sections[0].id)).text, "A long mysterious chapter.");
  assert.equal(await wikisource.fetchSection("en:Mystery", "en:Unrelated"), null);
  assert.equal(await wikisource.fetchWork("invalid"), null);

  const { gutenberg, stripGutenberg } = load("@/lib/sources/gutenberg");
  assert.equal(stripGutenberg("Front matter\n*** START OF THE PROJECT GUTENBERG EBOOK TEST ***\nStory\n*** END OF THE PROJECT GUTENBERG EBOOK TEST ***\nBack matter"), "Story");
  const book = { id: 901, title: "A Mock Mystery", authors: [{ name: "Example" }], languages: ["en"], subjects: ["Detective fiction"], formats: { "text/plain; charset=utf-8": "https://www.gutenberg.org/ebooks/901.txt.utf-8" } };
  const queries = [];
  handler = url => {
    if (url.includes("gutendex.com/books/?")) {
      queries.push(new URL(url).searchParams);
      return json({ results: [book, { ...book, id: 902, subjects: ["Legal documents"] }, { ...book, id: 903, formats: {} }] });
    }
    if (url.includes("gutendex.com/books/901")) return json(book);
    return new Response(`*** START OF THE PROJECT GUTENBERG EBOOK TEST ***\n\nCHAPTER I\n\n${"A paragraph of evidence. ".repeat(500)}\n\n${"Another paragraph. ".repeat(700)}\n\nCHAPTER II\n\nThe resolution.\n\n*** END OF THE PROJECT GUTENBERG EBOOK TEST ***`);
  };
  assert.equal((await gutenberg.search("mock detective fixture", "en")).length, 1);
  assert.equal(queries[0].get("search"), "mock detective fixture");
  assert.equal((await gutenberg.search("mystery", "en")).length, 1);
  assert.equal(queries[1].get("topic"), "detective");
  assert.equal(queries[1].has("search"), false);
  const gutenbergWork = await gutenberg.fetchWork("901");
  assert.ok(gutenbergWork.sections.length >= 3);
  assert.ok(gutenbergWork.sections.every(s => s.charCount <= 20_000));
  assert.equal(await gutenberg.fetchWork("../../escape"), null);
  assert.deepEqual(await gutenberg.search("anything", "zh"), []);

  process.env.LLM_API_KEY = "";
  const { providers, searchAll } = load("@/lib/sources");
  const savedSearch = providers.map(p => p.search);
  assert.deepEqual((await searchAll("懸疑", "zh")).slice(0, 2).map(hit => hit.id), ["last-night-bus-zh", "zh:包公案"]);
  try {
    providers[1].search = async () => [{ source: "wikisource", id: "en:letter", title: "The Purloined Letter", language: "en" }];
    providers[2].search = async () => { throw new Error("offline"); };
    const merged = await searchAll("Purloined Letter", "en");
    assert.equal(merged.length, 1); assert.equal(merged[0].source, "library");
  } finally { providers.forEach((p, i) => { p.search = savedSearch[i]; }); }

  const { truncateSection, detectLanguage } = load("@/lib/story/content");
  const truncated = truncateSection("A".repeat(15_000) + "\n\n" + "B".repeat(10_000));
  assert.equal(truncated.text.length, 15_000); assert.equal(truncated.truncated, true);
  assert.equal(truncateSection("X".repeat(22_000)).text.length, 20_000);
  assert.equal(detectLanguage("Hello world"), "en"); assert.equal(detectLanguage("这是一个侦探故事"), "zh");
  const { overlap } = load("@/lib/similarity");
  assert.equal(overlap("The drivers were walking", "driver walk"), 1);
  const { libraryEntries } = load("@/lib/sources/library");
  // 保留节选长度契约，完整英文作品按工坊的章节上限检查。
  for (const entry of libraryEntries.filter(e => e.language === "en")) {
    if (["lamplighter", "canterville"].includes(entry.id)) {
      const work = await providers[0].fetchWork(entry.id);
      assert.ok(work.sections.length >= 1 && work.sections.every(section => section.charCount > 0 && section.charCount <= 20_000));
    } else {
      assert.ok(entry.text.length >= 2000 && entry.text.length <= 6000);
    }
  }
  const { paragraphs: enParagraphs } = load("@/lib/story/fixtures/demo-source.en");
  const { paragraphs: zhParagraphs } = load("@/lib/story/fixtures/demo-source.zh");
  const words = enParagraphs.map(p => p.text).join(" ").split(/\s+/).length;
  assert.ok(words >= 2250 && words <= 2750, `English story length: ${words}`);
  assert.ok(zhParagraphs.map(p => p.text).join("").length >= 2700);
  const { checkReferentialIntegrity } = load("@/lib/story/compiler");
  const { getSpec, getDoc } = load("@/lib/story/spec-store");
  const { initState, moveTo } = load("@/lib/story/runtime");
  const { talkToNpc } = load("@/lib/story/npc");
  for (const id of ["demo-night-bus", "demo-lastnight"]) assert.deepEqual(checkReferentialIntegrity(getSpec(id), getDoc(id)), []);
  const spec = structuredClone(getSpec("demo-night-bus"));
  const state = initState(spec);
  state.currentScene = "scene-depot"; state.flags = ["flag_ticket_found"];
  const reply = await talkToNpc(spec, state, "npc-driver", "Did you skip Riverside to make up time?");
  assert.equal(reply.revealedClue, "clue-skip");
  assert.ok(!/[\u3400-\u9fff]/.test(reply.reply));
  spec.scenes.find(s => s.id === "scene-depot").connections = [];
  assert.equal(moveTo(spec, state, "scene-store").code, "scene_not_connected");
  const { chatJson } = load("@/lib/llm");
  process.env.LLM_API_KEY = "test-key"; process.env.LLM_JSON_MODE = "1";
  handler = (_url, options) => { assert.equal(JSON.parse(options.body).response_format.type, "json_object"); return json({ choices: [{ message: { content: '```json\n{"ok":true}\n```' } }] }); };
  assert.deepEqual(await chatJson([{ role: "user", content: "Return JSON" }]), { ok: true });
  console.log("Casefile backend tests passed (mocked HTTP, circuit/cache, HTML, sections, bilingual fixtures, NPC locality, LLM protocol).");
} finally {
  globalThis.fetch = originalFetch; Date.now = originalNow;
  if (originalKey === undefined) delete process.env.LLM_API_KEY; else process.env.LLM_API_KEY = originalKey;
  if (originalJsonMode === undefined) delete process.env.LLM_JSON_MODE; else process.env.LLM_JSON_MODE = originalJsonMode;
}
