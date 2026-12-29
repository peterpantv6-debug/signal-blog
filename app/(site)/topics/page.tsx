import type { Metadata } from "next";
import Link from "next/link";
import StoryCard from "@/components/StoryCard";
import { getAllStories } from "@/lib/posts";
import { FEED_TYPES } from "@/lib/site";
import { TOPIC_KEYS, TOPIC_PAGES, topicHref, topicLabel } from "@/lib/stories";

const title = "Topics";
const description = "Browse Signal by subject: the latest stories on each topic, and a page for every one.";

/** How many of a topic's newest stories show here; its own page lists them all. */
const PER_TOPIC = 3;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/topics", types: FEED_TYPES },
  openGraph: { title, description, url: "/topics" },
};

export default async function TopicsPage() {
  // Newest first, like the story index. A topic with no published stories is left out until it has one.
  const all = await getAllStories();
  const topics = TOPIC_KEYS.map((key) => ({ key, stories: all.filter((s) => s.topic === key) })).filter(
    (topic) => topic.stories.length > 0,
  );

  return (
    <>
      <section className="index-head">
        <div className="wrap">
          <p className="eyebrow">{"THE SIGNAL JOURNAL   /   TOPICS"}</p>
          <h1>Follow your curiosity.</h1>
          <p>Pick a subject and see the latest stories on it.</p>
        </div>
      </section>

      <section className="latest">
        <div className="wrap topic-list">
          {topics.map(({ key, stories }) => (
            <section key={key} className="topic-group" aria-labelledby={`topic-${key}`}>
              <div className="section-head">
                <h2 id={`topic-${key}`}><Link href={topicHref(key)}>{topicLabel(key)}</Link></h2>
                <p className="eyebrow">{`STORIES   /   ${String(stories.length).padStart(2, "0")}`}</p>
              </div>
              <p className="topic-intro">{TOPIC_PAGES[key].description}</p>
              <div className="cards">
                {stories.slice(0, PER_TOPIC).map((s) => (
                  <StoryCard key={s.slug} story={s} />
                ))}
              </div>
              <Link className="arrow-link" href={topicHref(key)}>{`See all in ${topicLabel(key)}  ↗`}</Link>
            </section>
          ))}
          {topics.length === 0 && <p>No stories yet. Please check back soon.</p>}
        </div>
      </section>
    </>
  );
}
