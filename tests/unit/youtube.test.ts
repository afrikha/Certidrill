import { afterEach, describe, expect, it, vi } from "vitest";
import { renderCourseMarkdown } from "@/lib/markdown";
import { videoPlayers, youTubeVideoId } from "@/lib/youtube";
import { youTubeVideoIds } from "@/lib/markdown-links";
import { clearVideoThumbnails, videoThumbnail } from "@/lib/video-thumbnails";

const ID = "dQw4w9WgXcQ";
const video = { play: (title: string) => `Lire la vidéo : ${title}`, fallback: "Vidéo YouTube", notice: "Hébergée par YouTube." };
const options = { locale: "fr" as const, callouts: {}, labels: { table: "Tableau", copy: "Copier" }, video };
const render = (markdown: string, withVideo = true) => renderCourseMarkdown(markdown, withVideo ? options : { ...options, video: undefined });

describe("youTubeVideoId", () => {
  it("reads watch, youtu.be and shorts addresses", () => {
    expect(youTubeVideoId(`https://www.youtube.com/watch?v=${ID}`)).toBe(ID);
    expect(youTubeVideoId(`https://youtube.com/watch?v=${ID}&t=42s`)).toBe(ID);
    expect(youTubeVideoId(`https://m.youtube.com/watch?v=${ID}`)).toBe(ID);
    expect(youTubeVideoId(`https://youtu.be/${ID}`)).toBe(ID);
    expect(youTubeVideoId(`https://youtu.be/${ID}?si=abc`)).toBe(ID);
    expect(youTubeVideoId(`https://www.youtube.com/shorts/${ID}`)).toBe(ID);
  });

  it("refuses invalid ids, other sites and other YouTube pages", () => {
    expect(youTubeVideoId("https://www.youtube.com/watch?v=short")).toBeNull();
    expect(youTubeVideoId(`https://www.youtube.com/watch?v=${ID}x`)).toBeNull();
    expect(youTubeVideoId("https://www.youtube.com/watch?v=dQw4w9WgX<Q")).toBeNull();
    expect(youTubeVideoId(`https://www.youtube.com/channel/${ID}`)).toBeNull();
    expect(youTubeVideoId(`https://youtube.com.example.com/watch?v=${ID}`)).toBeNull();
    expect(youTubeVideoId(`https://vimeo.com/${ID}`)).toBeNull();
    expect(youTubeVideoId(`javascript:alert("https://youtu.be/${ID}")`)).toBeNull();
    expect(youTubeVideoId("not a url")).toBeNull();
  });
});

describe("YouTube players in blog posts", () => {
  it("turns a paragraph holding only a YouTube link into a player named after the link", async () => {
    const html = await render(`Intro.\n\n[▶ Regarder la vidéo](https://www.youtube.com/watch?v=${ID})\n\nSuite.`);
    expect(html).toContain('<figure class="video-player">');
    expect(html).toContain(`<a href="https://www.youtube.com/watch?v=${ID}" target="_blank" rel="noopener noreferrer" class="video-facade" data-video="${ID}" data-title="Regarder la vidéo" aria-label="Lire la vidéo : Regarder la vidéo">`);
    expect(html).toContain(`<img src="/api/video-thumbnails/${ID}" alt="" width="480" height="360" loading="lazy" decoding="async">`);
    expect(html).toContain("<figcaption>Hébergée par YouTube.</figcaption>");
    // Nothing loads from YouTube before the click.
    expect(html).not.toMatch(/ytimg|<iframe/);
    expect(html).toContain("<p>Intro.</p>");
    expect(html).toContain("<p>Suite.</p>");
    expect(videoPlayers(html)).toEqual([{ id: ID, title: "Regarder la vidéo", named: true }]);
  });

  it("names a video given by its address alone with the fallback", async () => {
    for (const line of [`https://www.youtube.com/watch?v=${ID}`, `https://youtu.be/${ID}`, `https://www.youtube.com/shorts/${ID}`, `<https://youtu.be/${ID}>`]) {
      const html = await render(line);
      expect(html, line).toContain(`data-video="${ID}" data-title="Vidéo YouTube" data-untitled="" aria-label="Lire la vidéo : Vidéo YouTube"`);
    }
  });

  it("leaves a YouTube link inside a sentence, other links and invalid ids as links", async () => {
    const inSentence = await render(`Voir [cette vidéo](https://youtu.be/${ID}) avant l'examen.`);
    expect(inSentence).not.toContain("video-player");
    expect(inSentence).toContain(`<a href="https://youtu.be/${ID}" target="_blank" rel="noopener noreferrer">cette vidéo</a>`);
    const other = await render("[La doc](https://learn.microsoft.com/en-us/azure/)");
    expect(other).toBe('<p><a href="https://learn.microsoft.com/fr-fr/azure/" target="_blank" rel="noopener noreferrer">La doc</a></p>');
    const invalid = await render("https://www.youtube.com/watch?v=tooshort");
    expect(invalid).not.toContain("video-player");
    expect(invalid).toContain('<a href="https://www.youtube.com/watch?v=tooshort"');
    const two = await render(`[a](https://youtu.be/${ID}) [b](https://youtu.be/${ID})`);
    expect(two).not.toContain("video-player");
  });

  it("keeps YouTube links as links in the course", async () => {
    const html = await render(`https://youtu.be/${ID}`, false);
    expect(html).not.toContain("video-player");
    expect(html).toContain(`<a href="https://youtu.be/${ID}"`);
  });

  it("escapes the link's text in the player's attributes, after sanitizing it", async () => {
    const html = await render(`[Vidéo "AZ-104" <b onclick="x">](https://youtu.be/${ID})`);
    expect(html).toContain('data-title="Vidéo &#x22;AZ-104&#x22;"');
    expect(html).not.toMatch(/<b|onclick/);
  });
});

