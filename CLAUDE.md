@AGENTS.md

## Claude Code notes

- The shared project rules are in AGENTS.md (imported above). This file only adds Claude-specific notes.
- Pushing to `main` deploys to production on Vercel. Ask before any push to `main`, even a one-line fix. Branches and PRs are fine without asking.
- After changing code, run `npm run build` and fix any type errors before you say you're done.
- To check a page visually, run `npm run dev` and open it, comparing against the Figma frames listed in README.md.
- For new posts, use the `add-blog-post` skill in `.claude/skills/`.
- For building a new site from a Figma design, use my personal `figma-to-nextjs-deploy` skill. It isn't for changes to this repo.
