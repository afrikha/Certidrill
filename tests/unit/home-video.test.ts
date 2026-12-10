import { describe, expect, it } from "vitest";
import { homeVideo, homeVideoId, homeVideoJsonLd, isHomeVideo } from "@/lib/home-video";
import { playUrl } from "@/lib/youtube";

describe("the home video", () => {
  it("is the presentation video, and its structured data names it as the spec says", () => {
    expect(homeVideoId).toBe("fkC3sBnPtc0");
    const video = homeVideo()!;
    expect(homeVideoJsonLd(video)).toEqual({
      "@type": "VideoObject",
      name: "Certidrill: mock exams in the real format for 52 cloud certifications",
      description: "Mock exams in the real exam format for 52 Microsoft, AWS, Google Cloud and Kubernetes certifications, with every answer option explained.",
      thumbnailUrl: "https://i.ytimg.com/vi/fkC3sBnPtc0/maxresdefault.jpg",
      uploadDate: "2026-12-10",
      duration: "PT59S",
      embedUrl: "https://www.youtube-nocookie.com/embed/fkC3sBnPtc0",
      contentUrl: "https://www.youtube.com/watch?v=fkC3sBnPtc0",
      inLanguage: "en",
    });
    expect(playUrl(video.id)).toBe("https://www.youtube-nocookie.com/embed/fkC3sBnPtc0?autoplay=1&rel=0");
  });

  it("is none with an empty or invalid id: the section is hidden", () => {
    expect(homeVideo("")).toBeNull();
    expect(homeVideo("not an id")).toBeNull();
    expect(homeVideo("../../x/y/z")).toBeNull();
  });

  it("lets the thumbnail route serve that video only", () => {
    expect(isHomeVideo("fkC3sBnPtc0")).toBe(true);
    expect(isHomeVideo("dQw4w9WgXcQ")).toBe(false);
  });
});
