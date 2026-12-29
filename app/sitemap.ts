import type { MetadataRoute } from "next";
import { getAllStories } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";
import { TOPIC_KEYS, storyHref, topicHref } from "@/lib/stories";

// Served at /sitemap.xml. Lists the home page, the story index, the Topics page, each topic's page and every published
// post (drafts and scheduled posts are left out by getAllStories). Rebuilt on each
// deploy and at most once an hour after, so scheduled posts join it on their day.
export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const stories = await getAllStories();
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/stories`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/topics`, changeFrequency: "weekly", priority: 0.8 },
    ...TOPIC_KEYS.map((topic) => ({
      url: `${SITE_URL}${topicHref(topic)}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...stories.map((s) => ({
      url: `${SITE_URL}${storyHref(s.slug)}`,
      lastModified: s.updatedDate || s.publishedDate || undefined,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
