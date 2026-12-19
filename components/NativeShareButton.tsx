"use client";

import { useSyncExternalStore } from "react";

// Whether the browser has a share sheet. It never changes while the page is open,
// so there is nothing to subscribe to. The server can't know, so it renders nothing.
const noSubscribe = () => () => {};
const browserCanShare = () => typeof navigator.share === "function";
const serverCanShare = () => false;

// Opens the phone's own share sheet. Only shown in browsers that have one
// (most phones, some desktop browsers); elsewhere the other share links are enough.
export default function NativeShareButton({ title }: { title: string }) {
  const canShare = useSyncExternalStore(noSubscribe, browserCanShare, serverCanShare);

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
