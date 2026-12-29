# AGENTS.md

Instructions for any AI coding agent (Claude Code, Codex, Cursor, Copilot and others) working in this repo.

## What this is

Signal is a small editorial blog built from the "Simple Blog" Figma design. Next.js 16 (App Router), React 19, TypeScript (strict), plain CSS. Keystatic is installed as the CMS for posts.

## Commands

```bash
npm install
npm run dev      # http://localhost:3000, Keystatic admin at /keystatic
npm run typecheck  # type-check only (tsc --noEmit)
npm run lint     # ESLint (Next.js rules + TypeScript), eslint.config.mjs
npm run build    # type-checks and builds; run this before every commit
npm run test:e2e # Playwright smoke tests against the build (run `npm run build` first)
```

Before you commit, `npm run lint` and `npm run build` must pass; run `npm run test:e2e` too when you change pages, styles or routing. The smoke tests (`tests/smoke.spec.ts`) open home (and its loading on scroll, Back, retry and Load more), stories, the topic filter and its pinned bar, the Stories and Topics links, one story picked from the list, the 404 page, and check that nothing scrolls sideways at 375 px wide, on a desktop and a phone screen. The first time, install the browser with `npx playwright install chromium`. `.github/workflows/build.yml` runs typecheck, lint, build and the smoke tests on pull requests and on pushes to branches other than `main`, and keeps the Playwright report when a test fails.

## Deploys: read this first

The repo is linked to Vercel. **Every push to `main` deploys to the live site.**

- Never push to `main` unless the person explicitly asks for it.
- Do work on a branch (`feat/...`, `fix/...`, `docs/...`) and open a pull request. Vercel builds a preview URL for each PR.
- Never commit `.env*` files or secrets.

## Layout

| Path | What it holds |
| --- | --- |
| `app/(site)/` | Public pages, sharing one layout (skip link, nav, footer, Inter font) |
| `app/(site)/stories/[slug]/page.tsx` | One article page per post, built from `content/posts` at build time, with `BlogPosting` JSON-LD |
| `app/(site)/search/page.tsx` | Search page. `components/Search.tsx` loads `/search-index.json` (`app/search-index.json/route.ts`) once and searches it in the browser; matching is in `lib/search.ts` |
| `app/(site)/topics/[topic]/page.tsx` | One page per topic, listing that topic's posts, prebuilt; other `/topics/...` addresses are a 404 |
| `app/(site)/not-found.tsx` | The site's 404 page. `app/(site)/[...missing]/` sends every unknown address to it (a plain `app/not-found.tsx` can't, because the site and Keystatic each have their own root layout) |
| `app/keystatic/` | Keystatic admin UI, with its own root layout (no site chrome) |
| `app/api/keystatic/` | Keystatic API route, built lazily on first request |
| `app/globals.css` | All styles. Plain CSS, no Tailwind, no CSS modules |
| `components/` | Shared components. Client components start with `"use client"` |
| `components/Illustrations.tsx` | Editorial art as inline SVG, redrawn from Figma. `CARD_ART` is keyed by post slug, `DEFAULT_CARD_ART` by topic |
| `lib/stories.ts` | Shared story type, topic list and URL helper (safe in client components) |
| `lib/posts.ts` | Reads `content/posts` with Keystatic's reader and renders the Markdoc (server only) |
| `content/posts/*.mdoc` | The posts: Markdoc with YAML frontmatter. The file name is the URL slug |
| `keystatic.config.ts` | Keystatic schema and storage mode |

## Current state and gotchas

