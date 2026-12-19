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
   draft: <true to keep it hidden, false to publish>
   featured: false
   summary: <one line shown on cards>
   category: <UPPERCASE label, e.g. PERSPECTIVES>
   topic: <ai | digital | creativity>
   publishedDate: <YYYY-MM-DD>
   ---
   <body>
   ```

   Leave out `minutes`: the reading time is worked out from the word count (230 words a minute). Add `minutes: <whole number>` only if the person wants a different figure. Add `author: <Name>` only when the person names an author; without it the byline is "BY SIGNAL".

   Leave out `coverImage`. It's set when the person uploads a cover in Keystatic, which saves the file under `public/images/posts/`.

3. **Picture.** A cover image wins if there is one. Otherwise the card uses `CARD_ART[slug]` in `components/Illustrations.tsx`, and a new slug falls back to the default picture for its topic, so nothing is blank. Ask the person if they'd like a cover or drawn art of its own.

4. **A new topic** must be added to the `Topic` type and `TOPICS` in `lib/stories.ts`. The `topic` select in `keystatic.config.ts` is built from that list.

5. **Review it** with the `review-post` skill and fix what it finds.

6. **Check it.** Run `npm run build`. Then run `npm run dev` and look at `/stories`, the topic filter for the post's topic, and `/stories/<slug>`.

7. **Ship on a branch** (`post/<slug>`) and open a PR so Vercel makes a preview. Don't push to `main` unless the person asks, because it deploys live.

## Notes

- The first paragraph of the body renders as the large lede, and each `##` heading is listed under "On this page".
- Posts are listed newest first by `publishedDate`, and the date shows on the card and the post. Add `updatedDate: <YYYY-MM-DD>` only when revising a published post.
- The newest published posts fill the large blocks automatically (two on the home page, one on `/stories`); `featured` is no longer used. An optional `featureText` gives those blocks a longer line than the summary.
