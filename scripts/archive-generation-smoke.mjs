import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";

const source = [
  "Inspector Shaw questioned the caretaker in the hall.",
  "Mae left an unsent letter beneath the clock.",
  "A fresh boot print marked the garden wall.",
  "Vale used the hidden door to reach the study.",
  "Shaw confronted Vale beside the study door.",
  "The letter and the door explained how Mae escaped.",
].join(" ");
const anchors = source.match(/[^.]+\./g).map((line) => line.trim());
const phases = ["baker", "explore", "conflicts", "deduce", "vigil", "ending"];
const titles = ["The caretaker", "The letter", "The boot print", "The hidden door", "The confrontation", "The explanation"];
const sourceIds = ["SRC001", "SRC002", "SRC003", "SRC004", "SRC005", "SRC006"];
const ids = ["hall", "hall", "garden", "study", "study", "study"];
const cast = [
  ["C01", "Inspector Shaw", "detective", 0],
  ["C02", "Mae", "victim", 1],
  ["C03", "The caretaker", "witness", 0],
  ["C04", "Vale", "culprit", 3],
].map(([id, name, role, index]) => ({ id, name, role, desc: name, sourceRefs: [sourceIds[index]] }));
const notes = (index) => ({ sourceRef: "P00001", quote: anchors[index] });
const beats = (index, choices, transitions, options = {}) => ({ beat: index, choices, transitions, narr: anchors[index], ...options });
const fixtures = {
  Source: { reviewedRefs: ["P00001"], moments: titles.map((title, index) => ({
    title, importance: "core", sourceRefs: ["P00001"], setting: ids[index], participants: ["Inspector Shaw", "Vale"],
    action: anchors[index], turn: anchors[index], emotionalBeat: "Unease", playerOpportunity: "Follow the lead",
    reasoningBeat: null, sourceQuotes: [{ text: anchors[index], sourceRef: "P00001" }], dialogue: [],
  })) },
  Outline: {
    isMystery: true, confidence: 0.95, title: "The Hall Clock", subtitle: "An unsent letter",
    genreNote: "A route must be reconstructed from evidence.", playerPromise: "Find out how Mae left.",
    primaryIntervieweeId: "C03", characters: cast,
    topics: ["return", "missing_letter", "hidden_route"].map((key, index) =>
      ({ key, label: titles[index], speakerId: "C03", ...notes([0, 1, 3][index]) })),
    locations: [["hall", 0], ["garden", 2], ["study", 3]].map(([key, index]) =>
      ({ key, name: key, desc: anchors[index], ...notes(index) })),
    evidence: [["letter", 1, "hall"], ["mud", 2, "garden"], ["hidden_door", 3, "study"]].map(([key, index, location]) =>
      ({ key, title: titles[index], core: true, note: anchors[index], location, ...notes(index) })),
    motive: { text: anchors[3], ...notes(3) },
    truthChain: [{ text: anchors[3], ...notes(3), certainty: "fact" }],
  },
  Graph: {
    characterTriggers: { C01: "intro", C02: "topic_missing_letter", C03: "intro", C04: "clue_hidden_door" },
    relations: [{ source: "C01", target: "C03", type: "Interview", basis: anchors[0], ...notes(0), discoverOn: "intro", secret: false }],
    events: [{ name: "First interview", actors: ["C01", "C03"], desc: anchors[0], ...notes(0), discoverOn: "intro" }],
  },
  Rules: {
    topicResponses: {
      return: { reply: anchors[0], beat: "The caretaker hesitates." },
      missing_letter: { reply: anchors[1], beat: "He points to the clock." },
      hidden_route: { reply: anchors[3], beat: "He looks at the study." },
    },
    requiredFacts: ["return", "missing_letter", "hidden_route"],
    chainSlots: [{ key: "message", label: "The written message", accept: ["letter"] },
      { key: "route", label: "A concealed route", accept: ["hidden_door"] }],
    keyEvidence: ["letter", "mud", "hidden_door"],
    hypotheses: [{ statement: anchors[3], hint: anchors[2], evidence: ["mud", "hidden_door"],
      prediction: "Fresh prints beside the door.", test: "Compare the door with the prints.", falsifier: "An undisturbed threshold.", sourceRefs: ["SRC003", "SRC004"] }],
    deductionModel: {
      observations: [{ id: "O1", text: anchors[2], kind: "observation", sourceRefs: ["SRC003"] }],
      hypotheses: [{ id: "H1", claim: anchors[3], predicts: anchors[2], supports: ["mud", "hidden_door"], challenges: ["letter"], status: "open", sourceRefs: ["SRC004"] }],
      conclusion: anchors[5],
    },
    endings: { true: { type: "TRUE", title: "The exit", restore: 100 }, wait: { type: "NORMAL", title: "Unfinished", restore: 50 }, bad: { type: "BAD", title: "The wrong door", restore: 15 } },
    defaultEnding: "wait",
    vigil: { beats: [
      { beat: 1, auto: true, next: ["continue"], transitions: { continue: { goBeat: 2 } } },
      { beat: 2, auto: true, next: ["continue"], transitions: { continue: { goBeat: 3 } } },
      beats(3, ["continue", "leave"], { continue: { goBeat: 4 }, leave: { ending: "wait" } }),
      beats(4, ["strike", "leave"], { strike: { ending: "true" }, leave: { ending: "bad" } }, { gate: { choice: "strike", requiresKey: true } }),
    ] },
    truth: [{ text: anchors[3], ...notes(3), evidenceAny: ["hidden_door", "mud"] }],
  },
  Chapters: {
    openingScene: { title: titles[0], sourceSceneId: sourceIds[0], beats: anchors.slice(0, 2)
      .map((text) => ({ kind: "action", speaker: "", text, sourceRefs: ["P00001"], verbatim: false })) },
    chapters: phases.map((phase, index) => ({ id: `CH0${index + 1}`, phase, title: titles[index],
      goal: anchors[index], opening: anchors[index], beats: [], transition: "Follow the next lead.", sourceSceneIds: [sourceIds[index]] })),
    coverageMap: phases.map((destination, index) => ({ sourceSceneId: sourceIds[index], destination, reason: "" })),
  },
  Reader: { pages: anchors.slice(0, 4).map((t, index) => ({ type: "text", chapter: titles[index], bg: ids[index],
    sourceRefs: ["P00001"], lines: [{ t, sourceRefs: ["P00001"] }] })) },
  Characters: { characters: cast.map((character) => ({ ...character, portrait: character.desc, appearancePrompt: "A figure in a dim hall", voicePrompt: "Quiet", sheetPrompt: "A character sheet" })) },
  Art: { styleAnchor: "An old house lit by oil lamps", prompts: Object.fromEntries(["hall", "study", "garden", "vigil"].map((id) => [id, "An old house at dusk"])) },
};

