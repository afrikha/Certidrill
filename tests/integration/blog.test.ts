/**
 * The blog on a real PostgreSQL: a post created, saved and published from the
 * back-office, each step in the audit log; what readers see (published, its
 * date reached, in their language, one certification, page by page); the
 * address fixed once published; the sitemap.
 */
import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { loadCertification } from "@/lib/content/loader";
import { seedReferential } from "@/lib/content/seed";
import { createUser } from "@/lib/users";
import {
  BLOG_PAGE_SIZE,
  BlogError,
  blogVideoIds,
  forgetBlogVideos,
  blogVideo,
  blogPostsForAdmin,
  deleteBlogPost,
  hasPublishedPosts,
  publishedPost,
  publishedPosts,
  saveBlogPost,
  setBlogStatus,
  sitemapPosts,
  type BlogInput,
} from "@/lib/blog";

const db = new PrismaClient();
let adminId: string;

const input = (slug: string, over: Partial<BlogInput> = {}): BlogInput => ({
  slug,
  title: { en: `Title ${slug}`, fr: `Titre ${slug}` },
  description: { en: "Description.", fr: "Description." },
  body: { en: "## Part\n\nText.", fr: "## Partie\n\nTexte." },
  certifications: [],
  ...over,
});
const code = async (p: Promise<unknown>) => {
  try {
    await p;
    return null;
  } catch (err) {
    if (err instanceof BlogError) return err.code;
    throw err;
  }
};

beforeAll(async () => {
  await db.$executeRawUnsafe('TRUNCATE "blog_post","audit_log","objective","domain","blueprint","certification","user" CASCADE');
  await seedReferential(db, await loadCertification(path.resolve(__dirname, "../../content/az-104")));
  adminId = (await createUser(db, { email: "blog-admin@example.com", role: "admin" })).id;
});
beforeEach(() => db.$executeRawUnsafe('TRUNCATE "blog_post","audit_log"'));
afterAll(() => db.$disconnect());

