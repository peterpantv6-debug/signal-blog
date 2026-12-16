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
  /** The "Featured" box in Keystatic. No longer picks the large blocks: the newest posts do. */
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

/**
 * Posts for the large featured blocks: every published post, newest first, so the newest post
 * is always the featured story. The home page uses the first two, the stories page the first one.
 */
export const featuredStories = (stories: Story[]) =>
  [...stories].sort((a, b) => b.publishedDate.localeCompare(a.publishedDate) || a.slug.localeCompare(b.slug));
