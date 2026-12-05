import { useTranslations } from "next-intl";
import type { Verdict } from "@/lib/progress/readiness";
import { Icon } from "@/components/icon";
import { cn } from "@/lib/utils";

/** Colour of each readiness verdict on the banner's dark background. */
const VERDICT: Record<Verdict, string> = {
  not_ready: "bg-red-400/20 text-red-100 ring-red-300/40",
  progressing: "bg-amber-400/20 text-amber-100 ring-amber-300/40",
  almost: "bg-sky-400/20 text-sky-100 ring-sky-300/40",
  ready: "bg-emerald-400/25 text-emerald-100 ring-emerald-300/40",
};

/** Share of the way to the next level, 0–1 (1 at the top level). */
function xpShare(xp: number, level: { from: number; next: number | null }): number {
  if (level.next === null) return 1;
  return Math.min(1, Math.max(0, (xp - level.from) / (level.next - level.from)));
}

/** Ring of the XP toward the next level, around the level number. Decorative: the level is written next to it. */
function LevelRing({ n, share }: Readonly<{ n: number; share: number }>) {
  const r = 30;
  const length = 2 * Math.PI * r;
  return (
    <svg viewBox="0 0 72 72" aria-hidden className="size-20 shrink-0 -rotate-90 sm:size-24">
      <circle cx="36" cy="36" r={r} fill="none" strokeWidth="7" className="stroke-white/15" />
      <circle cx="36" cy="36" r={r} fill="none" strokeWidth="7" strokeLinecap="round" className="stroke-amber-300" strokeDasharray={`${Math.max(0.02, share) * length} ${length}`} />
      <text x="36" y="36" textAnchor="middle" dominantBaseline="central" className="rotate-90 fill-white text-[22px] font-bold" style={{ transformOrigin: "36px 36px" }}>{n}</text>
    </svg>
  );
}

function Stat({ icon, label, children, testId }: Readonly<{ icon: Parameters<typeof Icon>[0]["name"]; label: string; children: React.ReactNode; testId?: string }>) {
  return (
    <div className="flex flex-col-reverse gap-1 rounded-xl bg-white/10 p-3 ring-1 ring-inset ring-white/15" data-testid={testId}>
      <dt className="flex items-center gap-1.5 text-xs text-blue-100"><Icon name={icon} className="size-3.5" />{label}</dt>
      <dd className="text-xl font-bold tabular-nums">{children}</dd>
    </div>
  );
}

/**
 * Top of the dashboard: the greeting, then the level of the certification
 * shown (from the first visit, before any exam), its readiness and last score,
 * and what to do next.
 */
export function LevelHero({ name, certification, progression, readiness, last, exams, badges, picker, actions }: Readonly<{
  name: string;
  certification: { code: string; title: string; format: string } | null;
  progression: { xp: number; level: { n: number; from: number; next: number | null }; levels: number; title: string; nextTitle: string | null } | null;
  readiness: { index: number; verdict: Verdict } | null;
  last: { score: number; max: number; passed: boolean } | null;
  exams: number;
  badges: { earned: number; total: number } | null;
  /** The certification picker, when there are several. */
  picker?: React.ReactNode;
  actions?: React.ReactNode;
}>) {
  const t = useTranslations("dashboard");
  const tp = useTranslations("progression");
  const tr = useTranslations("readiness");
  const p = progression;
  const share = p ? xpShare(p.xp, p.level) : 0;
  const format = certification?.format === "performance" ? "performance" : "other";
  return (
    <section aria-labelledby="dashboard-title" className="relative isolate overflow-hidden rounded-2xl bg-gradient-to-br from-blue-700 via-indigo-700 to-indigo-900 p-5 text-white shadow-lg shadow-indigo-950/20 sm:p-8" data-testid="level-hero">
      <div aria-hidden className="absolute -top-24 -right-16 -z-10 size-72 rounded-full bg-sky-400/30 blur-3xl" />
      <div aria-hidden className="absolute -bottom-28 -left-10 -z-10 size-72 rounded-full bg-fuchsia-400/20 blur-3xl" />

      <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
        <div className="min-w-0">
          {certification && (
            <p className="inline-flex max-w-full items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-blue-50 ring-1 ring-inset ring-white/20">
              <span className="font-mono font-semibold uppercase">{certification.code}</span>
              <span className="truncate">{certification.title}</span>
            </p>
          )}
          <h1 id="dashboard-title" className="mt-3 text-2xl font-bold tracking-tight sm:text-3xl">{t("welcome", { name })}</h1>
        </div>
        {picker}
      </div>

      {p && (
        <div className="mt-6 flex items-center gap-4 sm:gap-6">
          <LevelRing n={p.level.n} share={share} />
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold tracking-wider text-blue-200 uppercase">{t("currentLevel")}</p>
            <p className="mt-0.5 text-lg font-bold sm:text-2xl" data-testid="hero-level">
              {tp("level", { n: p.level.n, max: p.levels })} — {p.title}
            </p>
            <div className="mt-2 h-2.5 max-w-xl overflow-hidden rounded-full bg-white/15" aria-hidden>
              <div className="h-full rounded-full bg-gradient-to-r from-amber-300 to-yellow-200" style={{ width: `${Math.round(share * 100)}%` }} />
            </div>
            <p className="mt-1.5 text-sm text-blue-100" data-testid="hero-xp">
              {p.level.next === null ? tp("maxLevel", { xp: p.xp }) : tp("toNext", { xp: p.xp, next: p.level.next, missing: p.level.next - p.xp })}
              {p.nextTitle && <span className="hidden sm:inline"> · {tp("nextTitle", { title: p.nextTitle })}</span>}
            </p>
          </div>
        </div>
      )}
      {exams === 0 && certification && <p className="mt-4 max-w-2xl text-sm text-blue-100">{t("heroFirst", { format })}</p>}

      {certification && (
        <dl className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          <Stat icon="gauge" label={t("colReadiness")} testId="hero-readiness">
            {readiness ? (
              <span className="flex flex-wrap items-baseline gap-2">
                {readiness.index}<span className="text-sm font-normal text-blue-200">/100</span>
                <span className={cn("rounded-full px-2 py-0.5 text-xs font-semibold ring-1 ring-inset", VERDICT[readiness.verdict])}>{tr(`verdict_${readiness.verdict}`)}</span>
              </span>
            ) : "—"}
          </Stat>
          <Stat icon="target" label={t("lastScore")}>
            {last ? (
              <span className="flex flex-wrap items-baseline gap-2">
                {last.score}<span className="text-sm font-normal text-blue-200">/{last.max}</span>
                <span className={cn("text-xs font-semibold", last.passed ? "text-emerald-200" : "text-red-200")}>{last.passed ? `✓ ${t("passed")}` : `✗ ${t("failed")}`}</span>
              </span>
            ) : "—"}
          </Stat>
          <Stat icon="quiz" label={t("statExams", { format })}>{exams}</Stat>
          <Stat icon="award" label={t("totalBadges")}>{badges ? <>{badges.earned}<span className="text-sm font-normal text-blue-200">/{badges.total}</span></> : "—"}</Stat>
        </dl>
      )}

      {actions && <div className="mt-6 flex flex-wrap gap-3">{actions}</div>}
    </section>
  );
}
