import { describe, expect, it } from "vitest";
import { homeVideo, homeVideoId, homeVideoJsonLd, isHomeVideo } from "@/lib/home-video";
import { playUrl } from "@/lib/youtube";

describe("the home video", () => {
  it("is the presentation video, and its structured data names it as the spec says", () => {
    expect(homeVideoId).toBe("JfGC8wPTRmE");
    const video = homeVideo()!;
    expect(homeVideoJsonLd(video)).toEqual({
      "@type": "VideoObject",
      name: "Certidrill: mock exams in the real format for 58 IT certifications",
      description: "Mock exams in the real exam format for 58 IT certifications, with every answer option explained.",
      thumbnailUrl: "https://i.ytimg.com/vi/JfGC8wPTRmE/maxresdefault.jpg",
      uploadDate: "2026-12-10",
      duration: "PT1M1S",
      embedUrl: "https://www.youtube-nocookie.com/embed/JfGC8wPTRmE",
      inLanguage: "en",
    });
    expect(playUrl(video.id)).toBe("https://www.youtube-nocookie.com/embed/JfGC8wPTRmE?autoplay=1&rel=0");
  });

  it("leaves the duration out while it is unknown", () => {
    expect(homeVideoJsonLd({ ...homeVideo()!, duration: undefined })).not.toHaveProperty("duration");
  });

  it("is none with an empty or invalid id: the section is hidden", () => {
    expect(homeVideo("")).toBeNull();
    expect(homeVideo("not an id")).toBeNull();
    expect(homeVideo("../../x/y/z")).toBeNull();
  });

  it("lets the thumbnail route serve that video only", () => {
    expect(isHomeVideo("JfGC8wPTRmE")).toBe(true);
    expect(isHomeVideo("dQw4w9WgXcQ")).toBe(false);
  });
});
