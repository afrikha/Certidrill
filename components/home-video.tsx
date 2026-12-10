import type { ReactNode } from "react";
import type { HomeVideo } from "@/lib/home-video";
import { thumbnailPath, watchUrl } from "@/lib/youtube";
import { VideoPlayers } from "@/components/blog/video-players";

/**
 * The presentation video of the home page, as a light player: the thumbnail,
 * served by Certidrill, and a play button; a click replaces them with the
 * player from youtube-nocookie.com (components/blog/video-players.tsx), so
 * nothing is asked of YouTube before it. Without script, the link opens the
 * video on YouTube.
 */
export function HomeVideoSection({ video, eyebrow, title, languageNote, playLabel, notice, tagline, children }: Readonly<{
  video: HomeVideo;
  eyebrow: string;
  title: string;
  /** "Video in English" on a page in another language. */
  languageNote?: string;
  playLabel: string;
  notice: string;
  /** The line under the player, with the call to action (children). */
  tagline?: string;
  children?: ReactNode;
}>) {
  return (
    <section aria-labelledby="video" className="video-host home-video mx-auto max-w-6xl px-4 pt-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold uppercase tracking-wider text-primary">{eyebrow}</p>
        <h2 id="video" className="mt-2 text-3xl font-bold tracking-tight text-balance sm:text-4xl">{title}</h2>
        {languageNote && <p className="mt-3 text-sm text-muted-foreground" data-testid="video-language">{languageNote}</p>}
      </div>
      <figure className="video-player mt-10">
        <a
          href={watchUrl(video.id)}
          target="_blank"
          rel="noopener noreferrer"
          className="video-facade"
          data-video={video.id}
          data-title={video.title}
          aria-label={playLabel}
        >
          {/* YouTube's large thumbnail is 16:9 (its usual one, 4:3, is cropped by the stylesheet); fixed size: no layout shift. */}
          {/* eslint-disable-next-line @next/next/no-img-element -- served by Certidrill's own route, already sized */}
          <img src={thumbnailPath(video.id)} alt="" width={1280} height={720} loading="lazy" decoding="async" />
          <span className="video-play" aria-hidden="true" />
        </a>
        <figcaption>{notice}</figcaption>
      </figure>
      {(tagline || children) && (
        <div className="mt-8 flex flex-col items-center gap-4 text-center sm:flex-row sm:justify-center">
          {tagline && <p className="text-lg font-medium text-pretty">{tagline}</p>}
          {children}
        </div>
      )}
      <VideoPlayers />
    </section>
  );
}
