import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Page not found" };

// Shown for a post that doesn't exist (or is a draft) and, through
// app/(site)/[...missing], for any other address the site doesn't have.
export default function NotFound() {
  return (
    <section className="index-head not-found">
      <div className="wrap">
        <p className="eyebrow">{"ERROR 404   /   PAGE NOT FOUND"}</p>
        <h1>This page is off the grid.</h1>
        <p>The link may be old, or the story may have moved. Try the full list of stories instead.</p>
        <div className="not-found-links">
          <Link className="btn btn-lime" href="/stories">{"Browse all stories  ↗"}</Link>
          <Link className="arrow-link" href="/">{"Back to home  ↗"}</Link>
        </div>
      </div>
    </section>
  );
}
