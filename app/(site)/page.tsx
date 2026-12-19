import Link from "next/link";
import type { Metadata } from "next";
import FeatureArt from "@/components/FeatureArt";
import { HomeHeroIllustration } from "@/components/Illustrations";
import { getAllStories } from "@/lib/posts";
import { FEED_TYPES } from "@/lib/site";
import { featuredStories, formatDate, storyHref, type Story } from "@/lib/stories";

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
  // The two large blocks show the two newest published posts, so a new post is featured
  // as soon as it is published. With fewer posts, the empty blocks are left out.
  const [first, second] = featuredStories(await getAllStories());

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <p className="eyebrow">{"THE FUTURE, EXPLAINED   /   01"}</p>
            <h1>Making sense of a world in beta.</h1>
            <p>Thoughtful stories on technology, creativity, and the ideas shaping how we live next.</p>
            {first && (
              <div className="meta">
                <strong><Link href={storyHref(first.slug)}>FEATURED ESSAY</Link></strong><i>•</i><span>{`${first.minutes} MIN READ`}</span>
              </div>
            )}
            <Link className="btn btn-lime" href="/stories">{"Explore the journal  ↗"}</Link>
          </div>
          <div className="illo"><HomeHeroIllustration /></div>
        </div>
      </section>

      {first && (
        <section className="feature dark">
          <div className="wrap">
            <div className="illo"><FeatureArt story={first} fallback="ai" width={560} height={410} /></div>
            <FeatureCopy story={first} eyebrow={"02   /   IDEAS IN PRACTICE"} />
          </div>
        </section>
      )}

      {second && (
        <section className="feature light">
          <div className="wrap">
            <FeatureCopy story={second} eyebrow={"03   /   THE BIGGER PICTURE"} />
            <div className="illo"><FeatureArt story={second} fallback="future" width={634} height={410} /></div>
          </div>
        </section>
      )}
    </>
  );
}
