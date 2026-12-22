import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { requireAdmin } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";
import { Icon } from "@/components/icon";
import { ADMIN_SECTIONS, type AdminSection } from "./admin-nav";
import { upcomingCount } from "@/lib/exam-dates/admin";
import { CONVERSION_KINDS } from "@/lib/conversion";

export const dynamic = "force-dynamic";

const DAY_MS = 86_400_000;

/** The home of the back office: one card per section, with what needs attention. */
export default async function AdminHomePage() {
  await requireAdmin();
  const t = await getTranslations("admin");
  const now = new Date();
  const weekAgo = new Date(now.getTime() - 7 * DAY_MS);
  const [certifications, active, published, review, reports, chapters, chaptersPublished, posts, postsPublished, users, newUsers, logins, rights, outcomes, newQuotes, organizations, examDates, conversionSent] = await Promise.all([
    prisma.certification.count(),
    prisma.certification.count({ where: { active: true } }),
    prisma.question.count({ where: { status: "published" } }),
    prisma.question.count({ where: { status: "needs_review" } }),
    prisma.questionReport.count({ where: { status: "open" } }),
    prisma.courseChapter.count(),
    prisma.courseChapter.count({ where: { status: "published" } }),
    prisma.blogPost.count(),
    prisma.blogPost.count({ where: { status: "published" } }),
    prisma.user.count(),
    prisma.user.count({ where: { createdAt: { gte: weekAgo } } }),
    prisma.loginEvent.count({ where: { createdAt: { gte: weekAgo }, kind: { not: "failed" } } }),
    prisma.entitlement.count({ where: { revokedAt: null, startsAt: { lte: now }, expiresAt: { gt: now } } }),
    prisma.examOutcome.count(),
    prisma.quoteRequest.count({ where: { status: "new" } }),
    prisma.organization.count(),
    upcomingCount(prisma, now),
    prisma.emailOutbox.count({ where: { kind: { in: [...CONVERSION_KINDS] }, status: "sent", sentAt: { gte: weekAgo } } }),
  ]);
  // Each card's figures, by name.
  const stats: Record<AdminSection, Record<string, string>> = {
    certifications: { active: t("stat_active", { active, total: certifications }) },
    questions: { questions: t("stat_questions", { published, review }), reports: t("stat_reports", { n: reports }) },
    course: { chapters: t("stat_chapters", { published: chaptersPublished, total: chapters }) },
    blog: { posts: t("stat_blog", { published: postsPublished, drafts: posts - postsPublished }) },
    users: { users: t("stat_users", { total: users, recent: newUsers }) },
    activity: { logins: t("stat_logins", { n: logins }) },
    billing: { rights: t("stat_rights", { n: rights }) },
    calibration: { outcomes: t("stat_outcomes", { n: outcomes }) },
    quotes: { quotes: t("stat_quotes", { n: newQuotes }) },
    business: { organizations: t("stat_organizations", { n: organizations }) },
    "exam-dates": { upcoming: t("stat_examDates", { n: examDates }) },
    conversion: { sent: t("stat_conversion", { n: conversionSent }) },
  };

  // What needs the administrator: questions to review, open reports, new quote requests.
  const attention: Partial<Record<AdminSection, boolean>> = { questions: review > 0 || reports > 0, quotes: newQuotes > 0 };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight">{t("homeTitle")}</h1>
        <p className="mt-1 text-muted-foreground">{t("homeIntro")}</p>
      </header>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4" data-testid="admin-home">
        {ADMIN_SECTIONS.map(({ key, icon }) => (
          <li key={key}>
            <Link
              href={`/admin/${key}`}
              className="group flex h-full flex-col rounded-xl border border-border bg-background p-5 shadow-sm shadow-slate-900/5 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <span className="flex items-center justify-between">
                <span aria-hidden className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white shadow-sm"><Icon name={icon} /></span>
                {attention[key] && <span className="size-2.5 rounded-full bg-amber-500" aria-hidden />}
              </span>
              <span className="mt-4 font-semibold group-hover:text-primary">{t(key)}</span>
              <span className="mt-1 text-sm text-muted-foreground">{t(`card_${key}`)}</span>
              <span className="mt-auto space-y-0.5 pt-4 text-xs font-medium text-foreground/80">
                {Object.entries(stats[key]).map(([name, line]) => <span key={name} className="block">{line}</span>)}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
