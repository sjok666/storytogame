# The Case Archive

The English edition of The Case Archive runs at the project root. It uses the original archive,
visual-novel reader, investigation interface, and endings. [See how the migration works](docs/archive-edition.md).

## Coursework version

The current coursework snapshot is dated **December 5, 2026 (UTC+8)**. The standalone repository's
first commit is `807d9cb`, dated December 4, 2026 (UTC+8). The snapshot includes the bilingual
edition and updated story search. Bundled case data and media may carry their original September
2026 generation dates, and some static URLs use September identifiers as cache version strings.

```bash
npm install
npm run dev
```

Open `http://127.0.0.1:3000/` to play a featured case, search for a story, or upload a novel.
For a production server, use `npm run build` followed by `npm start`.

## Casefile story search

**Turn any mystery story into a case you can play.**

Casefile is an AI agent that reads a mystery or detective story and compiles it into a playable
investigation. You walk through the scenes, question the people involved, pin evidence to your board
and write your own theory of what happened. When you close the case, Casefile shows how much of the
truth you reconstructed, and every clue links back to the paragraph of the original text it came from.

English is the default language. A toggle in the top bar switches the interface to Simplified Chinese,
and each case can be generated in either language.

## Try it

- **Casefile demo:** *The Last Night Bus* is also available at `/play/demo-night-bus`.
  The Chinese version is `/play/demo-lastnight`.
- **Featured cases, no setup:** choose **The Speckled Band**, **The Lamplighter**, or **The Canterville Ghost**
  from the homepage or the story search. Each has an English story, illustrated scenes, branching choices,
  and multiple endings.
- **Your own story:** upload on the archive home, or use **Story Search** to paste up to 20,000 characters or search public-domain classics
  (Poe, Doyle, Chesterton…) from Wikisource and Project Gutenberg → pick a chapter → **Build the case**.

## How it works

```
story text ──► Analyze ──► Design ──► Compile ──► Validate / Repair ──► StoryGameSpec
               people,      scenes,     strict      zod schema +          (stored server-side)
               places,      hotspots,   JSON        cross-reference
               contradictions clues, secrets        checks, one repair
                                                                              │
     browser ◄── public view (no truth, no secrets) ◄────────────────────────┘
        │
        ├─ move / inspect ──► deterministic runtime (pure functions)
        ├─ question NPC   ──► LLM in character, limited to what that character knows;
        │                     a clue is released only through a server-side gate
        ├─ submit theory  ──► LLM judge scores it against hidden truth facts
        └─ close case     ──► ending resolved by rules + report revealing the truth
```

Design rules:

1. **The model builds the world; code runs it.** The LLM writes the case file and plays characters.
   Movement, evidence, flags and endings are deterministic.
2. **The solution stays on the server** until the case is closed.
3. **Works without an API key.** With no model configured, the app loads the bundled demo cases and
   uses offline matching for NPC replies and theory judging.
4. **Every clue is sourced.** Clues and foreshadowing carry paragraph IDs; "View in the original text"
   opens those exact paragraphs.

## Content sources

| Source | Key needed | Notes |
|---|---|---|
| Built-in library | no | Four abridged public-domain classics and the original Chinese demo story. Always available offline. |
| [Wikisource](https://wikisource.org) (en, zh) | no | MediaWiki API. Collections, subpages and versions pages are expanded into pickable stories. |
| [Project Gutenberg](https://www.gutenberg.org) via [Gutendex](https://gutendex.com) | no | Plain-text books split into chapters. |

Every remote request has a timeout, a 10-minute cache and a circuit breaker, so a slow source never
blocks the library results. Public-domain status can differ by country; attribution is kept with each
imported text.

## Model configuration

```bash
npm install
cp .env.local.example .env.local   # optional: add a model key
npm run dev                        # http://localhost:3000
```

Environment variables (all optional):

| Variable | Purpose |
|---|---|
| `LLM_BASE_URL`, `LLM_API_KEY`, `LLM_MODEL` | Any OpenAI-compatible chat endpoint (OpenAI, Gemini, Groq, DeepSeek, GLM…). Empty key = offline demo mode. |
| `LLM_TIMEOUT_MS` | Per-request model timeout (default 60000). |
| `LLM_JSON_MODE` | `1` to send `response_format: json_object`. |
| `SOURCE_TIMEOUT_MS` | Per-request timeout for Wikisource / Gutenberg (default 15000). |

## Tech

Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · zod 4. No database: specs are kept in
memory per server instance, and the browser holds the game state and sends it with each action.

```
src/app/            pages (landing, case intake, play) and API routes
src/lib/story/      schema, prompts, compiler, runtime, NPC, judge, report, demo fixtures
src/lib/sources/    library, Wikisource and Gutenberg providers
src/lib/i18n/       English / Chinese dictionaries and locale handling
public/art/         scene, portrait, hero and mascot artwork
src/lib/featured/   English case packs and deterministic featured-case rules
.kiro/              steering docs and the spec for this rebuild
```

API overview: `GET /api/sources/search`, `GET /api/sources/work`, `POST /api/story/import`,
`POST /api/story/compile` (server-sent progress events), `GET /api/story/:id`,
`POST /api/story/:id/{move,hotspot,npc,deduce,report}`, `GET /api/story/:id/paragraph/:pid`,
`GET /api/health`. Errors return `{ error, code }` with stable codes that the UI translates.

## Checks

```bash
npx tsc --noEmit && npm run lint
node scripts/backend-test.mjs                      # offline engine and source tests
npm run build && npx next start -p 3100
node scripts/smoke-test.mjs http://localhost:3100  # 60 HTTP checks against bundled content
node scripts/archive-play-smoke.mjs http://localhost:3100 # original player and featured endings
node scripts/archive-generation-smoke.mjs # local mock for all eight generation stages
```

`scripts/optimize-art.mjs` converts raw PNG artwork into the WebP files in `public/art/`.

See [Featured case implementation](docs/featured-cases.md) for the adaptation, source anchors, and save format.

## Author and license

Maintained by **fuxing** (15138171197@163.com).

Released under the [MIT License](LICENSE). Parts of the archive player and the adaptation skills
build on the MIT-licensed NovelToGame project, whose copyright notice is kept in `LICENSE`.