describe("videoPlayers", () => {
  it("reads the players only, not a text or code that looks like one", async () => {
    const html = await render(`Le lecteur écrit data-video="aaaaaaaaaaa" et \`<a data-video="bbbbbbbbbbb">\`.\n\n    data-video="ccccccccccc"\n\n[x](https://example.com "data-video=\\"ddddddddddd\\"")\n\nhttps://youtu.be/${ID}`);
    expect(videoPlayers(html)).toEqual([{ id: ID, title: "Vidéo YouTube", named: false }]);
  });

  it("gives each video once, with its link's text as written", async () => {
    const html = await render(`[L'examen "AZ-104" & vous](https://youtu.be/${ID})\n\nhttps://youtu.be/${ID}\n\n[Shorts](https://www.youtube.com/shorts/aaaaaaaaaaa)`);
    expect(videoPlayers(html)).toEqual([
      { id: ID, title: `L'examen "AZ-104" & vous`, named: true },
      { id: "aaaaaaaaaaa", title: "Shorts", named: true },
    ]);
  });

  it("tells a link whose text is the fallback from a bare address", async () => {
    const html = await render(`[Vidéo YouTube](https://youtu.be/${ID})\n\nhttps://youtu.be/aaaaaaaaaaa`);
    expect(videoPlayers(html)).toEqual([
      { id: ID, title: "Vidéo YouTube", named: true },
      { id: "aaaaaaaaaaa", title: "Vidéo YouTube", named: false },
    ]);
  });
});

describe("youTubeVideoIds", () => {
  it("reads every YouTube link as the rendering does, bare www addresses and references included", () => {
    const markdown = [
      `www.youtube.com/watch?v=${ID}`,
      "HTTPS://YOUTU.BE/aaaaaaaaaaa",
      "Dans une phrase, [lien](https://www.youtube.com/shorts/bbbbbbbbbbb).",
      "[ref]: https://youtu.be/ccccccccccc",
      "`https://youtu.be/ddddddddddd` en code, et https://example.com/watch?v=eeeeeeeeeee",
    ].join("\n\n");
    expect(youTubeVideoIds(markdown).sort()).toEqual([ID, "aaaaaaaaaaa", "bbbbbbbbbbb", "ccccccccccc"].sort());
  });

  it("gives every video the rendering turns into a player", async () => {
    for (const line of [`www.youtube.com/watch?v=${ID}`, `<https://youtu.be/${ID}>`]) {
      const html = await render(line);
      expect(videoPlayers(html).map((p) => p.id), line).toEqual([ID]);
      expect(youTubeVideoIds(line), line).toEqual([ID]);
    }
  });
});

