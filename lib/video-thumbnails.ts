import "server-only";
import { logError } from "@/lib/log";
import { VIDEO_ID, youTubeThumbnailUrl } from "@/lib/youtube";

/**
 * YouTube thumbnails as Certidrill serves them to blog readers and on the
 * home page (app/api/video-thumbnails/[id]/route.ts): the server fetches them from
 * i.ytimg.com, so that a reader's browser calls YouTube only when they start a
 * video. Only the videos the requester may see are served (`allowed`, asked
 * on every request, the cached ones included); kept in memory, a bounded
 * number of them and of bytes. A video whose download gave nothing (unknown
 * to YouTube, a failure) is not asked again for a few minutes.
 */
const MAX_ENTRIES = 200;
/** Thumbnails kept in all; an hqdefault.jpg weighs some 20 KB, so this is reached only with unusual images. */
const MAX_TOTAL_BYTES = 16 * 1024 * 1024;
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
/** The size of the thumbnails kept, and their total. */
const sizes = new Map<string, number>();
let totalBytes = 0;
/** Videos whose download gave nothing, until when they are not asked again. */
const misses = new Map<string, number>();

function forget(id: string): void {
  thumbnails.delete(id);
  totalBytes -= sizes.get(id) ?? 0;
  sizes.delete(id);
}

/** Drops the oldest thumbnails past MAX_ENTRIES or MAX_TOTAL_BYTES (the newest is kept). */
function trim(): void {
  while (thumbnails.size > 1 && (thumbnails.size > MAX_ENTRIES || totalBytes > MAX_TOTAL_BYTES)) forget(thumbnails.keys().next().value!);
}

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

/**
 * The thumbnail: YouTube's large one (maxresdefault, 1280 × 720) first when
 * `large`, as not every video has it, then the usual one (hqdefault).
 */
async function download(id: string, large: boolean): Promise<Thumbnail | null> {
  if (large) {
    const big = await fetchImage(youTubeThumbnailUrl(id, "maxresdefault"));
    if (big) return big;
  }
  return fetchImage(youTubeThumbnailUrl(id));
}

async function fetchImage(url: string): Promise<Thumbnail | null> {
  const res = await fetch(url, { signal: AbortSignal.timeout(TIMEOUT_MS), redirect: "manual", cache: "no-store" });
  // An unknown video: YouTube answers 404 with a placeholder. A redirect is not followed: no thumbnail, and no error to log.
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
 * The thumbnail of a video the requester may see (`allowed` tells, without a
 * query for a made-up id: app/api/video-thumbnails/[id]/route.ts), or null for
 * an invalid id, a video they may not see, a video unknown to YouTube or a
 * failure.
 */
export function videoThumbnail(id: string, allowed: (id: string) => Promise<boolean>, now = Date.now(), { large = false }: { large?: boolean } = {}): Promise<Thumbnail | null> {
  if (!VIDEO_ID.test(id)) return Promise.resolve(null);
  return allowed(id).then(
    (ok) => (ok ? cached(id, large, now) : null),
    (err: unknown) => {
      logError("blog.video_thumbnail", err, { id });
      return null;
    },
  );
}

/** The thumbnail from memory, or its download, shared by the requests that ask for it meanwhile. */
function cached(id: string, large: boolean, now: number): Promise<Thumbnail | null> {
  // The large and the usual thumbnail of a video are kept apart.
  const key = large ? `${id}/large` : id;
  const hit = thumbnails.get(key);
  if (hit) return hit;
  if ((misses.get(key) ?? 0) > now) return Promise.resolve(null);
  const thumbnail = download(id, large).catch((err: unknown) => {
    logError("blog.video_thumbnail", err, { id });
    return null;
  });
  // Only thumbnails are kept: a download that gave nothing waits MISS_MS before it is tried again.
  void thumbnail.then((t) => {
    if (thumbnails.get(key) !== thumbnail) return;
    if (!t) {
      thumbnails.delete(key);
      miss(key, now);
      return;
    }
    sizes.set(key, t.body.byteLength);
    totalBytes += t.body.byteLength;
    trim();
  });
  thumbnails.set(key, thumbnail);
  trim();
  return thumbnail;
}

/** For the tests: forgets every thumbnail and every miss. */
export function clearVideoThumbnails(): void {
  thumbnails.clear();
  sizes.clear();
  totalBytes = 0;
  misses.clear();
}
