import Link from "next/link";
import { notFound } from "next/navigation";
import { getFormatter, getTranslations } from "next-intl/server";
import { requireAdmin } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";
import { blogPostForAdmin, wasSeen } from "@/lib/blog";
import { parisInput } from "@/lib/blog-dates";
import { courseHtml } from "@/lib/course/render";
import { locales, type Locale } from "@/lib/i18n/config";
import { blogPostPath, localizedPath } from "@/lib/i18n/routing";
import { Alert, Card } from "@/components/ui/card";
import { CodeCopy } from "@/components/course/code-copy";
import { VideoPlayers } from "@/components/blog/video-players";
import { BlogDeleteForm, BlogPostForm, BlogStatusForm } from "../forms";

export const metadata = { title: "Blog post" };
export const dynamic = "force-dynamic";

/** The body in one language, as readers get it (same rendering as the public page). */
async function preview(id: string, version: Date, markdown: string, locale: Locale) {
  const [t, tBlog] = await Promise.all([getTranslations({ locale, namespace: "course" }), getTranslations({ locale, namespace: "blog" })]);
  return courseHtml({ key: `blog-admin:${id}`, contentHash: version.toISOString(), markdown }, locale, {
    table: t("table"),
    copy: t("copy"),
    video: { play: (title) => tBlog("videoPlay", { title }), fallback: tBlog("videoFallback"), notice: tBlog("videoNotice") },
  });
}

/** A post: its status and publication, its text in each language, and a preview of what readers see. */
export default async function AdminBlogPostPage({ params, searchParams }: Readonly<{ params: Promise<{ id: string }>; searchParams: Promise<{ created?: string }> }>) {
  await requireAdmin();
  const [{ id }, sp] = await Promise.all([params, searchParams]);
  const post = await blogPostForAdmin(prisma, id);
  if (!post) notFound();
  const [t, tCourse, format] = await Promise.all([getTranslations("blogAdmin"), getTranslations("course"), getFormatter()]);
  const html = Object.fromEntries(await Promise.all(post.languages.map(async (l) => [l, await preview(post.id, post.updatedAt, post.body[l]!, l)] as const))) as Partial<Record<Locale, string>>;
  const published = post.status === "published";
  const now = new Date();
  const seen = wasSeen(post, now);
  const live = published && seen;
  const date = (d: Date) => format.dateTime(d, { dateStyle: "long", timeStyle: "short" });

  return (
    <div className="space-y-8">
      <p className="text-sm"><Link href="/admin/blog" className="text-primary underline">← {t("back")}</Link></p>
      {sp.created && <Alert tone="success">{t("createdNotice")}</Alert>}
      <header className="space-y-2">
        <h1 className="text-2xl font-bold">{post.title.en || post.title.fr || post.slug}</h1>
        <p className="text-sm" data-testid="blog-admin-status">
          {!published && t("isDraft")}
          {published && !live && t("isScheduled", { date: date(post.publishedAt!) })}
          {live && t("isLive", { date: date(post.publishedAt!) })}
        </p>
        {live && (
          <p className="flex flex-wrap gap-3 text-sm">
            {post.languages.map((l) => (
              // No prefetch: a full prefetch of a dynamic page carries no next-router-prefetch header, so the
              // proxy would take it for a page read and switch the session's language (lib/i18n/cookie.ts).
              <Link key={l} href={localizedPath(l, blogPostPath(post.slug))} prefetch={false} className="text-primary underline">{t("viewIn", { language: l.toUpperCase() })}</Link>
            ))}
          </p>
        )}
      </header>

      <Card className="space-y-3">
        <h2 className="font-semibold">{t("publication")}</h2>
        {post.languages.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t("noLanguage")}</p>
        ) : (
          <BlogStatusForm id={post.id} published={published} publishedAt={parisInput(post.publishedAt ?? now)} />
        )}
      </Card>

      <BlogPostForm
        key={post.updatedAt.toISOString()}
        values={{ id: post.id, slug: post.slug, slugLocked: seen, certifications: post.certifications, title: post.title, description: post.description, body: post.body }}
      />

      {post.languages.length > 0 && (
        <section className="space-y-4 border-t border-border pt-6" aria-labelledby="blog-preview">
          <h2 id="blog-preview" className="text-lg font-semibold">{t("preview")}</h2>
          <div className="grid gap-6 lg:grid-cols-2">
            {locales.filter((l) => html[l]).map((l) => (
              <article key={l} lang={l} className="min-w-0 space-y-3 rounded-xl border border-border p-4" data-testid={`blog-preview-${l}`}>
                <p className="text-xs font-semibold uppercase text-muted-foreground">{l}</p>
                <h3 className="text-2xl font-bold">{post.title[l]}</h3>
                <p className="text-sm text-muted-foreground">{post.description[l]}</p>
                <div className="prose-q prose-course prose-blog" dangerouslySetInnerHTML={{ __html: html[l]! }} />
              </article>
            ))}
          </div>
        </section>
      )}

      {!seen && (
        <Card className="space-y-3">
          <h2 className="font-semibold">{t("deleteTitle")}</h2>
          <BlogDeleteForm id={post.id} />
        </Card>
      )}
      <CodeCopy copied={tCourse("copied")} />
      <VideoPlayers />
    </div>
  );
}
