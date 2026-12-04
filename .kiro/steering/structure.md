# Project structure

```
src/app/
  page.tsx                 landing page
  create/page.tsx          case intake: search or paste -> preview -> compile (SSE progress)
  play/[id]/               investigation UI (PlayClient, NpcDialog, ParagraphViewer, ReportView)
  api/sources/             search + work listing across providers
  api/story/               import, compile (SSE), public spec, runtime actions, report, paragraphs
  api/health/              model mode and source circuit status
src/components/            Brand (logo, mascot), SceneArt (scene backdrops, portraits), LanguageToggle
src/lib/
  llm.ts                   OpenAI-compatible JSON chat client with timeout
  similarity.ts            offline matching (word tokens for Latin, bigrams for CJK)
  sources/                 library | wikisource | gutenberg providers, network cache/breaker
  story/                   schema (zod), types + public projection, prompts, compiler,
                           runtime (pure), npc, deduce, report, spec-store, client wrapper, fixtures
  i18n/                    dictionaries, server locale detection, client provider
public/art/                scene, portrait, hero and mascot artwork (WebP)
scripts/                   smoke-test, backend-test, optimize-art
```

Data flow: `buildDocument` → `compileStory` (analyze → design → compile → validate/repair) →
`saveSpec` → client receives `toPublicSpec` + `initState` → actions post `{ state }` and get the
next state back → `/report` resolves the ending and reveals the truth.
