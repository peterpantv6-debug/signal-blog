import type { Metadata } from "next";
import StoryGrid from "@/components/StoryGrid";
import { getAllStories } from "@/lib/posts";
import { FEED_TYPES } from "@/lib/site";

const title = "Topics";
const description = "Browse every Signal story by topic.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/topics", types: FEED_TYPES },
  openGraph: { title, description, url: "/topics" },
};

// The same filters and story list as /stories, on a page of their own.
export default async function TopicsPage() {
  // Newest first, like the story index.
  const stories = await getAllStories();

  return (
    <>
      <section className="index-head">
        <div className="wrap">
          <p className="eyebrow">{"THE SIGNAL JOURNAL   /   TOPICS"}</p>
          <h1>Follow your curiosity.</h1>
          <p>Pick a topic to see the stories on it.</p>
        </div>
      </section>

      <section className="latest">
        <div className="wrap">
          <StoryGrid stories={stories} />
        </div>
      </section>
    </>
  );
}
