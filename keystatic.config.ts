import { config, collection, fields } from "@keystatic/core";
import { TOPIC_OPTIONS } from "./lib/stories";

// GitHub mode: you sign in with GitHub at /keystatic, and each save is a commit
// to the repo. A commit to main redeploys the live site. This needs the Keystatic
// GitHub App and its 4 environment variables (see README, "Editing posts").
//
// To edit files on your own computer without GitHub, put
//   NEXT_PUBLIC_KEYSTATIC_STORAGE=local
// in .env.local and run `npm run dev`. Saves then write straight to content/posts.
const storage =
  process.env.NEXT_PUBLIC_KEYSTATIC_STORAGE === "local"
    ? ({ kind: "local" } as const)
    : ({ kind: "github", repo: "peterpantv6-debug/signal-blog" } as const);

export default config({
  storage,
  ui: { brand: { name: "Signal" } },
  collections: {
    posts: collection({
      label: "Posts",
      slugField: "title",
      path: "content/posts/*",
      format: { contentField: "content" },
      entryLayout: "content",
      columns: ["draft", "featured", "category", "publishedDate"],
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
        draft: fields.checkbox({
          label: "Draft",
          description: "Hidden from the live site while ticked. Untick it to publish.",
          defaultValue: true,
        }),
        featured: fields.checkbox({
          label: "Featured",
          description:
            "Puts this post at the very top of the home page, labeled Featured essay. Leave it unticked to list the post by date. If several are ticked, the newest goes first.",
          defaultValue: false,
        }),
        featureText: fields.text({
          label: "Feature blurb",
          description: "Optional. A longer line for the large featured block. The summary is used if this is empty.",
          multiline: true,
        }),
        summary: fields.text({ label: "Summary", description: "One line shown on story cards", multiline: true }),
        category: fields.text({ label: "Category", defaultValue: "PERSPECTIVES" }),
        topic: fields.select({
          label: "Topic",
          // The topics come from TOPICS in lib/stories.ts.
          options: TOPIC_OPTIONS,
          defaultValue: "ai",
        }),
        author: fields.text({
          label: "Author",
          description: "Optional. Shown as \"BY …\" on the post. Leave empty for \"Signal\".",
        }),
        minutes: fields.integer({
          label: "Reading time (minutes)",
          description: "Optional. Leave empty and it is worked out from the word count (230 words a minute).",
          validation: { min: 1 },
        }),
        publishedDate: fields.date({
          label: "Published date",
          description: "Shown on the post and its card. Stories are listed newest first by this date.",
        }),
        updatedDate: fields.date({
          label: "Updated date",
          description: "Optional. Set it when you revise a published post; the post then shows \"Updated\" with this date.",
        }),
        coverImage: fields.image({
          label: "Cover image",
          description: "Optional. Shown on the story card and at the top of the post. Wide pictures work best (about 2:1).",
          directory: "public/images/posts",
          publicPath: "/images/posts/",
        }),
        content: fields.markdoc({ label: "Content" }),
      },
    }),
  },
});
