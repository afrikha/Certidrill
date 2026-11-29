/**
 * The back-office blog actions on a real PostgreSQL: reserved to admins, the
 * form read (languages, certifications typed "az-104, az-305"), a new post
 * opened, errors returned to the form, publication now, at a Paris date or
 * back to draft, deletion of a draft, and the public pages refreshed.
 * Next.js runtime APIs (redirect, revalidatePath) and Auth.js are stubbed.
 */
import path from "node:path";
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { prisma } from "@/lib/db";
import { loadCertification } from "@/lib/content/loader";
import { seedReferential } from "@/lib/content/seed";
import { createUser } from "@/lib/users";

const h = vi.hoisted(() => ({
  session: null as null | { user: { id: string; role: string; locale: string } },
  revalidatePath: vi.fn(),
}));

class Redirect extends Error {
  constructor(readonly url: string) {
    super(`NEXT_REDIRECT ${url}`);
  }
}

vi.mock("@/auth", () => ({ auth: vi.fn(async () => h.session) }));
vi.mock("next/navigation", () => ({
  redirect: (url: string) => {
    throw new Redirect(url);
  },
}));
vi.mock("next/cache", () => ({ revalidatePath: h.revalidatePath }));

import { deleteBlogPostAction, saveBlogPostAction, setBlogStatusAction } from "@/lib/actions/blog";

let adminId: string;
let userId: string;

const form = (fields: Record<string, string>) => {
  const fd = new FormData();
  for (const [k, v] of Object.entries(fields)) fd.set(k, v);
  return fd;
};
const redirectOf = async (p: Promise<unknown>) => {
  try {
    await p;
    return null;
  } catch (err) {
    if (err instanceof Redirect) return err.url;
    throw err;
  }
};
const post = (slug: string, over: Record<string, string> = {}) =>
  form({ slug, certifications: "AZ-104, ", "title.en": "Title", "description.en": "Description.", "body.en": "## Part\n\nText.", "title.fr": "", "description.fr": "  ", "body.fr": "", ...over });
const as = (id: string | null, role = "admin") => (h.session = id ? { user: { id, role, locale: "en" } } : null);

beforeAll(async () => {
  await prisma.$executeRawUnsafe('TRUNCATE "blog_post","audit_log","objective","domain","blueprint","certification","user" CASCADE');
  await seedReferential(prisma, await loadCertification(path.resolve(__dirname, "../../content/az-104")));
  adminId = (await createUser(prisma, { email: "blog-actions-admin@example.com", role: "admin" })).id;
  userId = (await createUser(prisma, { email: "blog-actions-user@example.com" })).id;
});
beforeEach(async () => {
  await prisma.$executeRawUnsafe('TRUNCATE "blog_post","audit_log"');
  h.revalidatePath.mockClear();
  as(adminId);
});
afterAll(() => prisma.$disconnect());

