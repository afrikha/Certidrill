import { videoThumbnail } from "@/lib/video-thumbnails";

/**
 * GET /api/video-thumbnails/:id — the thumbnail of a YouTube video shown in a
 * blog post (lib/markdown.ts), served by Certidrill so that the reader's
 * browser calls no one else. Public, like the posts.
 */
export async function GET(_request: Request, { params }: Readonly<{ params: Promise<{ id: string }> }>) {
  const { id } = await params;
  const thumbnail = await videoThumbnail(id);
  if (!thumbnail) return new Response(null, { status: 404, headers: { "Cache-Control": "public, max-age=300" } });
  return new Response(thumbnail.body, { headers: { "Content-Type": thumbnail.type, "Cache-Control": "public, max-age=86400" } });
}
