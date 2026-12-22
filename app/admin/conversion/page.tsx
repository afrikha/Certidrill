import { getTranslations } from "next-intl/server";
import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth/guards";
import { conversionStats, PURCHASE_DAYS } from "@/lib/conversion/admin";
import { CONSENT_VIA, OPT_OUT_VIA } from "@/lib/conversion";
import { Card } from "@/components/ui/card";

export const metadata = { title: "Advice and offers e-mails" };
export const dynamic = "force-dynamic";

/** Advice and offers e-mails (lib/conversion): totals by e-mail, no personal data, no export. */
export default async function ConversionAdminPage() {
  // Checked here too: layouts are not re-run on every navigation (Next.js guidance).
  await requireAdmin();
  const t = await getTranslations("conversionAdmin");
  const stats = await conversionStats(prisma);
  const th = "py-2 pr-3 font-medium";
  const td = "py-2 pr-3 tabular-nums";
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">{t("title")}</h1>
      <p className="text-sm text-muted-foreground">{t("intro")}</p>
      <Card className="overflow-x-auto" data-testid="conversion-kinds">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className={th}>{t("email")}</th>
              <th scope="col" className={th}>{t("pending")}</th>
              <th scope="col" className={th}>{t("sent")}</th>
              <th scope="col" className={th}>{t("skipped")}</th>
              <th scope="col" className={th}>{t("clicks")}</th>
              <th scope="col" className={th}>{t("purchases", { days: PURCHASE_DAYS })}</th>
            </tr>
          </thead>
          <tbody>
            {stats.kinds.map((k) => (
              <tr key={k.kind} className="border-b border-border" data-kind={k.kind}>
                <th scope="row" className="py-2 pr-3 font-medium">{t(`kind_${k.kind}`)}</th>
                <td className={td}>{k.pending}</td>
                <td className={td}>{k.sent}</td>
                <td className={td}>{k.skipped}</td>
                <td className={td}>{k.clicks}</td>
                <td className={td}>{k.purchases}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-3 text-xs text-muted-foreground">{t("help")}</p>
      </Card>
      <Card data-testid="conversion-notices">
        <h2 className="mb-2 font-semibold">{t("noticesTitle")}</h2>
        <p className="text-sm">{t("notices", { n: stats.notices })}</p>
        <ul className="mt-2 space-y-1 text-sm">
          {CONSENT_VIA.map((via) => (
            <li key={`consent-${via}`} data-consent-via={via}>{t(`consents_${via}`, { n: stats.consents[via] })}</li>
          ))}
          {OPT_OUT_VIA.map((via) => (
            <li key={via} data-via={via}>{t(`objections_${via}`, { n: stats.objections[via] })}</li>
          ))}
        </ul>
      </Card>
    </div>
  );
}
