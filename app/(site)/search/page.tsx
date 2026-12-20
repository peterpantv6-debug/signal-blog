import type { Metadata } from "next";
import { Suspense } from "react";
import Search from "@/components/Search";
import { FEED_TYPES } from "@/lib/site";

export const metadata: Metadata = {
  title: "Search",
  description: "Search every Signal story by title, topic or words in the article.",
  alternates: { canonical: "/search", types: FEED_TYPES },
};

export default function SearchPage() {
  return (
    <>
      <section className="index-head">
        <div className="wrap">
          <p className="eyebrow">{"THE SIGNAL JOURNAL   /   SEARCH"}</p>
          <h1>Find a story.</h1>
          <p>Search every story by title, topic or a word from the article.</p>
        </div>
      </section>
      {/* The query lives in the address (/search?q=...), which only the browser can read here. */}
      <Suspense fallback={null}>
        <Search />
      </Suspense>
    </>
  );
}
