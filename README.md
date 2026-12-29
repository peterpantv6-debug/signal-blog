# Signal blog (Next.js)

An experiment in letting AI build and maintain a real blog. Signal is a Next.js site built from a Figma design, with posts edited in Keystatic and AI agents doing most of the coding and upkeep.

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
| `/topics` | Every topic with its latest three stories |
| `/topics/<topic>` | All the stories on one topic |
| `/stories/<slug>` | Signal / article detail, one page per post in `content/posts` |

## Structure

- `app/(site)/layout.tsx`: shared nav and footer, plus a skip-to-content link for keyboard users; loads Inter with `next/font`.
- `app/globals.css`: all styles (plain CSS, no Tailwind).
- `components/Illustrations.tsx`: the editorial illustrations, redrawn as SVG from the Figma layers.
- `components/StoryGrid.tsx`: topic filters (client component).
- `components/ArticleToc.tsx`, `CopyLinkButton.tsx`, `Newsletter.tsx`: small client components.
- `components/FeatureArt.tsx`: the picture in the large featured blocks.
- `content/posts/*.mdoc`: the posts. Each file's name is its URL slug; frontmatter holds the card details and the body is Markdown.
- `lib/posts.ts`: reads and renders the published posts at build time (drafts are left out). `lib/stories.ts`: the story type and topic list. Topic tags for the filters were assigned by hand because the design doesn't define them.

- `app/sitemap.ts`, `app/robots.ts`, `app/icon.svg` and the `opengraph-image.tsx` files: the sitemap, robots.txt, favicon and link preview pictures. `lib/site.ts` holds the site's address and name.
- `app/feed.xml/route.ts`: the RSS feed at `/feed.xml`, with the 20 newest published posts in full. Feed readers find it from any page of the site.

### Newsletter

The newsletter signup is hidden for now, because it isn't connected to a mailing-list service and would save nothing. To bring it back, connect the form's `onSubmit` in `components/Newsletter.tsx` to your service, render `<Newsletter />` after `{children}` in `app/(site)/layout.tsx`, and add a Subscribe link to `components/Nav.tsx`.

## Editing posts

Posts are edited in Keystatic at `/keystatic` (for example `https://signal-blog.vercel.app/keystatic`). You sign in with GitHub, and each save is a commit to this repo. A save on `main` redeploys the live site in a minute or two.

### Drafts, featured posts, dates and cover images

- **Draft:** a ticked Draft box keeps a post off the live site: no card, no page, not in the sitemap. New posts start as drafts, so untick Draft when a post is ready to publish.
- **Featured:** tick this to put a post at the top of the home page, labeled "Featured essay" (the newest, if several are ticked). With none ticked, the newest post leads. The home page then shows the latest 4 posts and loads more as you scroll. `/stories` always features the newest post. **Feature blurb** is the line under the title in those blocks; the summary is used if it's empty. Drafts are never shown.
- **Scheduling:** to publish a post later, untick Draft and set **Published date** to a future day. It stays hidden until that day (UTC) and then appears on its own within about an hour, with no new deploy.
- **Dates:** **Published date** shows on the post, its card and the large blocks (as "DEC 18, 2026"), and stories are listed newest first by it. When you revise a published post, set **Updated date** and the post shows "UPDATED" with that day.
- **Cover image:** optional. It shows on the post's card and at the top of the post, and is saved in `public/images/posts/`. Without one, the card uses its drawn illustration, or a default picture for the post's topic.

### One-time setup: the Keystatic GitHub App

Keystatic needs a GitHub App to sign you in and commit for you. Create it once:

1. On your computer, check out this repo, run `npm install`, then `npm run dev`.
2. Open http://127.0.0.1:3000/keystatic and start the GitHub setup. Enter `https://signal-blog.vercel.app` as the deployed app URL, leave the organization blank, click **Create GitHub App** and confirm on GitHub.
3. Install the app on the **signal-blog** repository when GitHub asks. Keystatic saves 4 keys to a `.env` file, which git ignores.
4. In Vercel, open signal-blog, then Settings, then Environment Variables. Add the 4 values from `.env` for Production and Preview, then redeploy.

Never commit `.env` or paste its keys into chat or an issue.

To edit without GitHub on your own computer, put `NEXT_PUBLIC_KEYSTATIC_STORAGE=local` in `.env.local` and run `npm run dev`. Saves then write straight into `content/posts/`.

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
