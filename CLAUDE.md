# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

Portfolio of Félix Vernin: an Astro 4 site at the root, plus an independent Cloudflare Worker in `chatbot/` that answers recruiters' questions. The two have separate `package.json`, `node_modules`, `wrangler.jsonc` and deployments.

## Commands

Site (repo root):

```bash
npm run dev        # Astro dev server, http://localhost:4321
npm run build      # outputs dist/
npm run preview    # build, then wrangler dev
npm run deploy     # build, then wrangler deploy (production)
```

Chatbot (run from `chatbot/`):

```bash
npm test                              # regenerates the profile, then vitest run
npx vitest run -t "rejects empty"     # single test by name
npx tsc --noEmit                      # type-check
npm run generate-profile              # profil_felix.md -> src/profile.ts
npm run eval                          # checks real answers from a running Worker; uses Workers AI quota
npm run dev                           # copy .dev.vars.example to .dev.vars first
npm run deploy                        # production, separate from the site
```

There is no linter, and the root site has no tests; `npm run build` is its only check.

## Architecture

### Site

- Every page is prerendered. `output: "hybrid"` with the Cloudflare adapter also emits `dist/_worker.js`, which the root `wrangler.jsonc` uses as its entry point, serving `dist` as assets. `public/.assetsignore` keeps the worker files from being served publicly.
- `src/data/site.ts` holds the typed content shared by both languages. Only some fields are bilingual (`descriptionFr`/`descriptionEn`, `abstractFr`/`abstractEn`); projects, education, skills and languages are single strings shown as is on both pages.
- `src/pages/index.astro` (FR) and `src/pages/en/index.astro` (EN) are near-identical copies with hardcoded UI text and duplicated client scripts. Apply any markup or script change to both. Some figures, such as the hero metrics, are also hardcoded there.
- `Base.astro` and `Chatbot.astro` pick the language from the `/en` path prefix. `Header.astro` is not localised: its text is French and its anchors point to the FR page. `stage-iac.astro` (IAC internship case study) exists in French only.
- All styles are in `src/styles.css`, imported by `Base.astro`.
- `site.cvPath` points to the French CV (`CV_Felix_Vernin_FR.pdf`) for both languages. The CV PDF is the source of truth for dates and wording.

### Chatbot

- The browser widget is `src/components/Chatbot.astro`. It posts `{ message, history }` to `${PUBLIC_CHATBOT_API_URL}/chat`. That variable is read from the root `.env` at build time, so changing it requires a rebuild; when empty, the widget shows an "unavailable" state and sends nothing.
- The Worker (`chatbot/src/index.ts`) checks the origin, validates input, applies the rate limit, then calls Workers AI with the system prompt and the full profile injected through `{{PROFILE}}`. There is no retrieval step.
- Request limits exist on both sides: the widget caps messages at 1000 characters and history at 6 alternating messages starting with `user`, and the Worker rejects anything outside its own limits. Keep them in sync.
- `chatbot/profil_felix.md` is the only source for what the bot knows. `chatbot/src/profile.ts` is generated from it but committed: never edit it by hand, and commit both together.
- The chatbot does not read `src/data/site.ts`. A change to Félix's background (experience, project, publication) usually has to be made in both `site.ts` and `profil_felix.md`.
- `AI_MODEL` and `AI_FALLBACK_MODEL` are set in `chatbot/wrangler.jsonc` and repeated in `.dev.vars.example`, the tests, the README and `DEFAULT_MODEL` (`src/index.ts`). The fallback runs on error, empty answer or timeout. Llama models take `max_tokens`; others get `max_completion_tokens` and thinking disabled (`modelInput`).
- Tests mock `env.AI.run`. `wrangler dev` does not: with `CHATBOT_ENABLED=true` it calls the real service and uses Workers AI quota.

### Constraints to preserve

- Never use a wildcard CORS origin; allowed origins come from `ALLOWED_ORIGINS`.
- Never log questions, answers, history or IP addresses, and do not return provider errors to visitors.
- The bot must not invent facts, and the IAC tool must be described as a proof of concept, not a deployed product.