describe("blog actions", () => {
  it("are reserved to admins", async () => {
    as(null);
    expect(await redirectOf(saveBlogPostAction(undefined, post("x")))).toBe("/login");
    as(userId, "user");
    expect(await redirectOf(saveBlogPostAction(undefined, post("x")))).toBe("/dashboard");
    expect(await redirectOf(setBlogStatusAction(undefined, form({ id: "x", intent: "publish" })))).toBe("/dashboard");
    expect(await redirectOf(deleteBlogPostAction(undefined, form({ id: "x" })))).toBe("/dashboard");
    expect(await prisma.blogPost.count()).toBe(0);
  });

  it("creates a post from the form and opens it, then saves it in place; errors go back to the form", async () => {
    const to = await redirectOf(saveBlogPostAction(undefined, post("tips")));
    const created = await prisma.blogPost.findUniqueOrThrow({ where: { slug: "tips" } });
    expect(to).toBe(`/admin/blog/${created.id}?created=1`);
    // A language left blank is not offered; certifications typed with commas, lowercased.
    expect(created).toMatchObject({ languages: ["en"], certifications: ["az-104"], title: { en: "Title" } });
    expect(h.revalidatePath).toHaveBeenCalledWith("/blog", "layout");
    expect(h.revalidatePath).toHaveBeenCalledWith("/sitemap.xml");

    expect(await saveBlogPostAction(undefined, post("tips", { id: created.id, "title.en": "New title" }))).toEqual({ ok: true });
    expect((await prisma.blogPost.findUniqueOrThrow({ where: { id: created.id } })).title).toEqual({ en: "New title" });

    expect(await saveBlogPostAction(undefined, post("other", { certifications: "zz-999" }))).toEqual({ error: "unknown_certification" });
    expect(await saveBlogPostAction(undefined, post("tips"))).toEqual({ error: "slug_taken" });
    expect(await saveBlogPostAction(undefined, post("Bad Slug"))).toEqual({ error: "invalid" });
  });

  it("publishes now, at a Paris date, back to draft; deletes a draft only", async () => {
    await redirectOf(saveBlogPostAction(undefined, post("now")));
    await redirectOf(saveBlogPostAction(undefined, post("later")));
    const now = await prisma.blogPost.findUniqueOrThrow({ where: { slug: "now" } });
    const later = await prisma.blogPost.findUniqueOrThrow({ where: { slug: "later" } });

    expect(await setBlogStatusAction(undefined, form({ id: now.id, intent: "publish" }))).toEqual({ ok: true });
    expect(await prisma.blogPost.findUniqueOrThrow({ where: { id: now.id } })).toMatchObject({ status: "published" });
    expect(h.revalidatePath).toHaveBeenCalledWith(`/admin/blog/${now.id}`);

    // 1 July 2030, 9:00 in Paris = 7:00 UTC (summer time).
    expect(await setBlogStatusAction(undefined, form({ id: later.id, intent: "schedule", publishedAt: "2030-07-01T09:00" }))).toEqual({ ok: true });
    expect((await prisma.blogPost.findUniqueOrThrow({ where: { id: later.id } })).publishedAt?.toISOString()).toBe("2030-07-01T07:00:00.000Z");
    expect(await setBlogStatusAction(undefined, form({ id: later.id, intent: "schedule", publishedAt: "2030-02-30T09:00" }))).toEqual({ error: "invalid" });
    expect(await setBlogStatusAction(undefined, form({ id: later.id, intent: "archive" }))).toEqual({ error: "invalid" });
    expect(await setBlogStatusAction(undefined, form({ id: "no-such-post", intent: "publish" }))).toEqual({ error: "not_found" });

    expect(await setBlogStatusAction(undefined, form({ id: now.id, intent: "draft" }))).toEqual({ ok: true });
    expect(await prisma.blogPost.findUniqueOrThrow({ where: { id: now.id } })).toMatchObject({ status: "draft" });
    // Published again: its first publication date kept (its readers' order, its JSON-LD).
    const first = (await prisma.blogPost.findUniqueOrThrow({ where: { id: now.id } })).publishedAt;
    expect(await setBlogStatusAction(undefined, form({ id: now.id, intent: "publish" }))).toEqual({ ok: true });
    expect((await prisma.blogPost.findUniqueOrThrow({ where: { id: now.id } })).publishedAt).toEqual(first);
    expect(await setBlogStatusAction(undefined, form({ id: now.id, intent: "draft" }))).toEqual({ ok: true });

    // Published once: kept (put back in draft instead).
    expect(await deleteBlogPostAction(undefined, form({ id: now.id }))).toEqual({ error: "published" });
    await redirectOf(saveBlogPostAction(undefined, post("draft")));
    const draft = await prisma.blogPost.findUniqueOrThrow({ where: { slug: "draft" } });
    expect(await redirectOf(deleteBlogPostAction(undefined, form({ id: draft.id })))).toBe("/admin/blog");
    expect(await prisma.blogPost.findUnique({ where: { id: draft.id } })).toBeNull();
    expect((await prisma.auditLog.findMany({ where: { action: "blog.delete" } })).length).toBe(1);
  });
});
