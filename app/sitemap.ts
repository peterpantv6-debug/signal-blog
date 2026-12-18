import type { MetadataRoute } from "next";
import { getAllStories } from "@/lib/posts";
import { SITE_URL } from "@/lib/site";
import { storyHref } from "@/lib/stories";

// Served at /sitemap.xml. Lists the home page, the story index and every published
// post (drafts are left out by getAllStories). Rebuilt on each deploy.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const stories = await getAllStories();
  return [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/stories`, changeFrequency: "weekly", priority: 0.8 },
    ...stories.map((s) => ({
      url: `${SITE_URL}${storyHref(s.slug)}`,
      lastModified: s.updatedDate || s.publishedDate || undefined,
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
