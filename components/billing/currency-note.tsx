import type { ReactNode } from "react";
import { getTranslations } from "next-intl/server";

/** The DB-IP link of the note. */
function DbIpLink(chunks: ReactNode) {
  return (
    <a href="https://db-ip.com" className="underline underline-offset-2 hover:text-foreground" rel="noopener">
      {chunks}
    </a>
  );
}

/**
 * Why the prices are in this currency: euros in the euro area, US dollars
 * elsewhere, by the visitor's location (lib/billing/zone.ts). It also links to
 * DB-IP, whose free database finds the country: its licence (CC BY 4.0) asks
 * for that link on the pages that use it.
 */
export async function CurrencyNote({ className }: Readonly<{ className?: string }>) {
  const t = await getTranslations("billing");
  return (
    <p className={className} data-testid="currency-note">
      {t.rich("currencyNote", { link: DbIpLink })}
    </p>
  );
}
