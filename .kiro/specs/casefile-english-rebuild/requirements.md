# Requirements: Casefile English rebuild

## Introduction
Rebuild the existing Chinese story-to-game engine as an English-first product for an international
agent hackathon, keeping the existing engine design and the original demo story.

## Requirements

### R1 English-first, bilingual UI
**User story:** As an English-speaking judge, I want the whole product in English, so that I can
evaluate it without translation; as a Chinese user I can switch to Chinese.
- WHEN a visitor opens any page without a language preference THEN the UI SHALL render in English.
- WHEN the visitor selects 中文 in the nav THEN all UI chrome SHALL render in Simplified Chinese and
  the choice SHALL persist across reloads (cookie `casefile-lang`).
- The server SHALL render the chosen language on first paint (no flash of the other language).
- Game content SHALL stay in the language chosen at compile time.

### R2 Free international content sources
**User story:** As a player, I want to pick a public-domain mystery without pasting text.
- The system SHALL search a bundled offline library, Wikisource (en/zh) and Project Gutenberg via
  Gutendex, without API keys.
- WHEN a work has chapters, subpages or is a versions/disambiguation page THEN the system SHALL let
  the player pick one section, following single-link stub pages automatically.
- IF a remote source is slow or down THEN search SHALL still return library results and no request
  SHALL throw to the caller.
- Imported text over 20,000 characters SHALL be cut at a paragraph boundary and flagged `truncated`.

### R3 Language-aware compilation
- Compilation SHALL accept `language: "en" | "zh"`; otherwise detect from the document (CJK > 30% → zh).
- All prompts SHALL be in English and instruct the model to write player-facing text in the target language.
- Mock mode SHALL load the demo case matching the requested language.

### R4 Bilingual demo
- An English demo `demo-night-bus` and the original Chinese demo `demo-lastnight` SHALL ship with
  full source stories so "view in the original text" works in both.

### R5 Visual redesign
- The UI SHALL use a consistent noir "case file" visual language with scene artwork per scene type,
  character portraits per portrait type and a mascot, each with a non-image fallback.
- The play screen SHALL show scene art, case notes, inspect and travel actions, people present, an
  evidence board, a theory panel and progress (truth %, evidence, scenes).

### R6 Clean project
- Remove the obsolete turtle-soup game, the Zhihu integration and its mascot, and leftover
  tool-specific instruction files.
- API errors SHALL carry stable `code` values that the UI can localise.

### R7 Verification
- `tsc`, `eslint`, `next build` and the smoke test SHALL pass.
