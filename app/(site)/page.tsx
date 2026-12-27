import Link from "next/link";
import type { Metadata } from "next";
import FeatureArt from "@/components/FeatureArt";
import { HomeHeroIllustration } from "@/components/Illustrations";
import { getAllStories } from "@/lib/posts";
import { FEED_TYPES, SITE_TAGLINE } from "@/lib/site";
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
  // The newest published post leads the page in the top section, and the next two fill the
  // large blocks below it, so a new post is featured as soon as it is published and none shows
  // twice. With no posts the top section falls back to the site's own intro; with fewer posts
  // the empty blocks are left out.
  const [first, second, third] = featuredStories(await getAllStories());

  return (
    <>
      <section className="hero">
        <div className="wrap">
          {first ? (
            <div className="hero-copy">
              <p className="eyebrow">{`${SITE_TAGLINE.toUpperCase()}   /   FEATURED ESSAY`}</p>
              <h1 className="hero-title"><Link href={storyHref(first.slug)}>{first.title}</Link></h1>
              <p>{first.featureText}</p>
              <div className="meta">
                <strong>{first.category}</strong><i>•</i>
                {formatDate(first.publishedDate) && (
                  <>
                    <span><time dateTime={first.publishedDate}>{formatDate(first.publishedDate)}</time></span><i>•</i>
                  </>
                )}
                <span>{`${first.minutes} MIN READ`}</span>
              </div>
              <div className="hero-actions">
                <Link className="btn btn-lime" href={storyHref(first.slug)}>{"Read the story  ↗"}</Link>
                <Link className="arrow-link" href="/stories">{"Explore the journal  ↗"}</Link>
              </div>
            </div>
          ) : (
            <div className="hero-copy">
              <p className="eyebrow">{"THE FUTURE, EXPLAINED   /   01"}</p>
              <h1>{`${SITE_TAGLINE}.`}</h1>
              <p>Thoughtful stories on technology, creativity, and the ideas shaping how we live next.</p>
              <Link className="btn btn-lime" href="/stories">{"Explore the journal  ↗"}</Link>
            </div>
          )}
          <div className="illo">
            {first ? <FeatureArt story={first} fallback="ai" width={658} height={500} /> : <HomeHeroIllustration />}
          </div>
        </div>
      </section>

      {second && (
        <section className="feature dark">
          <div className="wrap">
            <div className="illo"><FeatureArt story={second} fallback="ai" width={560} height={410} /></div>
            <FeatureCopy story={second} eyebrow={"02   /   IDEAS IN PRACTICE"} />
          </div>
        </section>
      )}

      {third && (
        <section className="feature light">
          <div className="wrap">
            <FeatureCopy story={third} eyebrow={"03   /   THE BIGGER PICTURE"} />
            <div className="illo"><FeatureArt story={third} fallback="future" width={634} height={410} /></div>
          </div>
        </section>
      )}
    </>
  );
}
