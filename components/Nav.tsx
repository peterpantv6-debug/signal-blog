"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { BRAND_MARK } from "@/lib/theme";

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
          <Link href="/stories" aria-current={onStories ? "page" : undefined}>Stories</Link>
          <Link href="/stories#latest" aria-current={onTopics ? "page" : undefined}>Topics</Link>
          <Link href="/search" aria-current={pathname === "/search" ? "page" : undefined}>Search</Link>
        </nav>
      </div>
    </header>
  );
}
