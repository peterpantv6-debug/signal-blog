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
  /** Day the post went out, as YYYY-MM-DD ("" if the post has none). */
  publishedDate: string;
  /** Day the post was last revised, as YYYY-MM-DD, or "" if it never was. */
  updatedDate: string;
  /** Path to the cover picture in public/, or null to use the drawn card art. */
  coverImage: string | null;
  /** The "Featured" box in Keystatic. A featured post goes first on the home page, labeled "FEATURED ESSAY". */
  featured: boolean;
  /** Text for the large featured block; falls back to the summary. */
  featureText: string;
};

// Topic tags are not in the Figma file; they were assigned so the filters do something.
// keystatic.config.ts builds its topic select from this list, so add or rename topics here only.
export const TOPICS: { key: Topic | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "ai", label: "Artificial intelligence" },
  { key: "digital", label: "Digital life" },
  { key: "creativity", label: "Creativity" },
];

/** Topic choices for the Keystatic select (every topic, without "All"). */
export const TOPIC_OPTIONS = TOPICS.filter((t) => t.key !== "all").map((t) => ({ label: t.label, value: t.key as Topic }));

export const topicLabel = (topic: Topic) => TOPICS.find((t) => t.key === topic)?.label ?? topic;

/** Every topic key, in the order of TOPICS. */
export const TOPIC_KEYS = TOPIC_OPTIONS.map((t) => t.value);

export const isTopic = (value: string): value is Topic => (TOPIC_KEYS as string[]).includes(value);

/** Heading and description for each topic page (/topics/<topic>), also used for its metadata. */
export const TOPIC_PAGES: Record<Topic, { heading: string; description: string }> = {
  ai: {
    heading: "Thinking with machines.",
    description: "Essays on artificial intelligence: what it is good for, where it falls short, and how to keep the human part.",
  },
  digital: {
    heading: "Living well online.",
    description: "Stories about screens, attention and the small habits that make digital life feel more human.",
  },
  creativity: {
    heading: "Where ideas come from.",
    description: "Notes on curiosity, craft and making things, with and without new tools.",
  },
};

export const topicHref = (topic: Topic) => `/topics/${topic}`;

export const storyHref = (slug: string) => `/stories/${slug}`;

/**
 * Every published post, newest first. The stories page features the first one; the home page puts
 * a post with the Featured box ticked ahead of them (homeStories, below).
 */
export const featuredStories = (stories: Story[]) =>
  [...stories].sort((a, b) => b.publishedDate.localeCompare(a.publishedDate) || a.slug.localeCompare(b.slug));

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/**
 * A post date in the site's uppercase style: "2026-12-18" becomes "DEC 18, 2026".
 * It reads the date as plain text, with no time zone, so the build and the browser always
 * show the same day. Returns "" for a missing or malformed date.
 */
export function formatDate(date: string): string {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(date);
  if (!match) return "";
  const [, year, month, day] = match;
  const name = MONTHS[Number(month) - 1];
  return name ? `${name} ${Number(day)}, ${year}` : "";
}

/** The revision date, only when it is a real date later than the published date. */
export const revisedDate = (story: Pick<Story, "publishedDate" | "updatedDate">) =>
  formatDate(story.updatedDate) && story.updatedDate > story.publishedDate ? story.updatedDate : "";

/** How many posts follow the feature post on the home page at first, and how many each scroll adds. */
export const HOME_BATCH = 4;

/** With more posts than this, the home page stops loading by itself after HOME_AUTO_BATCHES batches
 *  and shows a "Load more" button, so readers can still reach the footer. */
export const HOME_AUTO_LIMIT = 40;
export const HOME_AUTO_BATCHES = 3;

/**
 * The home page order: the post with the Featured box ticked (the newest, if several are), then the
 * rest, newest first. With none ticked, the newest post leads. Used by the home page and by
 * /home-feed.json, so both always agree.
 */
export function homeStories(stories: Story[]): { featured: Story | undefined; ordered: Story[] } {
  const sorted = featuredStories(stories);
  const featured = sorted.find((story) => story.featured);
  return { featured, ordered: featured ? [featured, ...sorted.filter((story) => story !== featured)] : sorted };
}