describe("blog back-office", () => {
  it("creates a draft, saves it and publishes it, each step in the audit log", async () => {
    const draft = await saveBlogPost(db, adminId, input("az-104-tips", { certifications: ["AZ-104"], title: { en: "AZ-104 tips" }, description: { en: "D" }, body: { en: "B" } }));
    expect(draft).toMatchObject({ status: "draft", publishedAt: null, languages: ["en"], certifications: ["az-104"], title: { en: "AZ-104 tips" } });
    expect(await publishedPost(db, "az-104-tips", "en")).toEqual({ post: null, languages: [] });

    const saved = await saveBlogPost(db, adminId, input("az-104-tips"), draft.id);
    expect(saved.languages).toEqual(["en", "fr"]);
    const published = await setBlogStatus(db, adminId, draft.id, "published");
    expect(published.status).toBe("published");
    expect(published.publishedAt).not.toBeNull();
    const fr = await publishedPost(db, "az-104-tips", "fr");
    expect(fr.post).toMatchObject({ slug: "az-104-tips", locale: "fr", title: "Titre az-104-tips", body: "## Partie\n\nTexte.", languages: ["en", "fr"] });

    const log = await db.auditLog.findMany({ orderBy: { createdAt: "asc" } });
    expect(log.map((l) => [l.action, l.actorId])).toEqual([["blog.save", adminId], ["blog.save", adminId], ["blog.status", adminId]]);
    expect(log[0]!.details).toMatchObject({ postId: draft.id, slug: "az-104-tips", created: true, languages: ["en"] });
    expect(log[2]!.details).toMatchObject({ status: "published", publishedAt: published.publishedAt!.toISOString() });
  });

  it("refuses a slug taken, an unknown certification, a half-written language", async () => {
    await saveBlogPost(db, adminId, input("taken"));
    expect(await code(saveBlogPost(db, adminId, input("taken")))).toBe("slug_taken");
    expect(await code(saveBlogPost(db, adminId, input("other", { certifications: ["xx-999"] })))).toBe("unknown_certification");
    expect(await code(saveBlogPost(db, adminId, input("half", { title: { en: "T" }, description: {}, body: {} })))).toBe("invalid");
    expect(await db.blogPost.count()).toBe(1);
  });

  it("fixes the address once published, even back in draft; publishes only with a complete language", async () => {
    const empty = await saveBlogPost(db, adminId, input("empty", { title: {}, description: {}, body: {} }));
    expect(await code(setBlogStatus(db, adminId, empty.id, "published"))).toBe("no_language");
    // Never published: the slug may still change, the draft be deleted.
    expect((await saveBlogPost(db, adminId, input("renamed", { title: {}, description: {}, body: {} }), empty.id)).slug).toBe("renamed");
    await deleteBlogPost(db, adminId, empty.id);
    expect(await db.blogPost.count()).toBe(0);

    const post = await saveBlogPost(db, adminId, input("fixed"));
    await setBlogStatus(db, adminId, post.id, "published");
    expect(await code(saveBlogPost(db, adminId, input("moved"), post.id))).toBe("slug_locked");
    // Published: its languages cannot all be emptied.
    expect(await code(saveBlogPost(db, adminId, input("fixed", { title: {}, description: {}, body: {} }), post.id))).toBe("no_language");
    const draft = await setBlogStatus(db, adminId, post.id, "draft");
    expect(draft.publishedAt).not.toBeNull();
    expect(await code(saveBlogPost(db, adminId, input("moved"), post.id))).toBe("slug_locked");
    expect(await code(deleteBlogPost(db, adminId, post.id))).toBe("published");
    expect(await publishedPost(db, "fixed", "en")).toEqual({ post: null, languages: [] });

    // Scheduled, not yet seen by readers: its address can change; back in draft, its date goes; it can be deleted.
    const soon = await saveBlogPost(db, adminId, input("soon"));
    await setBlogStatus(db, adminId, soon.id, "published", new Date(Date.now() + 86_400_000));
    expect((await saveBlogPost(db, adminId, input("sooner"), soon.id)).slug).toBe("sooner");
    expect((await setBlogStatus(db, adminId, soon.id, "draft")).publishedAt).toBeNull();
    await setBlogStatus(db, adminId, soon.id, "published", new Date(Date.now() + 86_400_000));
    await deleteBlogPost(db, adminId, soon.id);
    expect(await db.blogPost.findUnique({ where: { id: soon.id } })).toBeNull();
    expect((await db.auditLog.findMany({ where: { action: "blog.delete" } })).map((l) => l.details)).toEqual([{ postId: empty.id, slug: "renamed" }, { postId: soon.id, slug: "sooner" }]);
  });

  it("keeps the first publication date when republished; a date to come schedules the post", async () => {
    const post = await saveBlogPost(db, adminId, input("dated"));
    const first = (await setBlogStatus(db, adminId, post.id, "published", new Date("2026-01-10T08:00:00Z"))).publishedAt;
    await setBlogStatus(db, adminId, post.id, "draft");
    expect((await setBlogStatus(db, adminId, post.id, "published")).publishedAt).toEqual(first);
    // Seen: not scheduled again in the future (it would unlock its address); an earlier date is fine.
    expect(await code(setBlogStatus(db, adminId, post.id, "published", new Date(Date.now() + 86_400_000)))).toBe("seen_future");
    expect((await db.blogPost.findUniqueOrThrow({ where: { id: post.id } })).publishedAt).toEqual(first);
    expect((await setBlogStatus(db, adminId, post.id, "published", new Date("2026-01-05T08:00:00Z"))).publishedAt).toEqual(new Date("2026-01-05T08:00:00Z"));

    const later = await saveBlogPost(db, adminId, input("later"));
    await setBlogStatus(db, adminId, later.id, "published", new Date("2027-01-01T08:00:00Z"));
    const now = new Date("2026-12-01T00:00:00Z");
    expect((await publishedPost(db, "later", "en", now)).post).toBeNull();
    expect((await publishedPost(db, "later", "en", new Date("2027-01-01T08:00:00Z"))).post?.slug).toBe("later");
    expect((await publishedPosts(db, "en", { now })).posts.map((p) => p.slug)).toEqual(["dated"]);
    expect((await sitemapPosts(db, now)).map((p) => p.slug)).toEqual(["dated"]);
    expect((await blogPostsForAdmin(db)).map((p) => p.slug).sort()).toEqual(["dated", "later"]);

    // Scheduled, then back in draft before its date: never seen, published again now.
    await setBlogStatus(db, adminId, later.id, "draft");
    const before = Date.now();
    const again = (await setBlogStatus(db, adminId, later.id, "published")).publishedAt!.getTime();
    expect(again).toBeGreaterThanOrEqual(before);
    expect(again).toBeLessThanOrEqual(Date.now());
  });
});

