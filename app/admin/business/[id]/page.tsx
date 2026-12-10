import Link from "next/link";
import { notFound } from "next/navigation";
import { getFormatter, getTranslations } from "next-intl/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/guards";
import { grantState, lastDay, organizationDetail } from "@/lib/business/grants";
import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import { ExtendForm, GrantForm, ImportForm, OrganizationForm, RevokeForm } from "../forms";

export const metadata = { title: "Organization" };

const stateTone = {
  active: "bg-success/15 text-success",
  upcoming: "bg-blue-100 text-blue-900",
  pending: "bg-amber-100 text-amber-900",
  ended: "bg-muted",
  revoked: "bg-muted line-through",
} as const;

/** One organization: its details, the forms to give, import, extend and withdraw access, and every access. */
export default async function AdminOrganizationPage({ params }: Readonly<{ params: Promise<{ id: string }> }>) {
  // Checked here too: layouts are not re-run on every navigation (Next.js guidance).
  await requireAdmin();
  const { id } = await params;
  const organization = await organizationDetail(prisma, id);
  if (!organization) notFound();
  const t = await getTranslations("businessAdmin");
  const format = await getFormatter();
  const now = new Date();
  const today = now.toISOString().slice(0, 10);
  const certifications = await prisma.certification.findMany({ where: { active: true }, select: { code: true, title: true }, orderBy: { code: "asc" } });
  const day = (d: Date | string) => format.dateTime(typeof d === "string" ? new Date(`${d}T00:00:00Z`) : d, { dateStyle: "medium", timeZone: "UTC" });
  const { grants, ...details } = organization;
  return (
    <div className="space-y-6">
      <div>
        <Link href="/admin/business" className="text-sm text-primary underline">← {t("back")}</Link>
        <h1 className="mt-2 text-2xl font-bold">{organization.name}</h1>
      </div>
      <Card><OrganizationForm organization={{ id: details.id, name: details.name, contact: details.contact, notes: details.notes }} /></Card>
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h2 className="font-semibold">{t("grantTitle")}</h2>
          <p className="mb-4 mt-1 text-sm text-muted-foreground">{t("grantIntro")}</p>
          <GrantForm organizationId={organization.id} certifications={certifications} today={today} />
        </Card>
        <div className="space-y-6">
          <Card>
            <h2 className="font-semibold">{t("importTitle")}</h2>
            <p className="mb-4 mt-1 text-sm text-muted-foreground">{t("importIntro")}</p>
            <ImportForm organizationId={organization.id} />
          </Card>
          <Card>
            <h2 className="font-semibold">{t("extendTitle")}</h2>
            <p className="mb-4 mt-1 text-sm text-muted-foreground">{t("extendIntro")}</p>
            <ExtendForm organizationId={organization.id} today={today} />
          </Card>
          <Card>
            <h2 className="font-semibold">{t("revokeAllTitle")}</h2>
            <p className="mb-4 mt-1 text-sm text-muted-foreground">{t("revokeAllIntro")}</p>
            <RevokeForm organizationId={organization.id} />
          </Card>
        </div>
      </div>
      <Card className="overflow-x-auto p-0">
        <h2 className="px-4 pt-4 font-semibold">{t("grantsTitle")}</h2>
        {grants.length === 0 ? (
          <p className="p-4 text-sm text-muted-foreground">{t("noGrants")}</p>
        ) : (
          <table className="mt-2 w-full text-left text-sm" data-testid="business-grants">
            <thead className="bg-muted">
              <tr>
                <th scope="col" className="px-4 py-2">{t("colEmail")}</th>
                <th scope="col" className="px-4 py-2">{t("colCertification")}</th>
                <th scope="col" className="px-4 py-2">{t("colDates")}</th>
                <th scope="col" className="px-4 py-2">{t("colState")}</th>
                <th scope="col" className="px-4 py-2"><span className="sr-only">{t("revoke")}</span></th>
              </tr>
            </thead>
            <tbody>
              {grants.map((g) => {
                const state = grantState(g, now);
                return (
                  <tr key={g.id} className="border-t border-border" data-grant-state={state}>
                    <td className="px-4 py-2">{g.email}</td>
                    <td className="px-4 py-2 font-mono uppercase">{g.certification.code}</td>
                    <td className="whitespace-nowrap px-4 py-2">{t("dates", { start: day(g.startsAt), end: day(lastDay(g.endsAt)) })}</td>
                    <td className="px-4 py-2"><span className={cn("rounded px-1.5 text-xs", stateTone[state])}>{t(`state_${state}`)}</span></td>
                    <td className="px-4 py-2 text-right">
                      {state !== "revoked" && state !== "ended" && <RevokeForm organizationId={organization.id} grantId={g.id} />}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        )}
      </Card>
    </div>
  );
}
