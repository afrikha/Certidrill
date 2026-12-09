import "server-only";
import { logError } from "@/lib/log";
import { VIDEO_ID, youTubeThumbnailUrl } from "@/lib/youtube";

/**
 * YouTube thumbnails as Certidrill serves them to blog readers
 * (app/api/video-thumbnails/[id]/route.ts): the server fetches them from
 * i.ytimg.com, so that a reader's browser calls YouTube only when they start a
 * video. Only the videos of the blog's posts are fetched (`known`); kept in
 * memory, a bounded number of them. A video whose download gave nothing
 * (unknown to YouTube, a failure) is not asked again for a few minutes.
 */
const MAX_ENTRIES = 200;
const MAX_MISSES = 1_000;
const MISS_MS = 5 * 60_000;
const MAX_BYTES = 512 * 1024;
const TIMEOUT_MS = 5_000;

export interface Thumbnail {
  body: ArrayBuffer;
  type: string;
}

/** Thumbnails, and downloads in flight. */
const thumbnails = new Map<string, Promise<Thumbnail | null>>();
/** Videos whose download gave nothing, until when they are not asked again. */
const misses = new Map<string, number>();

/** The body, or null past MAX_BYTES: read piece by piece, never more than that kept. */
async function readCapped(res: Response): Promise<ArrayBuffer | null> {
  if (Number(res.headers.get("content-length") ?? 0) > MAX_BYTES || !res.body) return null;
  const reader = res.body.getReader();
  const chunks: Uint8Array[] = [];
  let size = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    size += value.byteLength;
    if (size > MAX_BYTES) {
      await reader.cancel();
      return null;
    }
    chunks.push(value);
  }
  const body = new Uint8Array(size);
  let at = 0;
  for (const chunk of chunks) {
    body.set(chunk, at);
    at += chunk.byteLength;
  }
  return size > 0 ? body.buffer : null;
}

async function download(id: string): Promise<Thumbnail | null> {
  const res = await fetch(youTubeThumbnailUrl(id), { signal: AbortSignal.timeout(TIMEOUT_MS), redirect: "error", cache: "no-store" });
  // An unknown video: YouTube answers 404 with a placeholder.
  const type = res.headers.get("content-type") ?? "";
  if (!res.ok || !/^image\/(jpeg|png|webp)$/.test(type)) {
    await res.body?.cancel();
    return null;
  }
  const body = await readCapped(res);
  return body ? { body, type } : null;
}

function miss(id: string, now: number): null {
  misses.delete(id);
  misses.set(id, now + MISS_MS);
  if (misses.size > MAX_MISSES) misses.delete(misses.keys().next().value!);
  return null;
}

/**
 * The thumbnail of a video of the blog (`known` tells, without a query for a
 * made-up id: lib/blog.ts isBlogVideo), or null for an invalid id, a video in
 * no post, a video unknown to YouTube or a failure.
 */
export function videoThumbnail(id: string, known: (id: string) => Promise<boolean>, now = Date.now()): Promise<Thumbnail | null> {
  if (!VIDEO_ID.test(id)) return Promise.resolve(null);
  const hit = thumbnails.get(id);
  if (hit) return hit;
  if ((misses.get(id) ?? 0) > now) return Promise.resolve(null);
  return known(id).then(
    (ok) => (ok ? fetchOnce(id, now) : null),
    (err: unknown) => {
      logError("blog.video_thumbnail", err, { id });
      return null;
    },
  );
}

/** The download of a video of the blog, shared by the requests that ask for it meanwhile. */
function fetchOnce(id: string, now: number): Promise<Thumbnail | null> {
  const pending = thumbnails.get(id);
  if (pending) return pending;
  const thumbnail = download(id).catch((err: unknown) => {
    logError("blog.video_thumbnail", err, { id });
    return null;
  });
  // Only thumbnails are kept: a download that gave nothing waits MISS_MS before it is tried again.
  void thumbnail.then((t) => {
    if (t) return;
    thumbnails.delete(id);
    miss(id, now);
  });
  thumbnails.set(id, thumbnail);
  if (thumbnails.size > MAX_ENTRIES) thumbnails.delete(thumbnails.keys().next().value!);
  return thumbnail;
}

/** For the tests: forgets every thumbnail and every miss. */
export function clearVideoThumbnails(): void {
  thumbnails.clear();
  misses.clear();
}
