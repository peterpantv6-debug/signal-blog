import { getSearchIndex } from "@/lib/posts";

// Served at /search-index.json: every published post with its text, for the search page.
// The browser loads it once, when the search page opens, and searches it locally, so
// search needs no server or outside service. Drafts and scheduled posts are left out.
// Rebuilt on each deploy and at most once an hour after, like the sitemap and feed.
export const dynamic = "force-static";
export const revalidate = 3600;

export async function GET() {
  return Response.json(await getSearchIndex());
}
