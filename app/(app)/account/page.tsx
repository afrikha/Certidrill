import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { requireUser } from "@/lib/auth/guards";
import { prisma } from "@/lib/db";
import { certificationLevels } from "@/lib/exam/results";
import { Card } from "@/components/ui/card";
import { Icon, type IconName } from "@/components/icon";
import { LocaleSwitcher } from "@/components/locale-switcher";
import { LevelDisc } from "@/components/progress/progression";
import { ChangePasswordForm } from "./password-form";
import { OffersForm } from "./offers-form";

export const metadata = { title: "Account" };

/** Initials of a name, else of the e-mail address: the avatar. */
function initials(name: string | null | undefined, email: string): string {
  const words = (name ?? "").trim().split(/\s+/).filter(Boolean);
  const letters = words.length > 0 ? words.slice(0, 2).map((w) => w[0]) : [email[0]];
  return letters.join("").toUpperCase();
}

function SectionTitle({ icon, id, children }: Readonly<{ icon: IconName; id: string; children: React.ReactNode }>) {
  return (
    <h2 id={id} className="mb-4 flex items-center gap-2 font-semibold">
      <span aria-hidden className="grid size-8 place-items-center rounded-lg bg-blue-50 text-primary"><Icon name={icon} className="size-4" /></span>
      {children}
    </h2>
  );
}

export default async function AccountPage() {
  const user = await requireUser();
  const t = await getTranslations("account");
  const tc = await getTranslations("common");
  const tb = await getTranslations("billing");
  const tp = await getTranslations("progression");
  const levels = await certificationLevels(prisma, user.id, user.locale === "fr" ? "fr" : "en");
  // Advice and offers e-mails: on when the notice was given and no objection made since.
  const offers = await prisma.user.findUnique({ where: { id: user.id }, select: { offersConsentAt: true, offersOptOutAt: true } });
  return (
    <div className="space-y-6">
      <header className="flex flex-wrap items-center gap-4 rounded-2xl border border-border bg-gradient-to-br from-blue-50 via-white to-indigo-50 p-5 shadow-sm sm:p-6">
        <span aria-hidden className="grid size-16 place-items-center rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 text-xl font-bold text-white shadow-sm">
          {initials(user.name, user.email)}
        </span>
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight">{t("title")}</h1>
          {user.name && <p className="font-medium">{user.name}</p>}
          <p className="text-sm break-all text-muted-foreground"><span className="font-medium">{tc("email")}:</span> {user.email}</p>
        </div>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <Card>
            <section aria-labelledby="account-levels">
              <SectionTitle icon="award" id="account-levels">{t("myLevels")}</SectionTitle>
              {levels.length === 0 ? (
                <p className="text-sm text-muted-foreground">{t("levelsEmpty")}</p>
              ) : (
                <ul className="grid gap-3 sm:grid-cols-2" data-testid="account-levels">
                  {levels.map((p) => (
                    <li key={p.certification} className="flex items-center gap-3 rounded-xl border border-border p-3">
                      <LevelDisc n={p.level.n} className="size-11 text-lg" />
                      <div className="min-w-0">
                        <p className="font-mono text-xs font-semibold text-muted-foreground uppercase">{p.certification}</p>
                        <p className="font-semibold">{tp("level", { n: p.level.n, max: p.levels })} — {p.title}</p>
                        <p className="text-xs text-muted-foreground tabular-nums">{p.xp} XP</p>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
              <Link href="/dashboard" className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                {t("toDashboard")} <Icon name="arrow" className="size-4" />
              </Link>
            </section>
          </Card>
          <Card>
            <section aria-labelledby="account-security">
              <SectionTitle icon="lock" id="account-security">{t("changePassword")}</SectionTitle>
              <ChangePasswordForm />
            </section>
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <section aria-labelledby="account-billing">
              <SectionTitle icon="card" id="account-billing">{tb("billingLink")}</SectionTitle>
              <p className="text-sm text-muted-foreground">{t("billingHelp")}</p>
              <Link href="/account/billing" className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary hover:underline">
                {tb("billingLink")} <Icon name="arrow" className="size-4" />
              </Link>
            </section>
          </Card>
          <Card>
            <section aria-labelledby="account-preferences">
              <SectionTitle icon="settings" id="account-preferences">{t("preferences")}</SectionTitle>
              <div className="flex items-center gap-3 text-sm">{tc("language")} <LocaleSwitcher /></div>
              <p className="mt-2 text-xs text-muted-foreground">{t("languageHelp")}</p>
              <OffersForm on={!!offers?.offersConsentAt && !offers.offersOptOutAt} />
            </section>
          </Card>
        </div>
      </div>
    </div>
  );
}
