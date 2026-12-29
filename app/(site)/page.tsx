import Link from "next/link";
import type { Metadata } from "next";
import { HomeHeroIllustration } from "@/components/Illustrations";
import { getAllStories } from "@/lib/posts";
import { FEED_TYPES, SITE_TAGLINE } from "@/lib/site";
import { HOME_BATCH, homeStories } from "@/lib/stories";
import FeatureBlock from "@/components/FeatureBlock";
import HomeFeed from "@/components/HomeFeed";

export const metadata: Metadata = { alternates: { canonical: "/", types: FEED_TYPES } };

export default async function HomePage() {
  // The feature post, then the latest HOME_BATCH posts, each in the same large block. HomeFeed adds
  // the older ones as the reader scrolls. The first block carries the winter snow (.home-lead).
  const { featured, ordered } = homeStories(await getAllStories());
  const first = ordered.slice(0, 1 + HOME_BATCH);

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
      {first.map((story, i) => (
        <FeatureBlock key={story.slug} story={story} index={i} hasFeatured={Boolean(featured)} />
      ))}
      {ordered.length > first.length && <HomeFeed shown={first.map((s) => s.slug)} hasFeatured={Boolean(featured)} />}
    </>
  );
}
