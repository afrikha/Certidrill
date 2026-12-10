import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render } from "@testing-library/react";
import { VideoPlayers } from "@/components/blog/video-players";

const ID = "dQw4w9WgXcQ";

/** A player as lib/markdown.ts renders it. */
function post() {
  document.body.innerHTML = `<article><figure class="video-player"><a href="https://www.youtube.com/watch?v=${ID}" target="_blank" class="video-facade" data-video="${ID}" data-title="Regarder la vidéo" aria-label="Lire la vidéo : Regarder la vidéo"><img src="/api/video-thumbnails/${ID}" alt=""><span class="video-play"></span></a><figcaption>Hébergée par YouTube.</figcaption></figure></article>`;
  render(<VideoPlayers />, { container: document.body.appendChild(document.createElement("div")) });
  return document.querySelector<HTMLAnchorElement>("a[data-video]")!;
}

describe("VideoPlayers", () => {
  afterEach(() => {
    cleanup();
    document.body.innerHTML = "";
  });

  it("adds no player before the click", () => {
    post();
    expect(document.querySelector("iframe")).toBeNull();
  });

  it("replaces the thumbnail with the youtube-nocookie player on click, and focuses it", () => {
    const link = post();
    expect(fireEvent.click(link)).toBe(false);
    const frame = document.querySelector("iframe")!;
    expect(frame.src).toBe(`https://www.youtube-nocookie.com/embed/${ID}?autoplay=1&rel=0`);
    expect(frame.title).toBe("Regarder la vidéo");
    expect(frame.getAttribute("allow")).toBe("accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture");
    expect(frame.hasAttribute("allowfullscreen")).toBe(true);
    expect(frame.getAttribute("referrerpolicy")).toBe("strict-origin-when-cross-origin");
    expect(frame.getAttribute("loading")).toBe("lazy");
    expect(frame.className).toBe("video-frame");
    expect(document.activeElement).toBe(frame);
    expect(document.querySelector("a[data-video]")).toBeNull();
    expect(document.querySelector("figcaption")?.textContent).toBe("Hébergée par YouTube.");
  });

  it("lets a click with a modifier key open the video on YouTube", () => {
    const link = post();
    expect(fireEvent.click(link, { ctrlKey: true })).toBe(true);
    expect(document.querySelector("iframe")).toBeNull();
  });

  it("ignores a link whose id was tampered with", () => {
    const link = post();
    link.dataset.video = "x\" onload=\"alert(1)";
    fireEvent.click(link);
    expect(document.querySelector("iframe")).toBeNull();
  });
});
