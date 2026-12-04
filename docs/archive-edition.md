# The Case Archive English edition

The default website serves the original The Case Archive HTML, CSS, illustrations, player, case files, and archive pages from `archive/build/app`. The home page, visual novel reader, interviews, scene hotspots, evidence board, chapter flow, character files, relationship view, and endings keep their original controls. English case data is loaded by the original engine. Speech uses the browser's English voice when one is available.

The archive's English story search uses the existing library, Wikisource, and Gutenberg providers in Casefile. The search workshop at `/create` and the original upload form both submit to `POST /api/generate` and open the generated game at `/play.html?case=<slug>`. The three featured cases can be played without a model key.

## Generate a case

Configure an OpenAI-compatible text model in `.env.local` with `LLM_BASE_URL`, `LLM_API_KEY`, and `LLM_MODEL`. Start the project with `npm run dev`. Paste a novel or upload a TXT or PDF with selectable text on the home page. Set the source scope to full text or excerpt where the preview offers that choice. Add an image provider to generate case-specific artwork, or use the bundled visual fallback.

The Case Archive's complete project Skills are under `.kiro/skills`. The [Case Archive adaptation Skill](../.kiro/skills/case-archive-adaptation/SKILL.md) has an English stage contract. The original generator reads it for source extraction, outlining, knowledge graph design, evidence and endings, chapters, visual novel pages, characters, and art. It checks source anchors and the runtime data before saving a case. Its cache includes the Skill contract revision.

By default the archive saves cases on the local server. Each case belongs to a signed visitor identity. Use `ARCHIVE_DATA_DIR` for a persistent directory outside the checkout if needed. The original MySQL implementation is selected when the database connection variables are configured. Database credentials are only required for the MySQL mode.

## Verification

```bash
node scripts/archive-play-smoke.mjs http://127.0.0.1:3000
node scripts/archive-generation-smoke.mjs
```

The play test checks the original pages, shipped English case data, and all featured ending branches. The generation test uses a local model fixture to verify all eight Skill-guided stages, source quotes, the generated visual novel opening, visitor isolation, and deletion.

## Frontend theme and languages

Story Sources searches for readable works. Wikisource results need a literary classification on the work or parent chapter, or a match in the curated catalog. Gutenberg results need literary subject metadata and a plain-text edition. Genre searches such as “mystery” and “悬疑” use the matching catalog and, where available, Gutenberg subject search. The original source remains available when a reader opens a result.

Every archive page loads the shared Casefile theme and has an English / Chinese language selector. Explicit preferences are shared with the Next workshop through `casefile-lang`. The three featured cases have unmodified Chinese locale variants copied from the original project. Story-source results now support section selection, source preview, adaptation preview and generation directly from the home page.

See [frontend polish and verification](frontend-polish.md) for the content boundary, file provenance, browser checks and remaining environment constraints.
