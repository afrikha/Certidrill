import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { requireAdmin } from "@/lib/auth/guards";
import { BlogPostForm } from "../forms";

export const metadata = { title: "New blog post" };

/** A new post, saved as a draft. */
export default async function NewBlogPostPage() {
  await requireAdmin();
  const t = await getTranslations("blogAdmin");
  return (
    <div className="space-y-6">
      <p className="text-sm"><Link href="/admin/blog" className="text-primary underline">← {t("back")}</Link></p>
      <h1 className="text-2xl font-bold">{t("new")}</h1>
      <BlogPostForm values={{ slug: "", slugLocked: false, certifications: [], title: {}, description: {}, body: {} }} />
    </div>
  );
}
