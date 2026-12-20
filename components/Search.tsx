"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { searchPosts, type SearchEntry } from "@/lib/search";
import StoryCard from "./StoryCard";

// The search box and its results. The query is kept in the address (/search?q=ai), so a
// search can be linked to and survives a reload. The index is fetched once, then every
// keystroke searches it in the browser.
export default function Search() {
  const pathname = usePathname();
  const params = useSearchParams();
  const query = params.get("q") ?? "";
  const [entries, setEntries] = useState<SearchEntry[] | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let live = true;
    fetch("/search-index.json")
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error(String(res.status)))))
      .then((data: SearchEntry[]) => live && setEntries(data))
      .catch(() => live && setFailed(true));
    return () => {
      live = false;
    };
  }, []);

  function change(next: string) {
    const search = new URLSearchParams(params.toString());
    if (next) search.set("q", next);
    else search.delete("q");
    const qs = search.toString();
    // Next.js keeps useSearchParams in step with history.replaceState, without a page reload.
    window.history.replaceState(null, "", `${pathname}${qs ? `?${qs}` : ""}`);
  }

  const results = entries && query.trim() ? searchPosts(entries, query) : [];

  return (
    <section className="latest">
      <div className="wrap">
        {/* Without JavaScript the form still submits to /search?q=..., so the address is right. */}
        <form className="search-form" role="search" action="/search" onSubmit={(e) => e.preventDefault()}>
          <label className="eyebrow" htmlFor="search-input">SEARCH STORIES</label>
          <input
            id="search-input"
            className="search-input"
            type="search"
            name="q"
            value={query}
            onChange={(e) => change(e.target.value)}
            placeholder="Try “loneliness” or “curiosity”"
            autoComplete="off"
            autoFocus
          />
        </form>

        {query.trim() && (
          <div className="section-head">
            <h2>Results</h2>
            <p className="eyebrow" aria-live="polite">
              {entries ? `${String(results.length).padStart(2, "0")}   /   “${query.trim().toUpperCase()}”` : "LOADING…"}
            </p>
          </div>
        )}

        {failed && <p>Search couldn’t load. Try reloading the page.</p>}

        {entries && query.trim() && results.length === 0 && (
          <p>
            No stories match that yet.{" "}
            <Link className="arrow-link" href="/stories">{"Browse all stories  ↗"}</Link>
          </p>
        )}

        {results.length > 0 && (
          <div className="cards">
            {results.map((s) => (
              <StoryCard key={s.slug} story={s} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
