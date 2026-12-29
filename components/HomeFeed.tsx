"use client";

import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import FeatureBlock from "./FeatureBlock";
import { HOME_AUTO_BATCHES, HOME_AUTO_LIMIT, HOME_BATCH, type Story } from "@/lib/stories";

type Feed = { stories: Story[]; count: number };

// Kept while the reader moves around the site, so Back returns to the same place on the page.
// Only written in the browser, after a load.
let saved: Feed | null = null;

type Props = {
  /** Slugs of the posts the server already rendered above, in order. */
  shown: string[];
  hasFeatured: boolean;
};

/** The posts after the last one on screen. It goes by slug, not position, because the page and
 *  the feed rebuild at different times and one can briefly be newer than the other. */
function olderStories(stories: Story[], shown: string[]) {
  const last = stories.findIndex((story) => story.slug === shown[shown.length - 1]);
  return stories.slice(last + 1).filter((story) => !shown.includes(story.slug));
}

// The rest of the home page: adds HOME_BATCH older posts each time the reader nears the end.
export default function HomeFeed({ shown, hasFeatured }: Props) {
  const [feed, setFeed] = useState<Feed | null>(() => saved);
  const [failed, setFailed] = useState(false);
  const busy = useRef(false);
  const end = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const focusFrom = useRef<number | null>(null);

  const older = feed ? olderStories(feed.stories, shown) : [];
  const visible = older.slice(0, feed?.count ?? 0);
  const done = feed !== null && visible.length >= older.length;
  const byButton =
    !done && shown.length + older.length > HOME_AUTO_LIMIT && visible.length >= HOME_BATCH * HOME_AUTO_BATCHES;
  const auto = !done && !byButton && !failed;

  const loadMore = useCallback(async () => {
    if (busy.current) return;
    busy.current = true;
    setFailed(false);
    try {
      let stories = saved?.stories;
      if (!stories) {
        const response = await fetch("/home-feed.json");
        if (!response.ok) throw new Error(`home-feed.json: ${response.status}`);
        stories = (await response.json()) as Story[];
      }
      saved = { stories, count: (saved?.count ?? 0) + HOME_BATCH };
      setFeed(saved);
    } catch {
      setFailed(true);
    } finally {
      busy.current = false;
    }
  }, []);

  // Watch the end of the list. The observer is made again after each batch, so it also fires
  // when the end is still close by (a tall screen).
  useEffect(() => {
    if (!auto || !end.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) void loadMore();
      },
      { rootMargin: "800px 0px" },
    );
    observer.observe(end.current);
    return () => observer.disconnect();
  }, [auto, loadMore, visible.length]);

  // After a button press, move keyboard focus to the first new story.
  useEffect(() => {
    if (focusFrom.current === null || visible.length <= focusFrom.current) return;
    list.current?.querySelectorAll<HTMLAnchorElement>(".arrow-link")[focusFrom.current]?.focus({ preventScroll: true });
    focusFrom.current = null;
  }, [visible.length]);

  function press() {
    focusFrom.current = visible.length;
    void loadMore();
  }

  return (
    <>
      <div ref={list}>
        {visible.map((story, i) => (
          <FeatureBlock key={story.slug} story={story} index={shown.length + i} hasFeatured={hasFeatured} />
        ))}
      </div>
      <div ref={end} className="wrap home-more">
        <p className="visually-hidden" role="status">
          {visible.length > 0 && `Showing ${shown.length + visible.length} of ${shown.length + older.length} stories`}
        </p>
        {failed && <p role="alert">More stories didn’t load.</p>}
        {(failed || byButton) && (
          <button type="button" className="btn btn-dark" onClick={press}>{failed ? "Try again" : "Load more"}</button>
        )}
        <Link className="arrow-link" href="/stories">{"Browse all stories  ↗"}</Link>
      </div>
    </>
  );
}
