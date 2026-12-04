---
name: novel-deduction-model
description: Build a source-grounded causal and mystery model from a novel before turning it into player-facing deduction. Use when an adaptation depends on interpreting clues, testimony, motives, hidden mechanisms, or competing explanations.
---
# Novel Deduction Model

Create the novel's evidence and inference model between knowledge-graph extraction and gameplay design. This is the author's full source-grounded model, not the player's current knowledge and not a puzzle answer key.

## Inputs

Read `SOURCE_BIBLE.md`, the stable scene index, the shared knowledge graph, and the source manifest. Reuse graph IDs for people, places, objects, statements, and events. If a pivotal claim has no source anchor, return it to source analysis instead of inventing support.

## Model each inference

For every important question, record:

- question and stakes;
- observed facts and testimony, each with paragraph/scene anchors;
- witness, observation conditions, and uncertainty;
- one or more competing hypotheses;
- what each hypothesis predicts should be observable;
- supporting evidence, counterevidence, and evidence that is merely compatible;
- current confidence and unresolved alternatives;
- what later event or test can change the assessment;
- when the player may learn each item and when the author-level explanation becomes available.

Keep **fact**, **testimony**, **inference**, **game addition**, and **unknown** distinct. A witness's uncertain memory must not become an objective fact. Do not infer a causal link from sequence alone. Mark hypotheses as provisional until a discriminating test supports them; retain uncertainty where the source itself is uncertain.

## Required reasoning shape

Use `observation -> hypothesis -> prediction -> test -> support/counterevidence -> revision -> provisional conclusion`. For each leading hypothesis, name at least one plausible rival and ask what observation would distinguish them. Include a falsification pass: search for source evidence that would make the leading explanation fail, and state what remains unexplained.

The complete truth model may contain spoilers. Keep `authorTruth` separate from `playerKnowledge`, and attach reveal conditions to player-facing facts. Never send unrevealed truth to the client as hidden fields; serve it only when the story reaches the reveal or store it in a server-side source artifact.

## Deliverables and handoff

Write `DEDUCTION_MODEL.md` and a machine-readable inference structure when the project already has a structured world-pack contract. The structure should use stable IDs and preserve source anchors; do not create a second copy of entity identities. Then hand:

- source-grounded relationships to `game-deduction-board` for interaction rules;
- reveal order and causal turns to `game-chapter-design`;
- unresolved source gaps to `novel-game-analyze`.

Do not require the player to click every testimony or collect every optional detail before advancing unless the source and selected concept genuinely make that action a life-or-death or causal prerequisite. Missing evidence should reduce confidence, close a supported option, or change feedback; it should not create an arbitrary dead end.

## Acceptance check

The model is ready only when every required conclusion has a traceable chain, every uncertain claim remains marked, at least one rival explanation is tested, player knowledge is separated from author truth, and chapter design can expose evidence in a fair reveal order without leaking the ending.
