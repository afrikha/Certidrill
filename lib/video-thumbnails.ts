import "server-only";
import { logError } from "@/lib/log";
import { VIDEO_ID, youTubeThumbnailUrl } from "@/lib/youtube";

/**
 * YouTube thumbnails as Certidrill serves them to blog readers
 * (app/api/video-thumbnails/[id]/route.ts): the server fetches them from
 * i.ytimg.com, so that a reader's browser calls YouTube only when they start a
 * video. Kept in memory, a bounded number of them; a failure is not kept.
 */
const MAX_ENTRIES = 200;
const MAX_BYTES = 512 * 1024;
const TIMEOUT_MS = 5_000;

export interface Thumbnail {
  body: ArrayBuffer;
  type: string;
}

const cache = new Map<string, Promise<Thumbnail | null>>();

async function download(id: string): Promise<Thumbnail | null> {
  const res = await fetch(youTubeThumbnailUrl(id), { signal: AbortSignal.timeout(TIMEOUT_MS), redirect: "error", cache: "no-store" });
  // An unknown video: YouTube answers 404 with a placeholder.
  if (!res.ok) return null;
  const type = res.headers.get("content-type") ?? "";
  if (!/^image\/(jpeg|png|webp)$/.test(type)) return null;
  const body = await res.arrayBuffer();
  return body.byteLength > 0 && body.byteLength <= MAX_BYTES ? { body, type } : null;
}

/** The thumbnail of a video, or null for an invalid id, an unknown video or a failure. */
export function videoThumbnail(id: string): Promise<Thumbnail | null> {
  if (!VIDEO_ID.test(id)) return Promise.resolve(null);
  const hit = cache.get(id);
  if (hit) return hit;
  const thumbnail = download(id).catch((err: unknown) => {
    logError("blog.video_thumbnail", err, { id });
    return null;
  });
  // Only thumbnails are kept: an unknown video or a failure is asked again next time.
  void thumbnail.then((t) => {
    if (!t) cache.delete(id);
  });
  cache.set(id, thumbnail);
  if (cache.size > MAX_ENTRIES) cache.delete(cache.keys().next().value!);
  return thumbnail;
}

/** For the tests: forgets every thumbnail. */
export function clearVideoThumbnails(): void {
  cache.clear();
}
