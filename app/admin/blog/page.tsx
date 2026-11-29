import Link from "next/link";
import { getFormatter, getTranslations } from "next-intl/server";
import { requireAdmin } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";
import { blogPostsForAdmin } from "@/lib/blog";
import { buttonClasses } from "@/components/ui/button";

export const metadata = { title: "Blog" };
export const dynamic = "force-dynamic";

/** Every blog post, the latest changed first: status, languages, publication date. */
export default async function AdminBlogPage() {
  // Checked here too: layouts are not re-run on every navigation (Next.js guidance).
  await requireAdmin();
  const [t, format, posts] = await Promise.all([getTranslations("blogAdmin"), getFormatter(), blogPostsForAdmin(prisma)]);
  const now = new Date();
  const date = (d: Date) => format.dateTime(d, { dateStyle: "medium", timeStyle: "short" });
  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">{t("title")}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{t("intro")}</p>
        </div>
        <Link href="/admin/blog/new" className={buttonClasses("primary")}>{t("new")}</Link>
      </header>
      {posts.length === 0 ? (
        <p className="text-sm text-muted-foreground">{t("none")}</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-border text-xs uppercase text-muted-foreground">
              <tr>
                <th scope="col" className="py-2 pr-4">{t("postTitle")}</th>
                <th scope="col" className="py-2 pr-4">{t("languages")}</th>
                <th scope="col" className="py-2 pr-4">{t("status")}</th>
                <th scope="col" className="py-2 pr-4">{t("updatedAt")}</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((p) => {
                const scheduled = p.status === "published" && p.publishedAt && p.publishedAt > now;
                return (
                  <tr key={p.id} className="border-b border-border/60 align-top" data-testid="admin-blog-row">
                    <td className="py-2 pr-4">
                      <Link href={`/admin/blog/${p.id}`} className="font-medium text-primary underline">{p.title.en || p.title.fr || p.slug}</Link>
                      <p className="font-mono text-xs text-muted-foreground">{p.slug}</p>
                    </td>
                    <td className="py-2 pr-4 font-mono text-xs uppercase">{p.languages.join(" · ") || "—"}</td>
                    <td className="py-2 pr-4">
                      {scheduled ? t("scheduledFor", { date: date(p.publishedAt!) }) : t(`status_${p.status}`)}
                      {p.status === "published" && !scheduled && p.publishedAt && <p className="text-xs text-muted-foreground">{date(p.publishedAt)}</p>}
                    </td>
                    <td className="py-2 pr-4 text-muted-foreground">{date(p.updatedAt)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
