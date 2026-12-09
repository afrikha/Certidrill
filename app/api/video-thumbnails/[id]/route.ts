import { blogMentionsVideo } from "@/lib/blog";
import { prisma } from "@/lib/db";
import { videoThumbnail } from "@/lib/video-thumbnails";

/**
 * GET /api/video-thumbnails/:id — the thumbnail of a YouTube video shown in a
 * blog post (lib/markdown.ts), served by Certidrill so that the reader's
 * browser calls no one else. Public, like the posts; only for the videos the
 * posts hold (drafts included, for the back-office preview).
 */
export async function GET(_request: Request, { params }: Readonly<{ params: Promise<{ id: string }> }>) {
  const { id } = await params;
  const thumbnail = await videoThumbnail(id, (v) => blogMentionsVideo(prisma, v));
  if (!thumbnail) return new Response(null, { status: 404, headers: { "Cache-Control": "public, max-age=300" } });
  return new Response(thumbnail.body, { headers: { "Content-Type": thumbnail.type, "Cache-Control": "public, max-age=86400" } });
}
