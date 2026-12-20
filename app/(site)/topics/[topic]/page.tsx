import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import StoryCard from "@/components/StoryCard";
import { getAllStories } from "@/lib/posts";
import { FEED_TYPES } from "@/lib/site";
import { TOPIC_KEYS, TOPIC_PAGES, isTopic, topicHref, topicLabel } from "@/lib/stories";

type Props = { params: Promise<{ topic: string }> };

// One page per topic in lib/stories.ts, prebuilt. Any other address under /topics is a 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return TOPIC_KEYS.map((topic) => ({ topic }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { topic } = await params;
  if (!isTopic(topic)) return {};
  const title = topicLabel(topic);
  const { description } = TOPIC_PAGES[topic];
  return {
    title,
    description,
    alternates: { canonical: topicHref(topic), types: FEED_TYPES },
    openGraph: { title, description, url: topicHref(topic) },
  };
}

export default async function TopicPage({ params }: Props) {
  const { topic } = await params;
  if (!isTopic(topic)) notFound();
  const { heading, description } = TOPIC_PAGES[topic];
  const label = topicLabel(topic);
  // Newest first, like the story index.
  const stories = (await getAllStories()).filter((s) => s.topic === topic);

  return (
    <>
      <section className="index-head">
        <div className="wrap">
          <p className="eyebrow">{`THE SIGNAL JOURNAL   /   ${label.toUpperCase()}`}</p>
          <h1>{heading}</h1>
          <p>{description}</p>
        </div>
      </section>

      <section className="latest">
        <div className="wrap">
          <div className="section-head">
            <h2>{label}</h2>
            <p className="eyebrow">{`STORIES   /   ${String(stories.length).padStart(2, "0")}`}</p>
          </div>
          <nav className="filters" aria-label="Topics">
            <Link className="filter" href="/stories">All</Link>
            {TOPIC_KEYS.map((key) => (
              <Link key={key} className="filter" href={topicHref(key)} aria-current={key === topic ? "page" : undefined}>
                {topicLabel(key)}
              </Link>
            ))}
          </nav>
          {stories.length > 0 ? (
            <div className="cards">
              {stories.map((s) => (
                <StoryCard key={s.slug} story={s} />
              ))}
            </div>
          ) : (
            <p>No stories on this topic yet. <Link className="arrow-link" href="/stories">{"See all stories  ↗"}</Link></p>
          )}
        </div>
      </section>
    </>
  );
}
