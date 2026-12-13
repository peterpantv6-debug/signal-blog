import { config, collection, fields } from "@keystatic/core";

// Local mode: edits are written straight to files in this repo (for `npm run dev`).
// For editing on the live Vercel site, switch to
//   storage: { kind: "github", repo: "peterpantv6-debug/signal-blog" }
// which signs you in with GitHub and commits each save.
export default config({
  storage: { kind: "local" },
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
