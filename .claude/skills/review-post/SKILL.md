---
name: review-post
description: Review a Signal blog post before its pull request opens. Use when asked to review, check or proofread a post, and as the last step of add-blog-post.
---

# Review a Signal post

Check one post in `content/posts/<slug>.mdoc` (or every post changed on the branch: `git diff --name-only origin/main -- content/posts`). Report what you find as a short list, grouped as **Must fix** and **Worth a look**. Fix only what is clearly wrong (a typo in the frontmatter, a broken internal link); ask the person before changing their words.

## 1. Frontmatter

Compare with `keystatic.config.ts`, which is the schema.

- `title`: present, ends with a period like the other posts.
- `draft`: `true` keeps the post off the site. Say which it is, so the person knows whether merging publishes it.
- `summary`: one line, about 160 characters or fewer (it sits on cards).
- `category`: UPPERCASE, like `PERSPECTIVES`.
- `topic`: one of the keys in `TOPICS` in `lib/stories.ts` (`ai`, `digital`, `creativity` today).
- `publishedDate`: `YYYY-MM-DD` and a real date. A date in the future means the post waits until that day (see AGENTS.md). Say so.
- `updatedDate`: only on a revised post, `YYYY-MM-DD`, later than `publishedDate`.
- `minutes`: normally absent (worked out from the word count). If set, compare with the word count / 230, rounded up, and flag it if it is off by more than 1.
- `author`: optional; check the spelling of the name if present.
- `coverImage`: if set, the file exists under `public/images/posts/`.
- The file name is the slug: lowercase words joined by hyphens, no trailing punctuation, not already used.

## 2. Body

- The first paragraph is the lede (shown large): it should read as an opening, not a heading or a list.
- Sections use `##` headings (they fill "On this page"). No `#` heading in the body: the title is the page's only `h1`.
- Links: internal links point to pages that exist (`/stories/<slug>` for a slug in `content/posts/` that isn't a draft, `/stories`, `/`). External links start with `https://`. No `href="#"` or empty links. If the network allows it, open each external link once and report any that fail.
- Images: every `![alt](src)` has alt text that says what the picture shows (empty only for pure decoration). Local `src` files exist under `public/`.
- Spelling and grammar: report clear mistakes; leave style choices alone.

## 3. Build

Run `npm run build`. It must pass. Then, if you can, run `npm run dev` and open `/stories/<slug>` (for a draft, untick it only locally and don't commit that).

## Report

End with one line: ready to open the PR, or what must be fixed first.
