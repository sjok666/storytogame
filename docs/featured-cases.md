# Featured cases

The Casefile homepage and the built-in source-library results both link to three English playable adaptations from The Case Archive at revision `5d72113`.

| Case | Source | Playable material |
| --- | --- | --- |
| The Speckled Band | Arthur Conan Doyle, *The Adventures of Sherlock Holmes* | 26 story pages, 3 investigation locations, 8 evidence links, 5 endings |
| The Lamplighter | Original story by The Case Archive contributors, set in Nanping | 25 story pages, 3 locations, 3 reconciliation items, 3 endings |
| The Canterville Ghost | Oscar Wilde, *The Canterville Ghost* | 22 story pages, 3 locations, 3 ritual items, 3 endings |

The case packs include the English narration, questions, evidence, portraits where available, encounter options, profiles, and outcome text. English excerpts for the two public-domain works are resolved against the bundled editions. The Lamplighter keeps the original case's story-reference labels and uses the translated script in the library because the upstream package only contains the adaptation data.

## Progress and visibility

Both the browser player and the featured case API use the same deterministic rules in `archive/build/app/game-core.js`. The browser still loads that file directly, and the server imports its CommonJS export. Casefile handles page progression and sends the current playable view through `POST /api/featured/:slug`. The server replays the bounded list of actions, checks state-dependent actions, and returns the projection for the current stage. This keeps correct evidence slots, gated outcomes, and the ending report out of the initial API response.

Browser saves keep the accused character ID with the ending state. Existing version 2 saves recover it from their latest recorded accusation when available.

The browser stores versioned action histories separately for each case. Invalid, missing, or unavailable local saves can be restarted. Casefile's existing compiler and source providers handle searches and story imports. The curated player uses authored or locally matched witness responses and runs without a model key, database, or the older archive server. Multiplayer rooms, online statistics, and the older story-generation service are outside this player.

Images are derived from images referenced by the playable packs and resized as WebP. The upstream software license is provided in [The Case Archive license](noveltogame-license.txt).

## Verification

```bash
node scripts/backend-test.mjs
npm run dev
node scripts/featured-smoke.mjs http://127.0.0.1:3000
```

The featured smoke test completes each story, gathers the evidence, verifies that incomplete investigations keep the best final choices locked, compares saved and replayed progress, and walks every ending.
