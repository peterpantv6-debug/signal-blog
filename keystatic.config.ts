import { config, collection, fields } from "@keystatic/core";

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
            "Show this post in a large block on the home page and the stories page. The two newest featured posts are used. Drafts are never shown.",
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
          options: [
            { label: "Artificial intelligence", value: "ai" },
            { label: "Digital life", value: "digital" },
            { label: "Creativity", value: "creativity" },
          ],
          defaultValue: "ai",
        }),
        minutes: fields.integer({ label: "Reading time (minutes)", defaultValue: 5 }),
        publishedDate: fields.date({ label: "Published date" }),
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
