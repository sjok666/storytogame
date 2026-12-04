# Product: Casefile

Casefile is an AI agent that turns a mystery or detective story into a playable investigation game.

- Input: pasted text (up to 20,000 characters) or a public-domain work found through Wikisource,
  Project Gutenberg (via Gutendex) or the bundled offline library.
- Output: a validated `StoryGameSpec` with scenes, hotspots, clues, characters with secrets,
  puzzles, hidden truth facts and endings.
- Play loop: explore scenes → inspect hotspots → question characters → submit free-text theories →
  close the case → read the report, where every clue and foreshadowing note links to its source paragraph.

## Audience and language
- Primary audience: English-speaking judges and players of an international agent hackathon.
- UI is English by default with a Simplified Chinese toggle. Game content is generated in the
  language chosen at compile time (`spec.meta.language`) and is never machine-translated by the UI.

## Principles
1. The model creates the world; deterministic code runs it. LLM calls happen only at compile time
   and for judgement tasks (NPC replies, theory judging, report note). State changes are rule-based.
2. The full demo works without any API key (mock mode with bundled demo cases).
3. The solution never reaches the browser before the case is closed.
4. Only public-domain or user-provided text. Always show attribution for imported works.
