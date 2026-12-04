# Design: Casefile English rebuild

## Overview
The engine keeps its proven split: the LLM writes a `StoryGameSpec` once and plays characters;
a pure runtime applies every state change; the client holds `RuntimeState` and the server is stateless.

```mermaid
flowchart LR
  A[Paste text] --> D[buildDocument]
  B[Library / Wikisource / Gutenberg] --> S[sources.searchAll / fetchSection] --> D
  D --> C[compileStory: analyze → design → compile → validate/repair]
  C -->|no key or failure| M[demo spec for language]
  C --> ST[spec-store]
  ST --> P[toPublicSpec + initState] --> UI[Play UI]
  UI -->|state + action| R[runtime / npc / deduce]
  R --> UI
  UI -->|close case| RP[report: ending + truth reveal]
```

## Content sources (`src/lib/sources/`)
`ContentProvider { search, fetchWork, fetchSection }` per source kind.
- **library**: bundled abridged retellings (Poe, Doyle ×2, Chesterton) and the original Chinese story.
- **wikisource**: MediaWiki `list=search` and `action=parse`; HTML stripped with a tag stack that hides
  navigation, tables and references. Subpages become sections. Short pages with no subpages are
  treated as hubs: one link is followed (depth ≤ 2), many links become sections. Leading layout
  widgets and bare numerals are removed.
- **gutenberg**: Gutendex search, plain-text download, header/footer strip, split by headings.
- `network.request`: timeout `SOURCE_TIMEOUT_MS` (default 15 s), 10-minute cache, breaker after 3 failures for 60 s.

## Language
- `meta.language` on the spec and `language` on documents. Prompts take the target language.
- UI i18n is an in-house module: typed `en`/`zh` dictionaries, cookie + `Accept-Language` on the
  server, a client provider with `setLocale` + `router.refresh()`.
- API error `code` → `errors.<code>` dictionary entry; server text is the fallback.

## Visual system
Dark ink surfaces with manila evidence cards, amber lamp accents, crimson for key evidence, teal for
travel. Serif headings, mono kickers. Scene art key = id keyword (`depot`, `store`) else `sceneType`.
Art is generated offline as PNG and converted to WebP by `scripts/optimize-art.mjs` (the mascot gets
its white background flood-filled to transparent).

## Error handling
Providers return `[]`/`null`; routes map to `{ error, code }` with 4xx statuses; compile streams an
`error` event; the client throws `ApiError(code)`.

## Testing
`scripts/smoke-test.mjs` (HTTP, bundled content only), `scripts/backend-test.mjs` (mocked network,
fixtures, NPC locality), plus `tsc`, `eslint`, `next build`, and headless screenshots for visual review.
