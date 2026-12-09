/**
 * YouTube videos in blog posts: a paragraph holding nothing but a link to a
 * video becomes a player (lib/markdown.ts, components/blog/video-players.tsx).
 * Nothing reaches YouTube before the reader clicks: the thumbnail is served by
 * Certidrill (app/api/video-thumbnails/[id]/route.ts), and the player, from
 * youtube-nocookie.com, is only added on click.
 */

/** A YouTube video id: 11 characters among letters, digits, "_" and "-". */
export const VIDEO_ID = /^[A-Za-z0-9_-]{11}$/;

const HOSTS = new Set(["youtube.com", "www.youtube.com", "m.youtube.com"]);

/**
 * The id of the video a link leads to: youtube.com/watch?v=ID,
 * youtube.com/shorts/ID or youtu.be/ID, over HTTP(S); null for anything else,
 * an invalid id included.
 */
export function youTubeVideoId(href: string): string | null {
  let url: URL;
  try {
    url = new URL(href);
  } catch {
    return null;
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") return null;
  let id: string | null = null;
  if (url.hostname === "youtu.be") id = url.pathname.slice(1);
  else if (HOSTS.has(url.hostname)) {
    if (url.pathname === "/watch") id = url.searchParams.get("v");
    else if (url.pathname.startsWith("/shorts/")) id = url.pathname.slice("/shorts/".length).replace(/\/$/, "");
  }
  return id !== null && VIDEO_ID.test(id) ? id : null;
}

/** Where the video is watched on YouTube: the player's link without script. */
export const watchUrl = (id: string) => `https://www.youtube.com/watch?v=${id}`;

/** The player, loaded on click only. */
export const embedUrl = (id: string) => `https://www.youtube-nocookie.com/embed/${id}`;

/** The thumbnail as Certidrill serves it, so that showing it calls no one else. */
export const thumbnailPath = (id: string) => `/api/video-thumbnails/${id}`;

/** The thumbnail on YouTube: fetched by Certidrill's server, and named in the structured data. */
export const youTubeThumbnailUrl = (id: string) => `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;

/**
 * The video ids of a rendered post, in order and once each: the data-video
 * attribute of its players' links. Only a real <a> tag counts: the rendering
 * writes "<" in text and code as "&#x3C;", and a quote in an attribute as
 * "&#x22;", so a text that reads data-video="…" is no player.
 */
export function videoIds(html: string): string[] {
  return [...new Set([...html.matchAll(/<a [^>]*?\bdata-video="([A-Za-z0-9_-]{11})"/g)].map((m) => m[1] ?? ""))].filter(Boolean);
}
