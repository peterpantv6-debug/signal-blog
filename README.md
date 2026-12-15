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
| `/stories/<slug>` | Signal / article detail, one page per post in `content/posts` |

## Structure

- `app/layout.tsx`: shared nav, newsletter and footer; loads Inter with `next/font`.
- `app/globals.css`: all styles (plain CSS, no Tailwind).
- `components/Illustrations.tsx`: the editorial illustrations, redrawn as SVG from the Figma layers.
- `components/StoryGrid.tsx`: topic filters (client component).
- `components/ArticleToc.tsx`, `CopyLinkButton.tsx`, `Newsletter.tsx`: small client components.
- `content/posts/*.mdoc`: the posts. Each file's name is its URL slug; frontmatter holds the card details and the body is Markdown.
- `lib/posts.ts`: reads and renders the posts at build time. `lib/stories.ts`: the story type and topic list. Topic tags for the filters were assigned by hand because the design doesn't define them.

The newsletter form only shows a thank-you message. Hook it up to your mailing-list provider in `components/Newsletter.tsx`.

## Working with AI coding agents

The repo includes instruction files that coding agents read automatically:

| File | Read by | What it's for |
| --- | --- | --- |
| `AGENTS.md` | Codex, Cursor, Copilot, Claude Code (through `CLAUDE.md`) and other agents | The shared rules: commands, project layout, current state, code style, and the warning that pushing to `main` deploys live |
| `CLAUDE.md` | Claude Code | Starts with `@AGENTS.md` to pull in the shared rules, then adds Claude-specific notes. Keep shared rules in `AGENTS.md` so they're written once |
| `.claude/skills/<name>/SKILL.md` | Claude Code | Skills: step-by-step procedures Claude loads when a task matches the skill's `description`. Add a new skill as a new folder |

Current skills:

- `add-blog-post`: adds a post to `content/posts/` and ships it on a branch.

Personal, uncommitted settings go in `.claude/settings.local.json` or `CLAUDE.local.md`. Both are in `.gitignore`.

When the project changes, update `AGENTS.md` and the skill so agents don't follow stale steps.

## Deploy

The repo is linked to Vercel, so every push to `main` deploys automatically.
