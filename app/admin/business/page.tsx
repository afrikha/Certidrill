import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/guards";
import { listOrganizations } from "@/lib/business/grants";
import { Card } from "@/components/ui/card";
import { OrganizationForm } from "./forms";

export const metadata = { title: "Organizations" };

/** The companies that give their people access, with how many accesses are in force. */
export default async function AdminBusinessPage() {
  // Checked here too: layouts are not re-run on every navigation (Next.js guidance).
  await requireAdmin();
  const t = await getTranslations("businessAdmin");
  const organizations = await listOrganizations(prisma);
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold">{t("organizationsTitle")}</h1>
        <p className="mt-1 max-w-3xl text-sm text-muted-foreground">{t("organizationsIntro")}</p>
      </div>
      <Card className="p-0">
        {organizations.length === 0 ? (
          <p className="p-4 text-sm text-muted-foreground">{t("noOrganizations")}</p>
        ) : (
          <ul className="divide-y divide-border" data-testid="organizations">
            {organizations.map((o) => (
              <li key={o.id} className="flex flex-wrap items-baseline justify-between gap-2 px-4 py-3 text-sm">
                <Link href={`/admin/business/${o.id}`} className="font-semibold text-primary underline">{o.name}</Link>
                <span className="text-muted-foreground">{t("orgCounts", { people: o.people, grants: o.grants, pending: o.pending })}</span>
              </li>
            ))}
          </ul>
        )}
      </Card>
      <Card>
        <h2 className="mb-4 font-semibold">{t("newOrganization")}</h2>
        <OrganizationForm />
      </Card>
    </div>
  );
}
