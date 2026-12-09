"use client";

import { useEffect } from "react";
import { embedUrl, VIDEO_ID } from "@/lib/youtube";

/** What the YouTube player may use, as YouTube's own embed code allows it. */
const ALLOW = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";

/**
 * Starts the YouTube players rendered on the server (lib/markdown.ts): a click
 * on a thumbnail replaces it with the player, from youtube-nocookie.com, which
 * starts playing. Nothing is asked of YouTube before that click. Without
 * script, or with a modifier key, the link opens the video on YouTube.
 */
export function VideoPlayers() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.<HTMLAnchorElement>("a[data-video]");
      const id = link?.dataset.video;
      if (!link || !id || !VIDEO_ID.test(id)) return;
      event.preventDefault();
      const frame = document.createElement("iframe");
      frame.src = `${embedUrl(id)}?autoplay=1`;
      frame.title = link.dataset.title ?? "";
      frame.setAttribute("allow", ALLOW);
      frame.setAttribute("allowfullscreen", "");
      frame.setAttribute("loading", "lazy");
      // YouTube's player needs to know which site embeds it.
      frame.setAttribute("referrerpolicy", "strict-origin-when-cross-origin");
      frame.className = "video-frame";
      link.replaceWith(frame);
      frame.focus();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);
  return null;
}
