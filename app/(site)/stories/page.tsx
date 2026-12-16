import type { Metadata } from "next";
import Link from "next/link";
import { AiIllustration } from "@/components/Illustrations";
import StoryGrid from "@/components/StoryGrid";
import { getAllStories } from "@/lib/posts";
import { storyHref } from "@/lib/stories";

export const metadata: Metadata = { title: "All stories" };

export default async function StoriesPage() {
  return (
    <>
      <section className="index-head">
        <div className="wrap">
          <p className="eyebrow">{"THE SIGNAL JOURNAL   /   ALL STORIES"}</p>
          <h1>Ideas worth thinking about.</h1>
          <p>Essays and observations on technology, creativity, and a more human digital world.</p>
        </div>
      </section>

      <section className="featured">
        <div className="wrap">
          <div className="illo"><AiIllustration /></div>
          <div className="featured-copy">
            <p className="eyebrow">{"FEATURED STORY   /   PERSPECTIVES"}</p>
            <h2>The human side of artificial intelligence.</h2>
            <p>Beyond the hype and the headlines, what does it mean to build, create, and think alongside AI?</p>
            <div className="meta"><span>6 MIN READ</span></div>
            <Link className="btn btn-lime" href={storyHref("human-side-of-ai")}>{"Read the story  ↗"}</Link>
          </div>
        </div>
      </section>

      <section className="latest" id="latest">
        <div className="wrap">
          <StoryGrid stories={await getAllStories()} />
        </div>
      </section>
    </>
  );
}
