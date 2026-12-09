/**
 * The blog (README, « Blog »): posts written and published in the back-office,
 * shown at once on /en/blog and /fr/blog, without a deployment. A post has one
 * address (its slug) and a text per language; a language is offered when its
 * title, description and body are all written. Every save and status change
 * is in the audit log. For administrators only where it changes something:
 * the pages and actions check the role, these functions do not.
 */
import { Prisma, type BlogPost, type BlogStatus, type PrismaClient } from "@prisma/client";
import { z } from "zod";
import { audit } from "@/lib/audit";
import { locales, type Locale } from "@/lib/i18n/config";
import { isBlogSlug } from "@/lib/i18n/routing";
import { BLOG_LIMITS } from "@/lib/blog-limits";
import { youTubeVideoIds } from "@/lib/markdown-links";

export { BLOG_LIMITS, isBlogSlug };

/** Posts per page of the list. */
export const BLOG_PAGE_SIZE = 12;

export type BlogText = Partial<Record<Locale, string>>;

export class BlogError extends Error {
  constructor(readonly code: "invalid" | "slug_taken" | "slug_locked" | "unknown_certification" | "no_language" | "not_found" | "published" | "seen_future") {
    super(code);
  }
}

const text = (max: number) => z.string().trim().max(max);
const localized = (max: number) => z.object(Object.fromEntries(locales.map((l) => [l, text(max).optional()])) as Record<Locale, z.ZodOptional<z.ZodString>>);

/** What the back-office form sends; each language is either complete or empty. */
export const blogInputSchema = z
  .object({
    slug: z.string().trim().refine(isBlogSlug),
    title: localized(BLOG_LIMITS.title),
    description: localized(BLOG_LIMITS.description),
    body: localized(BLOG_LIMITS.body),
    certifications: z.array(z.string().trim().toLowerCase().regex(/^[a-z0-9-]{1,32}$/)).max(BLOG_LIMITS.certifications),
  })
  .superRefine((input, ctx) => {
    for (const l of locales) {
      const filled = [input.title[l], input.description[l], input.body[l]].filter(Boolean).length;
      if (filled !== 0 && filled !== 3) ctx.addIssue({ code: "custom", path: [l], message: "incomplete" });
    }
  });
export type BlogInput = z.infer<typeof blogInputSchema>;

/** The languages a post is complete in, in the order of `locales`. */
export function completeLanguages(post: Pick<BlogInput, "title" | "description" | "body">): Locale[] {
  return locales.filter((l) => !!post.title[l] && !!post.description[l] && !!post.body[l]);
}

const keep = (t: BlogText): Prisma.InputJsonObject => Object.fromEntries(locales.flatMap((l) => (t[l] ? [[l, t[l]]] : [])));

/**
 * A post readers have seen: its publication date reached. A post scheduled
 * then put back in draft before its date loses that date (setBlogStatus), so a
 * draft with a date was seen. Its address is then fixed and it is kept.
 */
export function wasSeen(post: { publishedAt: Date | null }, now = new Date()): boolean {
  return !!post.publishedAt && post.publishedAt <= now;
}

/**
 * Creates a post (no `id`) or updates one, as a draft or as it stands. The slug
 * may change until readers saw the post (wasSeen): from then on its address is known.
 * Certification codes must exist. Returns the post.
 */
export async function saveBlogPost(db: PrismaClient, actorId: string, input: BlogInput, id?: string): Promise<BlogPost> {
  const parsed = blogInputSchema.safeParse(input);
  if (!parsed.success) throw new BlogError("invalid");
  const data = parsed.data;
  const codes = [...new Set(data.certifications)];
  if (codes.length) {
    const known = await db.certification.count({ where: { code: { in: codes } } });
    if (known !== codes.length) throw new BlogError("unknown_certification");
  }
  const languages = completeLanguages(data);
  const values = { slug: data.slug, title: keep(data.title), description: keep(data.description), body: keep(data.body), languages, certifications: codes };
  try {
    return await db.$transaction(async (tx) => {
      if (id) {
        const current = await tx.blogPost.findUnique({ where: { id } });
        if (!current) throw new BlogError("not_found");
        if (current.slug !== data.slug && wasSeen(current)) throw new BlogError("slug_locked");
        // A published post keeps at least one language: emptying it would leave its address blank.
        if (current.status === "published" && languages.length === 0) throw new BlogError("no_language");
        const post = await tx.blogPost.update({ where: { id }, data: values });
        await audit(tx, { actorId, action: "blog.save", details: { postId: post.id, slug: post.slug, created: false, languages } });
        return post;
      }
      const post = await tx.blogPost.create({ data: values });
      await audit(tx, { actorId, action: "blog.save", details: { postId: post.id, slug: post.slug, created: true, languages } });
      return post;
    });
  } catch (err) {
    if (err instanceof Prisma.PrismaClientKnownRequestError && err.code === "P2002") throw new BlogError("slug_taken");
    throw err;
  }
}

