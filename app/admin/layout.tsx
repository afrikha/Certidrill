import { getFormatter, getTranslations } from "next-intl/server";
import { requireAdmin } from "@/lib/auth/guards";
import { SiteFooter, SiteHeader } from "@/components/site-header";
import { appVersion, STARTED_AT } from "@/lib/version";
import { geoDatabaseReady } from "@/lib/billing/zone";
import { AdminNav } from "./admin-nav";

/** Behind sign-in: kept out of search results. */
export { NO_INDEX as metadata } from "@/lib/seo";

export default async function AdminLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  await requireAdmin();
  const t = await getTranslations("admin");
  const format = await getFormatter();
  return (
    <>
      <SiteHeader />
      <div className="mx-auto max-w-6xl px-4 py-8">
        <AdminNav />
        {/* Without the country database, every visitor sees the prices in US dollars (lib/billing/zone.ts). */}
        {!geoDatabaseReady() && (
          <p role="alert" className="mb-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-950" data-testid="geoip-missing">
            {t("geoipMissing")}
          </p>
        )}
        <main id="main">{children}</main>
        {/* The deployed version, for the administrators only (not in the public footer). */}
        <p className="mt-10 flex items-center gap-1.5 border-t border-border pt-3 text-xs text-muted-foreground" data-testid="app-version">
          {t("version", { version: appVersion(), started: format.dateTime(STARTED_AT, { dateStyle: "medium", timeStyle: "short" }) })}
        </p>
      </div>
      <SiteFooter />
    </>
  );
}
