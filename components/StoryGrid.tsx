"use client";

import { useState } from "react";
import { STORIES, TOPICS, type Topic } from "@/lib/stories";
import StoryCard from "./StoryCard";

export default function StoryGrid() {
  const [filter, setFilter] = useState<Topic | "all">("all");
  const shown = STORIES.filter((s) => filter === "all" || s.topic === filter);
  const label = filter === "all" ? "ALL STORIES" : TOPICS.find((t) => t.key === filter)!.label.toUpperCase();

  return (
    <>
      <div className="section-head">
        <h2>Latest stories</h2>
        <p className="eyebrow">{`${label}   /   ${String(shown.length).padStart(2, "0")}`}</p>
      </div>
      <div className="filters" role="group" aria-label="Filter by topic">
        {TOPICS.map((t) => (
          <button key={t.key} className="filter" aria-pressed={filter === t.key} onClick={() => setFilter(t.key)}>
            {t.label}
          </button>
        ))}
      </div>
      <div className="cards">
        {shown.map((s) => (
          <StoryCard key={s.id} story={s} />
        ))}
      </div>
    </>
  );
}
