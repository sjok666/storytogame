# Tasks: Casefile English rebuild

- [x] 1. Snapshot the uncommitted story engine in git before any change
- [x] 2. Remove obsolete code: turtle-soup routes and libs, brew page, Next starter SVGs,
      tool-specific instruction files; ignore regenerated agent files; declare `zod` dependency
  - _Requirements: R6_
- [x] 3. Content sources
  - [x] 3.1 Provider interface, network cache/timeout/breaker
  - [x] 3.2 Bundled library (4 abridged classics + original Chinese story)
  - [x] 3.3 Wikisource provider incl. subpages and versions-page hubs
  - [x] 3.4 Gutenberg provider via Gutendex
  - [x] 3.5 `/api/sources/search`, `/api/sources/work`; import by `{ source, id, sectionId }`
  - _Requirements: R2_
- [x] 4. Engine: English prompts with target language, `meta.language`, error codes, LLM timeout,
      word-token similarity for Latin text, NPC clue locality
  - _Requirements: R3, R6_
- [x] 5. English demo case + both source stories with real paragraph anchors
  - _Requirements: R4_
- [x] 6. Visual redesign: tokens, landing, case intake, play screen, interrogation, source viewer, report
  - _Requirements: R5_
- [x] 7. Artwork: 11 scenes, 5 portraits, hero, mascot → WebP; fallbacks in components
  - _Requirements: R5_
- [ ] 8. Bilingual UI (dictionaries, locale cookie, toggle, localized error codes)
  - _Requirements: R1_
- [ ] 9. Verification: tsc, lint, build, smoke test, backend test, screenshots in both languages
  - _Requirements: R7_
- [ ] 10. README for judges (pitch, how to run, architecture, sources and licences)