describe("videoThumbnail", () => {
  const known = vi.fn(async (id: string) => id === ID);
  const jpeg = (bytes: number[] | Uint8Array, headers: Record<string, string> = {}) => new Response(new Uint8Array(bytes), { headers: { "content-type": "image/jpeg", ...headers } });

  afterEach(() => {
    vi.unstubAllGlobals();
    known.mockClear();
    clearVideoThumbnails();
  });

  it("fetches a thumbnail of the blog once from i.ytimg.com, then serves it from memory", async () => {
    const fetchMock = vi.fn(async () => jpeg([1, 2, 3]));
    vi.stubGlobal("fetch", fetchMock);
    const first = await videoThumbnail(ID, known);
    const second = await videoThumbnail(ID, known);
    expect(first?.type).toBe("image/jpeg");
    expect(new Uint8Array(first!.body)).toEqual(new Uint8Array([1, 2, 3]));
    expect(second).toBe(first);
    expect(fetchMock).toHaveBeenCalledTimes(1);
    expect(fetchMock.mock.calls[0]).toEqual([`https://i.ytimg.com/vi/${ID}/hqdefault.jpg`, expect.objectContaining({ redirect: "manual" })]);
  });

  it("takes YouTube's large thumbnail first when asked, the usual one when there is none, and keeps the two apart", async () => {
    const fetchMock = vi.fn(async (url: string) => (url.endsWith("/maxresdefault.jpg") ? new Response("missing", { status: 404, headers: { "content-type": "image/jpeg" } }) : jpeg([7])));
    vi.stubGlobal("fetch", fetchMock);
    const large = await videoThumbnail(ID, known, Date.now(), { large: true });
    expect(new Uint8Array(large!.body)).toEqual(new Uint8Array([7]));
    expect(fetchMock.mock.calls.map(([url]) => url)).toEqual([`https://i.ytimg.com/vi/${ID}/maxresdefault.jpg`, `https://i.ytimg.com/vi/${ID}/hqdefault.jpg`]);
    // The usual size is its own entry: fetched once more, then both from memory.
    expect(await videoThumbnail(ID, known)).not.toBeNull();
    expect(await videoThumbnail(ID, known, Date.now(), { large: true })).toBe(large);
    expect(fetchMock).toHaveBeenCalledTimes(3);

    clearVideoThumbnails();
    fetchMock.mockImplementation(async () => jpeg([9, 9]));
    expect(new Uint8Array((await videoThumbnail(ID, known, Date.now(), { large: true }))!.body)).toEqual(new Uint8Array([9, 9]));
    expect(fetchMock).toHaveBeenLastCalledWith(`https://i.ytimg.com/vi/${ID}/maxresdefault.jpg`, expect.anything());
  });

  it("asks whether the requester may see the video on every request, a thumbnail in memory included", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => jpeg([1, 2, 3])));
    expect(await videoThumbnail(ID, known)).not.toBeNull();
    expect(await videoThumbnail(ID, async () => false)).toBeNull();
    expect(known).toHaveBeenCalledTimes(1);
  });

  it("keeps at most 16 MB of thumbnails, dropping the oldest", async () => {
    const fetchMock = vi.fn(async () => jpeg(new Uint8Array(500 * 1024)));
    vi.stubGlobal("fetch", fetchMock);
    const ids = Array.from({ length: 40 }, (_, i) => `video${String(i).padStart(6, "0")}`);
    for (const id of ids) expect(await videoThumbnail(id, async () => true)).not.toBeNull();
    expect(fetchMock).toHaveBeenCalledTimes(40);
    // 32 of 500 KB fit in 16 MB: the newest is in memory, the oldest is downloaded again.
    await videoThumbnail(ids[39]!, async () => true);
    expect(fetchMock).toHaveBeenCalledTimes(40);
    await videoThumbnail(ids[0]!, async () => true);
    expect(fetchMock).toHaveBeenCalledTimes(41);
  });

  it("calls no one for an invalid id or a video in no post", async () => {
    const fetchMock = vi.fn(async () => jpeg([1]));
    vi.stubGlobal("fetch", fetchMock);
    expect(await videoThumbnail("../../etc/pa", known)).toBeNull();
    expect(known).not.toHaveBeenCalled();
    expect(await videoThumbnail("aaaaaaaaaaa", known)).toBeNull();
    expect(known).toHaveBeenCalledWith("aaaaaaaaaaa");
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(await videoThumbnail(ID, async () => Promise.reject(new Error("db down")))).toBeNull();
    errors.mockRestore();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("keeps no unknown video, non-image, oversized image or failure, and waits before asking again", async () => {
    const fetchMock = vi.fn(async () => new Response("placeholder", { status: 404, headers: { "content-type": "image/jpeg" } }));
    vi.stubGlobal("fetch", fetchMock);
    const t0 = Date.parse("2026-12-09T10:00:00Z");
    const later = (n: number) => t0 + n * 6 * 60_000;
    expect(await videoThumbnail(ID, known, t0)).toBeNull();
    expect(await videoThumbnail(ID, known, t0 + 1_000)).toBeNull();
    expect(fetchMock).toHaveBeenCalledTimes(1);
    fetchMock.mockImplementationOnce(async () => new Response("<html>", { headers: { "content-type": "text/html" } }));
    expect(await videoThumbnail(ID, known, later(1))).toBeNull();
    // Too big, as declared, then as read.
    fetchMock.mockImplementationOnce(async () => jpeg([1], { "content-length": String(600 * 1024) }));
    expect(await videoThumbnail(ID, known, later(2))).toBeNull();
    fetchMock.mockImplementationOnce(async () => jpeg(new Uint8Array(600 * 1024)));
    expect(await videoThumbnail(ID, known, later(3))).toBeNull();
    const errors = vi.spyOn(console, "error").mockImplementation(() => {});
    fetchMock.mockImplementationOnce(async () => {
      throw new Error("offline");
    });
    expect(await videoThumbnail(ID, known, later(4))).toBeNull();
    expect(errors).toHaveBeenCalledTimes(1);
    // A redirect is not followed, and is no error.
    fetchMock.mockImplementationOnce(async () => new Response(null, { status: 302, headers: { location: "https://example.com/" } }));
    expect(await videoThumbnail(ID, known, later(5))).toBeNull();
    expect(errors).toHaveBeenCalledTimes(1);
    errors.mockRestore();
    expect(fetchMock).toHaveBeenCalledTimes(6);
  });
});
