---
name: add-blog-post
description: Add or edit a Signal blog post. Use when asked to write, add, publish or change a post, story or article on the signal-blog site.
---

# Add a blog post to Signal

The pages don't read from Keystatic yet, so a post must be added in two places. Both must agree.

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

3. **Add the story to `STORIES` in `lib/stories.ts`** with the next free `id` and the same slug, topic, category, minutes, title and summary.

4. **Illustration.** Cards look up art by id in `CARD_ART` in `components/Illustrations.tsx`. A new id has no art, so the card shows an empty frame. Either reuse an existing illustration for that id or tell the person the card needs one, and ask which they want.

5. **A new topic** must be added to the `Topic` type and `TOPICS` in `lib/stories.ts` and to the `topic` select in `keystatic.config.ts`.

6. **Check it.** Run `npm run build`. Then run `npm run dev` and look at `/` and `/stories`, including the topic filter for the post's topic.

7. **Ship on a branch** (`post/<slug>`) and open a PR so Vercel makes a preview. Don't push to `main` unless the person asks, because it deploys live.

## Notes

- Card links all go to the one article page for now (`ARTICLE_HREF`). The post body in the `.mdoc` file isn't shown on the site until a dynamic `stories/[slug]` route exists. Say so when you add a post.
- Once the pages read from Keystatic, steps 3 and 5's `lib/stories.ts` edits go away. Update this skill then.
