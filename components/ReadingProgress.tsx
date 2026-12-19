"use client";

import { useEffect, useRef } from "react";

// A thin lime bar along the top of the window that fills as you read the article.
// Decorative only: screen readers skip it.
export default function ReadingProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const article = document.querySelector("article");
    if (!article || !bar.current) return;
    let frame = 0;

    const update = () => {
      frame = 0;
      const { top, height } = article.getBoundingClientRect();
      const distance = height - window.innerHeight;
      const progress = distance > 0 ? Math.min(1, Math.max(0, -top / distance)) : 1;
      bar.current?.style.setProperty("--progress", String(progress));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  return <div ref={bar} className="reading-progress" aria-hidden="true" />;
}
