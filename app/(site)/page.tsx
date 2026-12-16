import Link from "next/link";
import { AiIllustration, FutureIllustration, HomeHeroIllustration } from "@/components/Illustrations";
import type { Metadata } from "next";
import { getAllStories } from "@/lib/posts";
import { storyHref } from "@/lib/stories";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default async function HomePage() {
  // The two feature blocks are design copy that link to these posts.
  // Each block hides while its post is a draft, so it never links to a missing page.
  const published = new Set((await getAllStories()).map((s) => s.slug));

  return (
    <>
      <section className="hero">
        <div className="wrap">
          <div className="hero-copy">
            <p className="eyebrow">{"THE FUTURE, EXPLAINED   /   01"}</p>
            <h1>Making sense of a world in beta.</h1>
            <p>Thoughtful stories on technology, creativity, and the ideas shaping how we live next.</p>
            <div className="meta">
              <strong>FEATURED ESSAY</strong><i>•</i><span>8 MIN READ</span>
            </div>
            <Link className="btn btn-lime" href="/stories">{"Explore the journal  ↗"}</Link>
          </div>
          <div className="illo"><HomeHeroIllustration /></div>
        </div>
      </section>

      {published.has("human-side-of-ai") && (
        <section className="feature dark">
          <div className="wrap">
            <div className="illo"><AiIllustration /></div>
            <div className="feature-copy">
              <p className="eyebrow">{"02   /   IDEAS IN PRACTICE"}</p>
              <h2>The human side of artificial intelligence.</h2>
              <p>Beyond the hype and the headlines, what does it mean to build, create, and think alongside AI?</p>
              <div className="meta">
                <strong>PERSPECTIVES</strong><i>•</i><span>6 MIN READ</span>
              </div>
              <Link className="arrow-link" href={storyHref("human-side-of-ai")}>{"Read the story  ↗"}</Link>
            </div>
          </div>
        </section>
      )}

      {published.has("thoughtful-digital-future") && (
        <section className="feature light">
          <div className="wrap">
            <div className="feature-copy">
              <p className="eyebrow">{"03   /   THE BIGGER PICTURE"}</p>
              <h2>A more thoughtful digital future.</h2>
              <p>From calmer interfaces to better habits, the best technology makes more room for being human.</p>
              <div className="meta">
                <strong>DIGITAL LIFE</strong><i>•</i><span>5 MIN READ</span>
              </div>
              <Link className="arrow-link" href={storyHref("thoughtful-digital-future")}>{"Read the story  ↗"}</Link>
            </div>
            <div className="illo"><FutureIllustration /></div>
          </div>
        </section>
      )}
    </>
  );
}
