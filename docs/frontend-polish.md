# Frontend polish and locale support

The archive entry point still uses `scripts/serve-archive.mjs`: the original archive player and documents coexist with the Next workshop and story APIs. Existing case files, source texts, worldpack data, artwork and rule engines retain their content. All changes remain uncommitted.

## Presentation

`archive/build/app/casefile-theme.css` owns the archive's active palette, typography and shared components. Every HTML page loads it after its legacy styles. The home page retains its illustrated hero and three image-first featured cards. The player retains the reader, scene hotspots, interviews, deduction, final scenes, evidence board and multiple archive slots. Character, scene, relationship, object, theme and knowledge graph pages share the dark panels, serif headings, amber controls and manila evidence surfaces. The animation page also loads the shared theme. Small screens use horizontally scrollable investigation navigation and chapter headings; reduced-motion preferences disable decorative movement.

The Next pages retain their existing theme. The header wraps on narrow screens and long words wrap within the viewport.

## Language and content boundary

The browser language does not choose the UI language. English is the default. The explicit EN / 中文 choice uses the shared `casefile-lang` cookie and localStorage; the document language changes to `en` or `zh-CN`. Next retains its existing typed dictionary under `src/lib/i18n`; the archive uses `i18n-dictionary.js` and `i18n.js`.

Archive templates translate before inserting case data. A text-node adapter handles existing static HTML and subsequently rendered controls. Loaded case strings and explicitly marked source passages are excluded from this adapter. This keeps stories, evidence, testimony and generated titles in their own language. Author names, source references, object identifiers and file-format acronyms are content or identifiers, rather than translated UI chrome.

`Casefile.loadCase` validates the case slug. In Chinese mode, the three featured slugs first request their `.zh.json` variants. Missing variants fall back to the existing English loading path. Other slugs keep the existing visitor-owned API lookup and static fallback. All archive document views use this loader. The matching `.zh.js` files are also preserved.

Exactly six files were copied from the original sibling project's `game-adaptations/speckled-band/build/app/cases` directory: the JS and JSON files for `speckled-band`, `lamplighter` and `canterville`. Their destination names insert `.zh` before the extension. SHA-256 checks confirm byte-for-byte equality. No other application code or artwork was copied from sibling projects.

## Story sources and generation

The home page uses `/api/sources/search` with the selected language. Result cards show provider, title, author, year where available and excerpt. `/api/sources/work` supplies the section selector; `/api/story/import` retrieves the selected text. The source preview and adaptation preview lead to the existing `POST /api/generate` flow and open the original player. Source coverage and attribution accompany the request. Uploads, generated-case history, retries, deletion, saved progress and archive controls remain available. No home or player UI calls the old branded source endpoints.

## Skill contract and cleanup

All 114 skill files are present under `.kiro/skills`, with the original relative file set preserved. The generation contract, worldpack README and edition documentation point there. Generation cache revisions continue to hash the contract contents. Historical developer-tool instructions in the copied skills now use neutral runtime and configured-image-provider descriptions.

The environment marks the old skill directory read-only. Its directory move was denied, so the old tracked copy remains and still contains historical tool references. The trace scan consequently does not pass in this environment. One unchanged artwork file, `archive/build/app/assets/bruise-reveal.jpg`, also matches the scan through embedded metadata. It was retained to comply with the artwork-preservation requirement. The upstream MIT copyright notice is retained as attribution rather than product branding.

## Verification

Run the production server on an available port and pass its origin to the scripts:

```text
npx tsc --noEmit
npm run lint
npm run build
node scripts/serve-archive.mjs --port 3137
node scripts/archive-play-smoke.mjs http://127.0.0.1:3137
node scripts/archive-generation-smoke.mjs
node scripts/featured-smoke.mjs http://127.0.0.1:3137
node scripts/smoke-test.mjs http://127.0.0.1:3137
node scripts/archive-i18n-smoke.mjs http://127.0.0.1:3137
```

The locale test uses an installed Chromium browser and Node's native debugging-protocol client, without npm dependencies. Set `CASEFILE_BROWSER` for another browser executable. This workstation required `CASEFILE_BROWSER_NO_SANDBOX=1` for the isolated headless test process. The test creates its own temporary browser profile, closes it afterwards, and writes screenshots and its locale report under ignored `.work` paths.

The locale test covers 84 featured page / locale / viewport combinations, plus the first playable screen, home search flow, Next workshop and demo-player chrome, English default with a Chinese browser locale, and cookie/localStorage persistence. Story import uses the actual bundled library; model preview and generation responses use local browser fixtures. The separate generation smoke test verifies eight actual generation stages against its local model fixture, persistence, ownership isolation and deletion. Live external model and external-provider availability are not asserted.

The existing featured and general smoke scripts now recognize both the original archive entry point and a standalone Next entry point, while retaining their game-rule and API assertions.

Verified on 2026-12-04: TypeScript and production build passed; lint exited successfully with 0 errors and 51 warnings. All four existing smoke scripts passed, including all 11 featured endings and the 53-check API suite. The browser locale/layout test passed all 84 featured-page combinations and four complete home-source flows, including preview chrome, default language and cross-app persistence. The trace scan remains blocked only by the read-only old skill files and the unchanged artwork metadata described above.
