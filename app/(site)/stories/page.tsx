import type { Metadata } from "next";
import Link from "next/link";
import FeatureArt from "@/components/FeatureArt";
import StoryGrid from "@/components/StoryGrid";
import { getAllStories } from "@/lib/posts";
import { featuredStories, storyHref } from "@/lib/stories";

export const metadata: Metadata = { title: "All stories", alternates: { canonical: "/stories" } };

export default async function StoriesPage() {
  const stories = await getAllStories();
  // The newest published post with "Featured" ticked in Keystatic, if any.
  const [featured] = featuredStories(stories);

  return (
    <>
      <section className="index-head">
        <div className="wrap">
          <p className="eyebrow">{"THE SIGNAL JOURNAL   /   ALL STORIES"}</p>
          <h1>Ideas worth thinking about.</h1>
          <p>Essays and observations on technology, creativity, and a more human digital world.</p>
        </div>
      </section>

      {featured && (
        <section className="featured">
          <div className="wrap">
            <div className="illo"><FeatureArt story={featured} fallback="ai" width={588} height={430} /></div>
            <div className="featured-copy">
              <p className="eyebrow">{`FEATURED STORY   /   ${featured.category}`}</p>
              <h2>{featured.title}</h2>
              <p>{featured.featureText}</p>
              <div className="meta"><span>{`${featured.minutes} MIN READ`}</span></div>
              <Link className="btn btn-lime" href={storyHref(featured.slug)}>{"Read the story  ↗"}</Link>
            </div>
          </div>
        </section>
      )}

      <section className="latest" id="latest">
        <div className="wrap">
          <StoryGrid stories={stories} />
        </div>
      </section>
    </>
  );
}