/**
 * Publishes a post (at `publishedAt`, by default the date of its first
 * publication, else now; a date to come schedules it) or puts it back in
 * draft. A post is published only with at least one complete language.
 */
export async function setBlogStatus(db: PrismaClient, actorId: string, id: string, status: BlogStatus, publishedAt?: Date): Promise<BlogPost> {
  return db.$transaction(async (tx) => {
    const current = await tx.blogPost.findUnique({ where: { id } });
    if (!current) throw new BlogError("not_found");
    if (status === "published" && current.languages.length === 0) throw new BlogError("no_language");
    // Published again without a date: its first publication date, if readers saw it; else now.
    // Back in draft before its date: never seen, the date goes (the post can still be renamed, deleted).
    const now = new Date();
    const seen = wasSeen(current, now) ? current.publishedAt : null;
    // Seen: not hidden again behind a date to come (its address and its keeping rest on it).
    if (status === "published" && seen && publishedAt && publishedAt > now) throw new BlogError("seen_future");
    const at = status === "published" ? (publishedAt ?? seen ?? now) : seen;
    const post = await tx.blogPost.update({ where: { id }, data: { status, publishedAt: at } });
    await audit(tx, { actorId, action: "blog.status", details: { postId: id, slug: post.slug, status, publishedAt: at?.toISOString() ?? null } });
    return post;
  });
}

/** Deletes a post readers never saw (an address they saw stays: put it back in draft instead). */
export async function deleteBlogPost(db: PrismaClient, actorId: string, id: string): Promise<void> {
  await db.$transaction(async (tx) => {
    const current = await tx.blogPost.findUnique({ where: { id } });
    if (!current) throw new BlogError("not_found");
    if (wasSeen(current)) throw new BlogError("published");
    await tx.blogPost.delete({ where: { id } });
    await audit(tx, { actorId, action: "blog.delete", details: { postId: id, slug: current.slug } });
  });
}

// --- Reading ----------------------------------------------------------------

/** A post readers can see now: published, its date reached. */
const visible = (now: Date): Prisma.BlogPostWhereInput => ({ status: "published", publishedAt: { lte: now } });

/** A post as readers get it, in one language. */
export interface BlogPostView {
  slug: string;
  locale: Locale;
  title: string;
  description: string;
  body: string;
  publishedAt: Date;
  updatedAt: Date;
  certifications: string[];
  /** Every language it is offered in (hreflang). */
  languages: Locale[];
}

const asText = (value: Prisma.JsonValue): BlogText => (value && typeof value === "object" && !Array.isArray(value) ? (value as BlogText) : {});
const asLocales = (values: string[]): Locale[] => locales.filter((l) => values.includes(l));

function view(post: BlogPost, locale: Locale): BlogPostView {
  return {
    slug: post.slug,
    locale,
    title: asText(post.title)[locale] ?? "",
    description: asText(post.description)[locale] ?? "",
    body: asText(post.body)[locale] ?? "",
    publishedAt: post.publishedAt!,
    updatedAt: post.updatedAt,
    certifications: post.certifications,
    languages: asLocales(post.languages),
  };
}

/** One page of the posts in a language, newest first, of one certification when `certification` is given. */
export async function publishedPosts(db: PrismaClient, locale: Locale, { certification, page = 1, now = new Date() }: { certification?: string; page?: number; now?: Date } = {}) {
  const where: Prisma.BlogPostWhereInput = { ...visible(now), languages: { has: locale }, ...(certification && { certifications: { has: certification } }) };
  const [total, rows] = await Promise.all([
    db.blogPost.count({ where }),
    db.blogPost.findMany({ where, orderBy: [{ publishedAt: "desc" }, { id: "asc" }], skip: (Math.max(1, page) - 1) * BLOG_PAGE_SIZE, take: BLOG_PAGE_SIZE }),
  ]);
  return { total, pages: Math.max(1, Math.ceil(total / BLOG_PAGE_SIZE)), posts: rows.map((p) => view(p, locale)) };
}

/**
 * A post by its slug in a language: `post` when readers can see it in that
 * language, else the languages it is offered in (none: no such post).
 */
