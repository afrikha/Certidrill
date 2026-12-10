/**
 * The presentation video of the home page (app/(marketing)/page.tsx): set
 * here, not in the page, so that it can be replaced (a French version, a new
 * cut) by changing these values alone. An empty `homeVideoId` hides the
 * section and its structured data.
 */
import type { Locale } from "@/lib/i18n/config";
import { embedUrl, VIDEO_ID, youTubeThumbnailUrl } from "@/lib/youtube";

/** The YouTube id of the video; "" for none. */
export const homeVideoId = "JfGC8wPTRmE";

export interface HomeVideo {
  id: string;
  /** Its title on YouTube: the player's name, and the structured data's. */
  title: string;
  /** For the structured data. */
  description: string;
  /** The day it was published on YouTube (YYYY-MM-DD). */
  uploadDate: string;
  /** ISO 8601; left out of the structured data while unknown. */
  duration?: string;
  /** The language spoken: on a page in another language, the section says so. */
  language: Locale;
}

const VIDEO: Omit<HomeVideo, "id"> = {
  title: "Certidrill: mock exams in the real format for 58 IT certifications",
  description: "Mock exams in the real exam format for 58 IT certifications, with every answer option explained.",
  uploadDate: "2026-12-10",
  duration: "PT1M1S",
  language: "en",
};

/** The home video, or null when no (valid) id is set. */
export function homeVideo(id: string = homeVideoId): HomeVideo | null {
  return VIDEO_ID.test(id) ? { id, ...VIDEO } : null;
}

/** Whether the thumbnail route serves this video: the home page shows it to everyone. */
export const isHomeVideo = (id: string) => homeVideo()?.id === id;

/**
 * schema.org VideoObject of the home video. No contentUrl: it names the video
 * file itself, which YouTube does not give; the same choice as for the videos
 * of the blog (owner's decision of 09/12/2026).
 */
export function homeVideoJsonLd(video: HomeVideo) {
  return {
    "@type": "VideoObject",
    name: video.title,
    description: video.description,
    thumbnailUrl: youTubeThumbnailUrl(video.id, "maxresdefault"),
    uploadDate: video.uploadDate,
    ...(video.duration && { duration: video.duration }),
    embedUrl: embedUrl(video.id),
    inLanguage: video.language,
  };
}
