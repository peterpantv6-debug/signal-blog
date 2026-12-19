"use client";

import { useEffect, useState } from "react";

// Opens the phone's own share sheet. Only shown in browsers that have one
// (most phones, some desktop browsers); elsewhere the other share links are enough.
export default function NativeShareButton({ title }: { title: string }) {
  const [canShare, setCanShare] = useState(false);

  useEffect(() => setCanShare(typeof navigator.share === "function"), []);

  if (!canShare) return null;

  async function share() {
    try {
      await navigator.share({ title, url: window.location.href });
    } catch {
      // Closing the share sheet throws too; there is nothing to do either way.
    }
  }

  return (
    <button type="button" onClick={share}>
      {"More  ↗"}
    </button>
  );
}
