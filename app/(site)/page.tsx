import Link from "next/link";
import type { Metadata } from "next";
import FeatureArt from "@/components/FeatureArt";
import { HomeHeroIllustration } from "@/components/Illustrations";
import { getAllStories } from "@/lib/posts";
import { FEED_TYPES, SITE_TAGLINE } from "@/lib/site";
import { featuredStories, formatDate, storyHref, topicLabel, type Story } from "@/lib/stories";

export const metadata: Metadata = { alternates: { canonical: "/", types: FEED_TYPES } };

function FeatureCopy({ story, eyebrow }: { story: Story; eyebrow: string }) {
  return (
    <div className="feature-copy">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{story.title}</h2>
      <p>{story.featureText}</p>
      <div className="meta">
        <strong>{story.category}</strong><i>•</i>
        {formatDate(story.publishedDate) && (
          <>
            <span><time dateTime={story.publishedDate}>{formatDate(story.publishedDate)}</time></span><i>•</i>
          </>
        )}
        <span>{`${story.minutes} MIN READ`}</span>
      </div>
      <Link className="arrow-link" href={storyHref(story.slug)}>{"Read the story  ↗"}</Link>
    </div>
  );
}

export default async function HomePage() {
  // Every published post, newest first, each in the same large block (dark and light in turn).
  // A post with the Featured box ticked goes first instead, labeled "FEATURED ESSAY"; if several
  // are ticked, the newest of them. The first block carries the winter snow (.home-lead).
  const stories = featuredStories(await getAllStories());
  const featured = stories.find((story) => story.featured);
  const ordered = featured ? [featured, ...stories.filter((story) => story !== featured)] : stories;

  if (ordered.length === 0) {
    return (
      <section className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <p className="eyebrow">{"THE FUTURE, EXPLAINED   /   01"}</p>
            <h1>{`${SITE_TAGLINE}.`}</h1>
            <p>Thoughtful stories on technology, creativity, and the ideas shaping how we live next.</p>
            <Link className="btn btn-lime" href="/stories">{"Explore the journal  ↗"}</Link>
          </div>
          <div className="illo"><HomeHeroIllustration /></div>
        </div>
      </section>
    );
  }

  return (
    <>
      <h1 className="visually-hidden">{`Signal: ${SITE_TAGLINE}`}</h1>
      {ordered.map((story, i) => {
        const dark = i % 2 === 0;
        const eyebrow =
          story === featured ? "FEATURED ESSAY" : `${String(featured ? i : i + 1).padStart(2, "0")}   /   ${topicLabel(story.topic).toUpperCase()}`;
        const art = dark
          ? <div className="illo"><FeatureArt story={story} fallback="ai" width={560} height={410} /></div>
          : <div className="illo"><FeatureArt story={story} fallback="future" width={634} height={410} /></div>;
        return (
          <section key={story.slug} className={`feature ${dark ? "dark" : "light"}${i === 0 ? " home-lead" : ""}`}>
            <div className="wrap">
              {dark && art}
              <FeatureCopy story={story} eyebrow={eyebrow} />
              {!dark && art}
            </div>
          </section>
        );
      })}
    </>
  );
}