describe("blog for readers", () => {
  it("lists a language's posts newest first, one certification, page by page", async () => {
    const at = (day: number) => new Date(Date.UTC(2026, 10, day, 8));
    const make = async (slug: string, day: number, over: Partial<BlogInput> = {}) => setBlogStatus(db, adminId, (await saveBlogPost(db, adminId, input(slug, over))).id, "published", at(day));
    await make("both-old", 1, { certifications: ["az-104"] });
    await make("en-only", 2, { title: { en: "T" }, description: { en: "D" }, body: { en: "B" } });
    await make("both-new", 3);
    await saveBlogPost(db, adminId, input("draft-one"));

    expect((await publishedPosts(db, "en")).posts.map((p) => p.slug)).toEqual(["both-new", "en-only", "both-old"]);
    expect((await publishedPosts(db, "fr")).posts.map((p) => p.slug)).toEqual(["both-new", "both-old"]);
    expect((await publishedPosts(db, "fr", { certification: "az-104" })).posts.map((p) => p.slug)).toEqual(["both-old"]);
    expect(await hasPublishedPosts(db, "fr")).toBe(true);

    // A post not written in a language: the languages it has, for a redirection.
    expect(await publishedPost(db, "en-only", "fr")).toEqual({ post: null, languages: ["en"] });
    expect(await publishedPost(db, "Not a slug", "en")).toEqual({ post: null, languages: [] });
    expect(await sitemapPosts(db)).toEqual([
      { slug: "both-new", languages: ["en", "fr"], updatedAt: expect.any(Date) },
      { slug: "en-only", languages: ["en"], updatedAt: expect.any(Date) },
      { slug: "both-old", languages: ["en", "fr"], updatedAt: expect.any(Date) },
    ]);

    for (let i = 0; i < BLOG_PAGE_SIZE; i++) await make(`more-${i}`, 4 + i);
    const [one, two] = await Promise.all([publishedPosts(db, "en"), publishedPosts(db, "en", { page: 2 })]);
    expect([one.total, one.pages, one.posts.length, two.posts.length]).toEqual([BLOG_PAGE_SIZE + 3, 2, BLOG_PAGE_SIZE, 3]);
    expect(two.posts.at(-1)!.slug).toBe("both-old");
  });

  it("has no post to show without one published in the language", async () => {
    await saveBlogPost(db, adminId, input("draft-only"));
    expect(await hasPublishedPosts(db, "en")).toBe(false);
    expect(await publishedPosts(db, "en")).toEqual({ total: 0, pages: 1, posts: [] });
  });
});

describe("blog videos", () => {
  it("lists the YouTube videos of the posts from their links, published or only in drafts", async () => {
    await saveBlogPost(db, adminId, input("with-video", { body: { en: "Watch:\n\nhttps://youtu.be/dQw4w9XgXcQ", fr: "[▶ Vidéo](https://www.youtube.com/watch?v=ab_cdefghij&t=3)" } }));
    await saveBlogPost(db, adminId, input("bare-www", { body: { en: "www.youtube.com/watch?v=wwwwwwwwwww", fr: "Texte." } }));
    await saveBlogPost(db, adminId, input("no-video", { body: { en: "https://example.com/watch?v=zzzzzzzzzzz and plain zzzzzzzzzzz", fr: "Texte." } }));
    const out = await saveBlogPost(db, adminId, input("out", { body: { en: "https://youtu.be/dQw4w9XgXcQ", fr: "Texte." } }));
    await setBlogStatus(db, adminId, out.id, "published");
    const soon = await saveBlogPost(db, adminId, input("soon", { body: { en: "https://youtu.be/ssssssssssS", fr: "Texte." } }));
    await setBlogStatus(db, adminId, soon.id, "published", new Date(Date.now() + 3_600_000));
    // dQw4w9XgXcQ is in a draft and in a published post: published wins.
    expect(Object.fromEntries([...(await blogVideoIds(db))].sort())).toEqual({ ab_cdefghij: "draft", dQw4w9XgXcQ: "published", ssssssssssS: "draft", wwwwwwwwwww: "draft" });
    expect((await blogVideoIds(db, new Date(Date.now() + 7_200_000))).get("ssssssssssS")).toBe("published");
  });

  it("reads the list again at most every 30 seconds, for every video", async () => {
    forgetBlogVideos();
    const t0 = Date.now();
    expect(await blogVideo(db, "dQw4w9XgXcQ", t0)).toBeNull();
    const post = await saveBlogPost(db, adminId, input("later-video", { body: { en: "https://youtu.be/dQw4w9XgXcQ", fr: "Texte." } }));
    // Within 30 s, the list in memory answers: no query for any id.
    expect(await blogVideo(db, "dQw4w9XgXcQ", t0 + 10_000)).toBeNull();
    expect(await blogVideo(db, "dQw4w9XgXcQ", t0 + 31_000)).toBe("draft");
    await setBlogStatus(db, adminId, post.id, "published", new Date(t0 + 50_000));
    expect(await blogVideo(db, "dQw4w9XgXcQ", t0 + 40_000)).toBe("draft");
    // Out at its date: known as published at the next reading.
    expect(await blogVideo(db, "dQw4w9XgXcQ", t0 + 62_000)).toBe("published");
    expect(await blogVideo(db, "aaaaaaaaaaa", t0 + 70_000)).toBeNull();
    // Taken out of its post: no longer served once the list is read again.
    await db.blogPost.update({ where: { id: post.id }, data: { body: { en: "No video.", fr: "Texte." } } });
    expect(await blogVideo(db, "dQw4w9XgXcQ", t0 + 80_000)).toBe("published");
    expect(await blogVideo(db, "dQw4w9XgXcQ", t0 + 101_000)).toBeNull();
    forgetBlogVideos();
  });
});
