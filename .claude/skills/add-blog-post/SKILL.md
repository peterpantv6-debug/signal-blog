---
name: add-blog-post
description: Add or edit a Signal blog post. Use when asked to write, add, publish or change a post, story or article on the signal-blog site.
---

# Add a blog post to Signal

Posts live in one place: `content/posts/`. The site builds the cards and each `/stories/<slug>` page from those files. The person usually edits posts themselves in Keystatic at `/keystatic`; use this skill when they ask you to write or add one in code.

## Steps

1. **Pick a slug** from the title: lowercase, words joined by hyphens, no trailing punctuation (for example `going-offline`). Check `content/posts/` so it isn't taken.

2. **Create `content/posts/<slug>.mdoc`** with this frontmatter, then the body in Markdown below the closing `---`:

   ```
   ---
   title: <Title, ending with a period like the others>
   summary: <one line shown on cards>
   category: <UPPERCASE label, e.g. PERSPECTIVES>
   topic: <ai | digital | creativity>
   minutes: <reading time, whole number>
   publishedDate: <YYYY-MM-DD>
   ---
   <body>
   ```

   Estimate `minutes` as word count / 230, rounded up, at least 1.

3. **Illustration.** Cards look up art by slug in `CARD_ART` in `components/Illustrations.tsx`. A new slug has no art, so the card shows an empty frame. Either reuse an existing illustration for that slug or tell the person the card needs one, and ask which they want.

4. **A new topic** must be added to the `Topic` type and `TOPICS` in `lib/stories.ts` and to the `topic` select in `keystatic.config.ts`.

5. **Check it.** Run `npm run build`. Then run `npm run dev` and look at `/stories`, the topic filter for the post's topic, and `/stories/<slug>`.

6. **Ship on a branch** (`post/<slug>`) and open a PR so Vercel makes a preview. Don't push to `main` unless the person asks, because it deploys live.

## Notes

- The first paragraph of the body renders as the large lede, and each `##` heading is listed under "On this page".
- Posts are ordered by `publishedDate`, oldest first.
