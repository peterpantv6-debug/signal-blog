# AGENTS.md

Instructions for any AI coding agent (Claude Code, Codex, Cursor, Copilot and others) working in this repo.

## What this is

Signal is a small editorial blog built from the "Simple Blog" Figma design. Next.js 16 (App Router), React 19, TypeScript (strict), plain CSS. Keystatic is installed as the CMS for posts.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000, Keystatic admin at /keystatic
npm run build    # type-checks and builds; run this before every commit
```

There are no tests and no lint script. `npm run build` is the check: it must pass before you commit.

## Deploys: read this first

The repo is linked to Vercel. **Every push to `main` deploys to the live site.**

- Never push to `main` unless the person explicitly asks for it.
- Do work on a branch (`feat/...`, `fix/...`, `docs/...`) and open a pull request. Vercel builds a preview URL for each PR.
- Never commit `.env*` files or secrets.

## Layout

| Path | What it holds |
| --- | --- |
| `app/(site)/` | Public pages, sharing one layout (nav, newsletter, footer, Inter font) |
| `app/(site)/stories/human-side-of-ai/page.tsx` | The only full article; its body is hard-coded JSX |
| `app/keystatic/` | Keystatic admin UI, with its own root layout (no site chrome) |
| `app/api/keystatic/` | Keystatic API route, built lazily on first request |
| `app/globals.css` | All styles. Plain CSS, no Tailwind, no CSS modules |
| `components/` | Shared components. Client components start with `"use client"` |
| `components/Illustrations.tsx` | Editorial art as inline SVG, redrawn from Figma. `CARD_ART` is keyed by story id |
| `lib/stories.ts` | Story data that the pages actually render |
| `content/posts/*.mdoc` | Keystatic posts (Markdoc with YAML frontmatter) |
| `keystatic.config.ts` | Keystatic schema and storage mode |

## Current state and gotchas

- **The pages do not read from Keystatic yet.** They render `lib/stories.ts`. Posts live in two places, so a new or edited post must be changed in both `content/posts/` and `lib/stories.ts` until the pages are wired to the Keystatic reader.
- Every story card links to the one article (`ARTICLE_HREF`), because the design only has one article page.
- Keystatic is in **local** storage mode: saves in `/keystatic` write files in this repo, so they only work under `npm run dev`. GitHub mode was tried and reverted because the GitHub App isn't set up yet. Don't switch `storage` to `github` unless asked.
- `next.config.ts` allows `127.0.0.1` as a dev origin for Keystatic's GitHub sign-in. Leave it.
- Topic tags (`ai`, `digital`, `creativity`) aren't in the Figma file. They're defined in both `lib/stories.ts` (`Topic`, `TOPICS`) and `keystatic.config.ts`; keep the two in sync.

## Code style

- Server components by default. Add `"use client"` only for state, effects or browser APIs, and keep those components small.
- Import with the `@/` alias (`@/components/...`, `@/lib/...`).
- Style with class names in `app/globals.css`. Reuse the existing classes (`wrap`, `eyebrow`, `card`, `arrow-link` and so on) before adding new ones. No inline style objects, no new CSS frameworks.
- Match the Figma design. Don't restyle or "improve" layouts unless asked.
- Don't add dependencies without saying why in the PR.
- Set page titles through the `metadata` export; the layout applies the `%s — Signal` template.

## Commits and PRs

- Short imperative commit subjects ("Add post page", "Fix nav on mobile").
- One topic per PR. Say what changed, how you checked it (`npm run build`, pages you opened), and link the Vercel preview when it's ready.
