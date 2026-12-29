"use client";

import { Suspense } from "react";
import { usePathname, useSearchParams } from "next/navigation";
import { TOPICS, type Story, type Topic } from "@/lib/stories";
import StoryCard from "./StoryCard";

type Filter = Topic | "all";

const isFilter = (value: string | null): value is Filter => TOPICS.some((t) => t.key === value);

function Grid({ stories, filter, onPick }: { stories: Story[]; filter: Filter; onPick?: (f: Filter) => void }) {
  const shown = stories.filter((s) => filter === "all" || s.topic === filter);
  const label = filter === "all" ? "ALL STORIES" : (TOPICS.find((t) => t.key === filter)?.label ?? filter).toUpperCase();

  return (
    <>
      <div className="section-head">
        <h2>Latest stories</h2>
        <p className="eyebrow">{`${label}   /   ${String(shown.length).padStart(2, "0")}`}</p>
      </div>
      <div className="filters" role="group" aria-label="Filter by topic">
        {TOPICS.map((t) => (
          <button key={t.key} type="button" className="filter" aria-pressed={filter === t.key} onClick={() => onPick?.(t.key)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="cards">
        {shown.map((s) => (
          <StoryCard key={s.slug} story={s} />
        ))}
      </div>
    </>
  );
}

// The chosen topic lives in the address (/stories?topic=ai), so a topic can be linked to,
// shared and bookmarked, and Back/Forward and reloads keep it.
function TopicGrid({ stories }: { stories: Story[] }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const topic = params.get("topic");
  const filter: Filter = isFilter(topic) ? topic : "all";

  function pick(next: Filter) {
    const query = new URLSearchParams(params.toString());
    if (next === "all") query.delete("topic");
    else query.set("topic", next);
    const search = query.toString();
    // Next.js keeps useSearchParams in step with history.replaceState, without a page reload.
    window.history.replaceState(null, "", `${pathname}${search ? `?${search}` : ""}${window.location.hash}`);
  }

  return <Grid stories={stories} filter={filter} onPick={pick} />;
}

export default function StoryGrid({ stories }: { stories: Story[] }) {
  // The page is prebuilt, so the server renders every story; the browser then applies ?topic=.
  return (
    <Suspense fallback={<Grid stories={stories} filter="all" />}>
      <TopicGrid stories={stories} />
    </Suspense>
  );
}
