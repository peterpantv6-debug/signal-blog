"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND_MARK } from "@/lib/theme";
import StoriesLink from "./StoriesLink";

export default function Nav() {
  const pathname = usePathname();
  const onStories = pathname.startsWith("/stories");
  const onTopics = pathname.startsWith("/topics");

  return (
    <header className="nav">
      <div className="wrap">
        <Link className="brand" href="/" aria-label="Signal home">
          <span className="star" aria-hidden="true">{BRAND_MARK}</span>
          <span className="word">signal</span>
        </Link>
        <nav className="nav-links" aria-label="Primary">
          <StoriesLink to="top" current={onStories}>Stories</StoriesLink>
          <StoriesLink to="topics" current={onTopics}>Topics</StoriesLink>
          <Link href="/search" aria-current={pathname === "/search" ? "page" : undefined}>Search</Link>
        </nav>
      </div>
    </header>
  );
}
