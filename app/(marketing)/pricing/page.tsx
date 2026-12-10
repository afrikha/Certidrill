import type { Metadata } from "next";
import Link from "next/link";
import { getFormatter, getLocale, getTranslations } from "next-intl/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/db";
import { readSwitches } from "@/lib/settings";
import { freeExamQuota } from "@/lib/access";
import { getOffers, onlineOffer, type Offer } from "@/lib/access/offers";
import { passPricing } from "@/lib/billing/checkout";
import { userSubscriptions } from "@/lib/billing/subscriptions";
import { stripeApi } from "@/lib/billing/stripe";
import { pageCurrency } from "@/lib/billing/page-currency";
import { BuyPass } from "@/components/billing/buy-pass";
import { CurrencyNote } from "@/components/billing/currency-note";
import { taxLabelKey } from "@/lib/billing/terms";
import { buttonClasses } from "@/components/ui/button";
import { Icon } from "@/components/icon";
import { defaultLocale, isLocale } from "@/lib/i18n/config";
import { BUSINESS_PATH, localizedPath } from "@/lib/i18n/routing";
import { activeCodes, publicPageMetadata } from "@/lib/seo";
import { groupByVendor } from "@/lib/vendors";
import { activeCatalog, joinNames } from "@/lib/catalog";

export async function generateMetadata(): Promise<Metadata> {
  const [locale, t, codes, catalog] = await Promise.all([getLocale(), getTranslations("seo"), activeCodes(), activeCatalog()]);
  const vendors = joinNames(locale, catalog.vendors.map((v) => v.name));
  return publicPageMetadata({ locale: isLocale(locale) ? locale : defaultLocale, path: "/pricing", title: t("pricingTitle", { codes, vendors }), description: t("pricingDescription"), imageAlt: t("shareImageAlt") });
}
export const dynamic = "force-dynamic";

const FAQ = ["secure", "one", "extend", "end"] as const;

/**
 * The offers on sale and their prices, from the plan table (specs des offres
 * §7). The monthly subscription to a certification is taken here once online
 * payment is open; other offers come with their lots.
 */
