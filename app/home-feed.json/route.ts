import { getAllStories } from "@/lib/posts";
import { homeStories } from "@/lib/stories";

// Served at /home-feed.json: card data for every published post, in home page order.
// components/HomeFeed.tsx loads it once, when the reader nears the end of the first posts.
// Drafts and scheduled posts are left out. Rebuilt on each deploy and at most once an hour after.
export const dynamic = "force-static";
export const revalidate = 3600;

export async function GET() {
  return Response.json(homeStories(await getAllStories()).ordered);
}
