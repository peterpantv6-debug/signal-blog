// Shared story types and topic list. Safe to import from client components.
// The posts themselves live in content/posts and are read by lib/posts.ts (server only).

export type Topic = "ai" | "digital" | "creativity";

export type Story = {
  slug: string;
  topic: Topic;
  category: string;
  minutes: number;
  title: string;
  summary: string;
  publishedDate: string;
  /** Path to the cover picture in public/, or null to use the drawn card art. */
  coverImage: string | null;
  /** Ticked "Featured" in Keystatic: shown in the large blocks on the home and stories pages. */
  featured: boolean;
  /** Text for the large featured block; falls back to the summary. */
  featureText: string;
};

// Topic tags are not in the Figma file; they were assigned so the filters do something.
// Keep this list in sync with the topic select in keystatic.config.ts.
export const TOPICS: { key: Topic | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "ai", label: "Artificial intelligence" },
  { key: "digital", label: "Digital life" },
  { key: "creativity", label: "Creativity" },
];

export const topicLabel = (topic: Topic) => TOPICS.find((t) => t.key === topic)?.label ?? topic;

export const storyHref = (slug: string) => `/stories/${slug}`;

/** Featured posts, newest first. The home page uses the first two, the stories page the first one. */
export const featuredStories = (stories: Story[]) =>
  stories.filter((s) => s.featured).sort((a, b) => b.publishedDate.localeCompare(a.publishedDate) || a.slug.localeCompare(b.slug));
