# Tech stack and conventions

- Next.js 16 (App Router, Turbopack), React 19, TypeScript strict, Tailwind CSS v4 (`@theme` tokens
  in `src/app/globals.css`), zod 4. No other runtime dependencies.
- Route params are async in Next 16: `{ params }: { params: Promise<{ id: string }> }` then `await params`.
- LLM: any OpenAI-compatible `/chat/completions` endpoint configured by `LLM_BASE_URL`,
  `LLM_API_KEY`, `LLM_MODEL` (see `.env.local.example`). No key means mock mode.
- Content sources live in `src/lib/sources/`; every network call has a timeout
  (`SOURCE_TIMEOUT_MS`), a 10-minute memory cache and a circuit breaker, and never throws to callers.
- API errors return `{ error, code }` with stable snake_case codes; the client throws `ApiError`.
- UI strings go through the i18n dictionaries in `src/lib/i18n/dictionaries/` (`en` is the source of
  truth; `zh` must have the same shape).
- Design tokens: ink surfaces (`ink-*`), `paper` evidence cards, `lamp` amber accent, `crimson`,
  `teal`; helper classes `.panel`, `.evidence`, `.kicker`, `.stamp`, `.btn-primary`, `.btn-ghost`, `.field`.
- Artwork is static WebP in `public/art/`, produced from raw PNGs by `node scripts/optimize-art.mjs`.
  Components always render a gradient/SVG fallback so missing art never breaks layout.
- Comments in English.

## Commands
- `npm run dev` — local dev server (run manually)
- `npx tsc --noEmit` and `npm run lint` — must pass before finishing a task
- `npm run build` then `npx next start -p 3100` and `node scripts/smoke-test.mjs http://localhost:3100`
- `node scripts/backend-test.mjs` — offline unit checks for sources, fixtures and the engine
