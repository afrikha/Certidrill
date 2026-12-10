/**
 * The video section of the home page: a light player (thumbnail served by
 * Certidrill, accessible play button), the language note on a page in another
 * language, the line and call to action under it, and the player on click.
 */
import { afterEach, describe, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { HomeVideoSection } from "@/components/home-video";
import { homeVideo } from "@/lib/home-video";

const video = homeVideo()!;
const props = {
  video,
  eyebrow: "En 60 secondes",
  title: "Certidrill en une minute",
  playLabel: `Lire la vidéo : ${video.title}`,
  notice: "Vidéo hébergée par YouTube.",
};

afterEach(cleanup);

describe("HomeVideoSection", () => {
  it("shows the thumbnail and a play button, without asking YouTube anything", () => {
    render(<HomeVideoSection {...props} languageNote="Vidéo en anglais" tagline="Un examen blanc gratuit pour chaque certification."><a href="/signup">Créer un compte</a></HomeVideoSection>);
    expect(screen.getByRole("heading", { level: 2, name: "Certidrill en une minute" })).toBeInTheDocument();
    expect(screen.getByTestId("video-language")).toHaveTextContent("Vidéo en anglais");
    const play = screen.getByRole("link", { name: `Lire la vidéo : ${video.title}` });
    expect(play).toHaveAttribute("href", "https://www.youtube.com/watch?v=fkC3sBnPtc0");
    const img = play.querySelector("img")!;
    expect(img).toHaveAttribute("src", "/api/video-thumbnails/fkC3sBnPtc0");
    expect(img).toHaveAttribute("loading", "lazy");
    expect(img).toHaveAttribute("width", "1280");
    expect(img).toHaveAttribute("height", "720");
    expect(screen.getByText("Un examen blanc gratuit pour chaque certification.")).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Créer un compte" })).toBeInTheDocument();
    expect(document.querySelector("iframe")).toBeNull();
  });

  it("says nothing of the language when the page is in the video's, and starts the player on click", () => {
    render(<HomeVideoSection {...props} />);
    expect(screen.queryByTestId("video-language")).toBeNull();
    fireEvent.click(screen.getByRole("link", { name: `Lire la vidéo : ${video.title}` }));
    const frame = document.querySelector("iframe")!;
    expect(frame.src).toBe("https://www.youtube-nocookie.com/embed/fkC3sBnPtc0?autoplay=1&rel=0");
    expect(frame.title).toBe(video.title);
    expect(frame.hasAttribute("allowfullscreen")).toBe(true);
    expect(frame.getAttribute("allow")).toContain("autoplay");
    expect(frame.getAttribute("allow")).toContain("encrypted-media");
    expect(frame.getAttribute("allow")).toContain("picture-in-picture");
  });
});