- **Posts live only in `content/posts/`.** The cards, the story index and each `/stories/<slug>` page are built from those files, so editing a file (by hand, on github.com or in an editor) changes the site on the next deploy. Posts with `draft: true` (the Draft box in Keystatic) are left out of every page and the sitemap; new posts start as drafts. Posts are listed newest first by `publishedDate`, and that date shows on cards, the featured blocks and the article (`formatDate` in `lib/stories.ts`, e.g. "DEC 18, 2026", parsed as plain text so there are no time-zone shifts). An optional `updatedDate` later than `publishedDate` shows as "UPDATED …" on the article and feeds the sitemap and JSON-LD. The first paragraph of a body renders as the large lede and each `##` heading appears in "On this page".
- **Home page:** the feature post, then the latest 4, then 4 more each time the reader nears the end, newest first by `publishedDate` (`homeStories` and `HOME_BATCH` in `lib/stories.ts`). Each is the same large block (`components/FeatureBlock.tsx`), dark and light in turn, numbered with its topic. The server renders the first five; `components/HomeFeed.tsx` loads `/home-feed.json` (`app/home-feed.json/route.ts`) once and reveals the rest, and keeps its place when the reader comes Back. Past 40 posts (`HOME_AUTO_LIMIT`) it stops after 3 automatic batches and shows a "Load more" button, so the footer stays reachable. A post with the Featured box ticked in Keystatic (`featured: true`) goes first instead, labeled "FEATURED ESSAY" (the newest such post if several are ticked), and isn't repeated below; with none ticked, the newest post leads. The first block carries the winter snow and holiday sparkles (`.home-lead`). The page's h1 is screen-reader only; the hand-written intro and drawing show only when there are no published posts. `/stories` features the newest post. The blurb is `featureText`, else `summary`. The picture is the cover image, else a drawing for the topic, else the block's own drawing (`components/FeatureArt.tsx`).
- **Scheduled posts:** a post whose `publishedDate` is in the future stays off every page, the sitemap and the RSS feed until that day (UTC). The site's pages rebuild themselves at most once an hour (`revalidate = 3600` in `app/(site)/layout.tsx`, `app/sitemap.ts` and `app/feed.xml/route.ts`), and `/stories/[slug]` renders slugs it didn't prebuild, so the post appears within an hour of midnight UTC with no deploy. `next.config.ts` ships `content/posts` with the server functions (`outputFileTracingIncludes`) for those rebuilds; keep it.
- The newsletter signup (`components/Newsletter.tsx`) is not rendered: it isn't connected to a mailing-list service. Don't add it back or add links that go nowhere (`href="#"`).
- Vercel Web Analytics and Speed Insights are both in `app/(site)/layout.tsx` (`<Analytics />`, `<SpeedInsights />`). They sit in the site layout, so Keystatic pages aren't counted, and they only send data on Vercel deployments. Speed Insights also has to be turned on in the Vercel project's Speed Insights tab.
- Keyboard focus: a global `:focus-visible` ring in `app/globals.css` (lime on dark sections). Don't set `outline: none` without a visible replacement.
- Card art: a post's optional `coverImage` (saved in `public/images/posts/`) wins; otherwise `CARD_ART[slug]`; otherwise a default picture for its topic (`DEFAULT_CARD_ART`).
- RSS feed: `app/feed.xml/route.ts` serves `/feed.xml` (RSS 2.0, the 20 newest published posts, each with its full article). Every page links to it through `FEED_TYPES` in `lib/site.ts`; a page that sets its own `alternates` (canonical) must repeat `types: FEED_TYPES`, since it replaces the layout's.
- SEO files: `app/sitemap.ts`, `app/robots.ts`, `app/icon.svg`, and `opengraph-image.tsx` in `app/(site)/` and `app/(site)/stories/[slug]/`. `lib/site.ts` gives the site address (Vercel's production domain, or `NEXT_PUBLIC_SITE_URL`).
- Keystatic is in **GitHub** storage mode: people sign in with GitHub at `/keystatic`, and each save is a commit. Saving on `main` redeploys the live site. It needs the Keystatic GitHub App and 4 env vars (`KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET`, `NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG`); without them `/api/keystatic` returns an error but the rest of the site builds and runs. Set `NEXT_PUBLIC_KEYSTATIC_STORAGE=local` in `.env.local` to edit files locally instead.
- `next.config.ts` allows `127.0.0.1` as a dev origin for Keystatic's GitHub sign-in. Leave it.
- Reading time: a post's `minutes` is optional. When it is empty, `lib/posts.ts` works it out from the body (230 words a minute, rounded up). Existing posts keep the figure typed in their file.
- Author: optional `author` on a post shows as "BY <NAME>" on the article and as a `Person` in the JSON-LD; without it the byline is "BY SIGNAL".
- Skills in `.claude/skills/`: `add-blog-post` (write or edit a post) and `review-post` (check a post before its PR).
- Article extras: "Keep exploring" shows up to three posts on the same topic, topped up with the newest others; a lime reading-progress bar runs along the top of the window (`components/ReadingProgress.tsx`); the share row has Copy link, LinkedIn, X, Email and, where the browser has a share sheet (most phones), More (`components/NativeShareButton.tsx`).
- Search (`/search`, linked from the nav) needs no server or outside service: the index is a static JSON file of every published post's card data and plain text, rebuilt with the site, and the query is kept in the address (`/search?q=ai`). Every word must match the start of a word; title hits rank first.
- The topic filter on `/stories` is kept in the address (`/stories?topic=ai`), so topics can be linked to and shared (`components/StoryGrid.tsx`). The topic buttons stay pinned to the top of the screen while the list scrolls (`.topic-bar`), and picking one partway down goes back to the first story. The Stories and Topics links in the nav and footer (`components/StoriesLink.tsx`) scroll the page themselves when the reader is already on `/stories`, because Next.js can skip that scroll. The page is still prebuilt: the server renders every story and the browser applies the topic.
- Topic tags (`ai`, `digital`, `creativity`) aren't in the Figma file. They're defined once in `lib/stories.ts` (`Topic`, `TOPICS`); `keystatic.config.ts` builds its topic select from `TOPIC_OPTIONS`. Each topic also has its own page at `/topics/<topic>` (`app/(site)/topics/[topic]/page.tsx`), with a heading and description from `TOPIC_PAGES`; add an entry there when you add a topic. The topic on an article links to its page.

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
