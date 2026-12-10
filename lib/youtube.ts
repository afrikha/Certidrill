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

/** The player's address once clicked: it starts playing, and suggests at the end only videos of the same channel. */
export const playUrl = (id: string) => `${embedUrl(id)}?autoplay=1&rel=0`;

/** The thumbnail as Certidrill serves it, so that showing it calls no one else. */
export const thumbnailPath = (id: string) => `/api/video-thumbnails/${id}`;

/** The thumbnail on YouTube: fetched by Certidrill's server, and named in the structured data. */
export const youTubeThumbnailUrl = (id: string, size: "hqdefault" | "maxresdefault" = "hqdefault") => `https://i.ytimg.com/vi/${id}/${size}.jpg`;

const ENTITIES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };

/** An attribute value as the rendering wrote it, read back as text. */
function unescapeAttribute(value: string): string {
  return value.replaceAll(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (entity: string, ref: string) => {
    if (ref.startsWith("#x") || ref.startsWith("#X")) return String.fromCodePoint(Number.parseInt(ref.slice(2), 16));
    if (ref.startsWith("#")) return String.fromCodePoint(Number.parseInt(ref.slice(1), 10));
    return ENTITIES[ref.toLowerCase()] ?? entity;
  });
}

/**
 * The players of a rendered post, in order and once each video: the
 * data-video and data-title attributes of their links (lib/markdown.ts
 * videoPlayer), and whether that title is the link's text (`named`) or the
 * fallback of a bare address (data-untitled). Only a real <a> tag counts: the rendering writes "<" in text
 * and code as "&#x3C;", and a quote in an attribute as "&#x22;", so a text
 * that reads data-video="…" is no player.
 */
export function videoPlayers(html: string): { id: string; title: string; named: boolean }[] {
  const players = new Map<string, { id: string; title: string; named: boolean }>();
  for (const [, id, title, untitled] of html.matchAll(/<a [^>]*?\bdata-video="([A-Za-z0-9_-]{11})" data-title="([^"]*)"( data-untitled="")?/g)) {
    if (id && !players.has(id)) players.set(id, { id, title: unescapeAttribute(title ?? ""), named: !untitled });
  }
  return [...players.values()];
}