const stages = Object.keys(fixtures);
const received = [];
const model = createServer(async (req, res) => {
  const chunks = [];
  for await (const chunk of req) chunks.push(chunk);
  const body = JSON.parse(Buffer.concat(chunks));
  const instructions = body.messages[0].content;
  const stage = stages[received.length];
  if (!stage || !instructions.includes(`English edition overrides and stage guidance (${stage})`) || !instructions.includes("Preserve proper names")) {
    res.writeHead(422).end();
    return;
  }
  received.push(stage);
  res.setHeader("Content-Type", "application/json");
  res.end(JSON.stringify({ choices: [{ message: { content: JSON.stringify(fixtures[stage]) } }] }));
});
const listen = (server) => new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
let archive;
try {
  await listen(model);
  Object.assign(process.env, {
    LLM_API_KEY: "fixture", LLM_API_MODEL: "fixture", LLM_API_BASE_URL: `http://127.0.0.1:${model.address().port}`,
    ARCHIVE_DATA_DIR: await mkdtemp(join(tmpdir(), "case-archive-generation-")),
    IMAGE_API_KEY: "", IMAGE_API_BASE_URL: "", DB_HOST: "",
  });
  const { handleArchive } = await import("../archive/server/app.mjs");
  archive = createServer(handleArchive);
  await listen(archive);
  const base = `http://127.0.0.1:${archive.address().port}`;
  const slug = `hall-clock-${Date.now().toString(36)}`;
  const response = await fetch(base + "/api/generate", {
    method: "POST", headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ slug, text: source, sourceScope: "full" }),
  });
  const result = await response.json();
  assert.equal(response.status, 201, JSON.stringify(result));
  assert.equal(result.play, `play.html?case=${slug}`);
  const cookie = response.headers.get("set-cookie").split(";")[0];
  const pack = await (await fetch(base + `/api/cases/${slug}`, { headers: { Cookie: cookie } })).json();
  assert.equal(pack.meta.title, "The Hall Clock");
  assert.equal(pack.storyPages.length, 4);
  assert.equal(pack.clues.letter.quote, anchors[1]);
  assert.deepEqual(received, stages);
  assert.equal((await fetch(base + `/api/cases/${slug}`)).status, 404);
  const del = await fetch(base + `/api/cases/${slug}`, { method: "DELETE", headers: { Cookie: cookie } });
  assert.equal(del.status, 200);
  assert.equal((await fetch(base + `/api/cases/${slug}`, { headers: { Cookie: cookie } })).status, 404);
  console.log("Eight skill-guided model stages, source quotes, playable opening, private save, and deletion passed.");
} finally {
  archive?.close();
  model.close();
}