export default async function PricingPage({ searchParams }: Readonly<{ searchParams: Promise<{ certification?: string | string[] }> }>) {
  const sp = await searchParams;
  const current = await getLocale();
  const locale = isLocale(current) ? current : defaultLocale;
  const t = await getTranslations("billing");
  const tHome = await getTranslations("home");
  const tOffer = await getTranslations("offer");
  const format = await getFormatter();
  const session = await auth();
  // Euros in the euro area, US dollars elsewhere (lib/billing/zone.ts).
  const currency = await pageCurrency(session?.user?.id);
  const [offers, quota, { signupOpen }] = await Promise.all([getOffers(prisma, currency), freeExamQuota(prisma), readSwitches(prisma)]);
  const pass = onlineOffer(offers);
  const monthly = pass?.kind === "monthly";
  const others = offers.filter((o) => o !== pass && o.kind !== "pass");
  const [pricing, subscribed] = await Promise.all([
    pass ? passPricing(prisma, pass.code, stripeApi(), currency) : null,
    // The certifications already subscribed to: greyed out in the choice.
    monthly && session?.user?.id ? userSubscriptions(prisma, session.user.id).then((list) => list.map((s) => s.certification.code)) : [],
  ]);
  const buyable = (pricing?.buyable.length ?? 0) > 0;
  const money = (cents: number, currency: string) => format.number(cents / 100, { style: "currency", currency: currency.toUpperCase() });
  const range = pricing?.range;
  // The Pass is priced per certification: "from X" when the prices differ, and the list below.
  const perCertification = !!range && range.min !== range.max;
  const price = (o: Offer) => {
    if (o !== pass || !range) return money(o.amountCents, o.currency);
    return perCertification ? tOffer("priceFrom", { price: money(range.min, range.currency) }) : money(range.min, range.currency);
  };
  const perPeriod = (amount: string) => (monthly ? tOffer("perMonth", { price: amount }) : amount);
  const certifications = (pricing?.buyable ?? []).map((c) => ({ code: c.code, title: c.title, vendor: c.vendor, amountCents: c.amountCents, currency: c.currency }));
  // The Pass of each vendor together; a vendor's name above its rows once there are several.
  const priceGroups = groupByVendor(pricing?.prices ?? []);
  const tax = (o: Offer) => tOffer(taxLabelKey(o.taxBehavior));
  const freeExams = quota === null ? null : tHome("freeExams", { count: quota });
  const signIn = signupOpen ? { href: "/signup", label: t("signUpToBuy") } : { href: "/login", label: t("signInToBuy") };

  return (
    <div className="mx-auto max-w-5xl px-4 py-16">
      <div className="text-center">
        <h1 className="text-4xl font-bold tracking-tight">{t("pricingTitle")}</h1>
        <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">{t("pricingSubtitle")}</p>
      </div>

      <ul className="mx-auto mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <li className="flex flex-col rounded-2xl border border-border p-8">
          <h2 className="text-lg font-semibold">{tHome("free")}</h2>
          <p className="mt-4 text-4xl font-bold tracking-tight">{format.number(0, { style: "currency", currency: (offers[0]?.currency ?? "eur").toUpperCase(), maximumFractionDigits: 0 })}</p>
          <p className="mt-1 text-sm text-muted-foreground">{tHome("freeTerms")}</p>
          <ul className="mt-6 space-y-3 text-sm">
            {[freeExams, tHome("freeCorrection"), tHome("freeCourse"), tHome("freeProgress")].filter(Boolean).map((b) => (
              <li key={b} className="flex gap-3"><Icon name="check" className="size-5 shrink-0 text-success" />{b}</li>
            ))}
          </ul>
        </li>
        {pass && (
          <li className="relative flex flex-col rounded-2xl border-2 border-primary p-8 shadow-lg shadow-blue-900/10" data-offer={pass.code}>
            <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-0.5 text-xs font-semibold text-primary-foreground">{tHome("popular")}</span>
            <h2 className="text-lg font-semibold">{tOffer(`name_${pass.kind}`)}</h2>
            <p className="mt-4 text-4xl font-bold tracking-tight tabular-nums">{perPeriod(price(pass))}</p>
            <p className="mt-1 text-sm text-muted-foreground">{monthly ? tOffer("termsMonthly", { tax: tax(pass) }) : tOffer("termsPass", { tax: tax(pass), days: pass.durationDays ?? 0 })}</p>
            <p className="mt-3 text-sm">{tOffer(`scope_${pass.kind}`)}</p>
            <ul className="mt-6 space-y-3 text-sm">
              {(["benefitExams", "benefitCorrection", "benefitCourse", "benefitProgress", "benefitTime"] as const).map((k) => (
                <li key={k} className="flex gap-3"><Icon name="check" className="size-5 shrink-0 text-primary" />{tOffer(k, { format: "other" })}</li>
              ))}
            </ul>
            <div className="mt-auto pt-8">
              {!buyable && <p className="text-center text-sm text-muted-foreground">{tOffer("soonHint")}</p>}
              {buyable && session && (
                <BuyPass planCode={pass.code} single={monthly} subscribed={subscribed} certifications={certifications} defaultCertification={typeof sp.certification === "string" ? sp.certification : undefined} />
              )}
              {buyable && !session && <Link href={signIn.href} className={buttonClasses("primary", "w-full py-2.5")}>{signIn.label}</Link>}
              {buyable && <p className="mt-3 text-center text-xs text-muted-foreground">{monthly ? t("monthlyHint") : t("extendHint")}</p>}
            </div>
            {perCertification && pricing && (
              <details className="mt-6 text-sm" data-testid="pass-prices">
                <summary className="cursor-pointer font-medium">{t("pricesTitle")}</summary>
                <table className="mt-3 w-full text-left">
                  {priceGroups.map((g) => (
                    <tbody key={g.vendor.key} data-vendor={g.vendor.key}>
                      {priceGroups.length > 1 && (
                        <tr>
                          <th scope="rowgroup" colSpan={2} className="pt-3 pb-1 font-semibold">{g.vendor.name}</th>
                        </tr>
                      )}
                      {g.certifications.map((c) => (
                        <tr key={c.code} className="border-b border-border">
                          <th scope="row" className="py-1.5 pr-3 font-normal"><span className="font-mono uppercase">{c.code}</span> <span className="text-muted-foreground">{c.title}</span></th>
                          <td className="py-1.5 text-right font-semibold tabular-nums">{perPeriod(money(c.amountCents, c.currency))}</td>
                        </tr>
                      ))}
                    </tbody>
                  ))}
                </table>
              </details>
            )}
          </li>
        )}
        {/* The business offer: on a quote (/business), no price shown. */}
        <li className="flex flex-col rounded-2xl border border-border p-8" data-testid="business-offer">
          <h2 className="text-lg font-semibold">{t("businessTitle")}</h2>
          <p className="mt-4 text-4xl font-bold tracking-tight">{t("businessPrice")}</p>
          <p className="mt-3 text-sm">{t("businessText")}</p>
          <div className="mt-auto pt-8">
            <Link href={localizedPath(locale, BUSINESS_PATH)} className={buttonClasses("secondary", "w-full py-2.5")}>{t("businessCta")}</Link>
          </div>
        </li>
      </ul>

      {others.length > 0 && (
        <ul className="mx-auto mt-6 grid max-w-4xl gap-6 md:grid-cols-2">
          {others.map((o) => (
            <li key={o.code} className="flex flex-col rounded-2xl border border-border p-8" data-offer={o.code}>
              <h2 className="text-lg font-semibold">{tOffer(`name_${o.kind}`)}</h2>
              <p className="mt-4 text-3xl font-bold tracking-tight tabular-nums">{price(o)}</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {o.kind === "team" ? tOffer("termsTeam", { tax: tax(o), seats: o.minSeats ?? 1 }) : tOffer(o.interval === "year" ? "termsYear" : "termsMonth", { tax: tax(o) })}
              </p>
              <p className="mt-4 text-sm">{tOffer(`scope_${o.kind}`)}</p>
              <p className="mt-auto pt-6 text-sm text-muted-foreground">{tOffer("soon")}</p>
            </li>
          ))}
        </ul>
      )}

      <p className="mt-8 flex items-center justify-center gap-2 text-center text-sm text-muted-foreground">
        <Icon name="check" className="size-4 text-success" />
        {t("secure")}
      </p>
      <CurrencyNote className="mt-2 text-center text-xs text-muted-foreground" />

      <section className="mx-auto mt-16 max-w-3xl" aria-labelledby="pricing-faq">
        <h2 id="pricing-faq" className="text-center text-2xl font-bold tracking-tight">{t("faqTitle")}</h2>
        <div className="mt-8 divide-y divide-border rounded-xl border border-border">
          {FAQ.map((q) => (
            <details key={q} className="group px-6 py-5 [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-medium">
                {t(`faq.${q}Q`)}
                <span aria-hidden className="text-xl leading-none text-muted-foreground transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mt-3 text-muted-foreground">{t(`faq.${q}A`)}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
