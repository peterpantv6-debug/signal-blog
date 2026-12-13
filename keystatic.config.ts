import { config, collection, fields } from "@keystatic/core";

// GitHub mode: you sign in with GitHub and every save is committed to the repo,
// which triggers a Vercel deploy. Needs the GitHub App env vars
// (KEYSTATIC_GITHUB_CLIENT_ID, KEYSTATIC_GITHUB_CLIENT_SECRET, KEYSTATIC_SECRET,
// NEXT_PUBLIC_KEYSTATIC_GITHUB_APP_SLUG) locally in .env and in Vercel.
export default config({
  storage: { kind: "github", repo: "peterpantv6-debug/signal-blog" },
  ui: { brand: { name: "Signal" } },
  collections: {
    posts: collection({
      label: "Posts",
      slugField: "title",
      path: "content/posts/*",
      format: { contentField: "content" },
      entryLayout: "content",
      columns: ["category", "minutes"],
      schema: {
        title: fields.slug({ name: { label: "Title" } }),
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
        content: fields.markdoc({ label: "Content" }),
      },
    }),
  },
});