export async function publishedPost(db: PrismaClient, slug: string, locale: Locale, now = new Date()): Promise<{ post: BlogPostView } | { post: null; languages: Locale[] }> {
  if (!isBlogSlug(slug)) return { post: null, languages: [] };
  const row = await db.blogPost.findFirst({ where: { slug, ...visible(now) } });
  if (!row) return { post: null, languages: [] };
  const languages = asLocales(row.languages);
  return languages.includes(locale) ? { post: view(row, locale) } : { post: null, languages };
}

/** Whether a language has a post to read (the Blog links of the header and footer). */
export async function hasPublishedPosts(db: PrismaClient, locale: Locale, now = new Date()): Promise<boolean> {
  return (await db.blogPost.count({ where: { ...visible(now), languages: { has: locale } }, take: 1 })) > 0;
}

/** Where a video of the blog appears: in a post readers can see now, or only in drafts (and posts not yet out). */
export type BlogVideo = "published" | "draft";

/**
 * The YouTube videos of the posts, read as the rendering reads their links
 * (lib/markdown-links.ts): "published" for a video of a post readers can see
 * now, "draft" for one only the back-office shows (its preview). The only
 * videos whose thumbnail the site fetches (lib/video-thumbnails.ts).
 */
export async function blogVideoIds(db: PrismaClient, now = new Date()): Promise<Map<string, BlogVideo>> {
  const rows = await db.blogPost.findMany({ select: { body: true, status: true, publishedAt: true } });
  const ids = new Map<string, BlogVideo>();
  for (const { body, status, publishedAt } of rows) {
    const kind: BlogVideo = status === "published" && wasSeen({ publishedAt }, now) ? "published" : "draft";
    for (const text of Object.values(asText(body))) {
      for (const id of youTubeVideoIds(text ?? "")) {
        if (ids.get(id) !== "published") ids.set(id, kind);
      }
    }
  }
  return ids;
}

/** How long the list of the posts' videos is trusted before a video it lacks makes it read again. */
const VIDEO_LIST_MS = 30_000;
let videoList: { ids: Map<string, BlogVideo>; at: number } | null = null;
let videoListLoading: Promise<Map<string, BlogVideo>> | null = null;

/**
 * Where a post holds this video, or null. The list is kept in memory and read
 * again only for a video it lacks or holds as a draft (a scheduled post comes
 * out), at most once every VIDEO_LIST_MS: a made-up id costs no query, and a
 * video just added or just published is known within that time.
 */
export async function blogVideo(db: PrismaClient, id: string, now = Date.now()): Promise<BlogVideo | null> {
  const known = videoList?.ids.get(id);
  if (known === "published") return known;
  if (videoList && now - videoList.at < VIDEO_LIST_MS) return known ?? null;
  videoListLoading ??= blogVideoIds(db, new Date(now))
    .then((ids) => {
      videoList = { ids, at: now };
      return ids;
    })
    .finally(() => {
      videoListLoading = null;
    });
  return (await videoListLoading).get(id) ?? null;
}

/** For the tests: forgets the list of the posts' videos. */
export function forgetBlogVideos(): void {
  videoList = null;
}

/** Every visible post, for the sitemap: its slug, languages and last change. */
export async function sitemapPosts(db: PrismaClient, now = new Date()) {
  const rows = await db.blogPost.findMany({ where: visible(now), orderBy: { publishedAt: "desc" }, select: { slug: true, languages: true, updatedAt: true } });
  return rows.map((r) => ({ slug: r.slug, languages: asLocales(r.languages), updatedAt: r.updatedAt }));
}

// --- Back-office --------------------------------------------------------------

export interface AdminBlogPost {
  id: string;
  slug: string;
  title: BlogText;
  description: BlogText;
  body: BlogText;
  languages: Locale[];
  status: BlogStatus;
  publishedAt: Date | null;
  certifications: string[];
  createdAt: Date;
  updatedAt: Date;
}

const admin = (p: BlogPost): AdminBlogPost => ({ ...p, title: asText(p.title), description: asText(p.description), body: asText(p.body), languages: asLocales(p.languages) });

/** Every post, the latest changed first. */
export async function blogPostsForAdmin(db: PrismaClient): Promise<AdminBlogPost[]> {
  return (await db.blogPost.findMany({ orderBy: { updatedAt: "desc" } })).map(admin);
}

export async function blogPostForAdmin(db: PrismaClient, id: string): Promise<AdminBlogPost | null> {
  const row = await db.blogPost.findUnique({ where: { id } });
  return row ? admin(row) : null;
}
