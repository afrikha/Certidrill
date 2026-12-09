import { auth } from "@/auth";
import { blogVideo } from "@/lib/blog";
import { prisma } from "@/lib/db";
import { videoThumbnail } from "@/lib/video-thumbnails";

/**
 * GET /api/video-thumbnails/:id — the thumbnail of a YouTube video shown in a
 * blog post (lib/markdown.ts), served by Certidrill so that the reader's
 * browser calls no one else. Public for the videos of the posts readers can
 * see; a video found only in drafts or posts not yet out is served to an
 * admin alone (the back-office preview), and kept out of shared caches.
 */
export async function GET(_request: Request, { params }: Readonly<{ params: Promise<{ id: string }> }>) {
  const { id } = await params;
  let draft = false;
  const thumbnail = await videoThumbnail(id, async (v) => {
    const kind = await blogVideo(prisma, v);
    if (kind !== "draft") return kind === "published";
    draft = true;
    return (await auth())?.user?.role === "admin";
  });
  const cache = draft ? "private, no-store" : null;
  if (!thumbnail) return new Response(null, { status: 404, headers: { "Cache-Control": cache ?? "public, max-age=300" } });
  return new Response(thumbnail.body, { headers: { "Content-Type": thumbnail.type, "Cache-Control": cache ?? "public, max-age=86400" } });
}
