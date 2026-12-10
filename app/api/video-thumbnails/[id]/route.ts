import { auth } from "@/auth";
import { blogVideo } from "@/lib/blog";
import { prisma } from "@/lib/db";
import { videoThumbnail } from "@/lib/video-thumbnails";
import { isHomeVideo } from "@/lib/home-video";

/**
 * GET /api/video-thumbnails/:id — the thumbnail of a YouTube video shown in a
 * blog post (lib/markdown.ts) or on the home page (lib/home-video.ts), served
 * by Certidrill so that the reader's browser calls no one else. Public for the
 * home video, in its large size (shown up to 960 px wide), and for the videos
 * of the posts readers can see; a video found only in drafts or posts not yet
 * out is served to an admin alone (the back-office preview), and kept out of
 * shared caches.
 */
export async function GET(_request: Request, { params }: Readonly<{ params: Promise<{ id: string }> }>) {
  const { id } = await params;
  let draft = false;
  const home = isHomeVideo(id);
  const thumbnail = await videoThumbnail(
    id,
    async (v) => {
      if (home) return true;
      const kind = await blogVideo(prisma, v);
      if (kind !== "draft") return kind === "published";
      draft = true;
      return (await auth())?.user?.role === "admin";
    },
    Date.now(),
    { large: home },
  );
  // A 404 is not kept: a video just added to a post gets its thumbnail at once (the list is read again within 30 s).
  if (!thumbnail) return new Response(null, { status: 404, headers: { "Cache-Control": "no-store" } });
  // An hour at most: a video taken out of its posts stops being shown soon after.
  return new Response(thumbnail.body, { headers: { "Content-Type": thumbnail.type, "Cache-Control": draft ? "private, no-store" : "public, max-age=3600" } });
}
