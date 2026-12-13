# Signal blog (Next.js)

A Next.js (App Router, TypeScript) version of the **Simple Blog** Figma design: home, story index and article pages.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build && npm start   # production
```

## Routes

| Route | Figma frame |
| --- | --- |
| `/` | Signal / technology journal |
| `/stories` | Signal / story index |
| `/stories/human-side-of-ai` | Signal / article detail |

## Structure

- `app/layout.tsx`: shared nav, newsletter and footer; loads Inter with `next/font`.
- `app/globals.css`: all styles (plain CSS, no Tailwind).
- `components/Illustrations.tsx`: the editorial illustrations, redrawn as SVG from the Figma layers.
- `components/StoryGrid.tsx`: topic filters (client component).
- `components/ArticleToc.tsx`, `CopyLinkButton.tsx`, `Newsletter.tsx`: small client components.
- `lib/stories.ts`: story data. Topic tags for the filters were assigned by hand because the design doesn't define them.

The newsletter form only shows a thank-you message. Hook it up to your mailing-list provider in `components/Newsletter.tsx`.

## Deploy

The repo is linked to Vercel, so every push to `main` deploys automatically.
