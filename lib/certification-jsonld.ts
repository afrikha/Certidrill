/**
 * The structured data of a certification's public page (schema.org, JSON-LD):
 * its place on the site (BreadcrumbList), its FAQ exactly as displayed
 * (FAQPage) and its course (Course), offered at the price the page shows. No
 * rating nor review: the site has none.
 */
import type { Locale } from "@/lib/i18n/config";

export interface CertificationJsonLdInput {
  /** Absolute URLs (or paths when the site's address is unknown). */
  urls: { home: string; hub: string; page: string; site: string | null };
  names: { home: string; hub: string; code: string; siteName: string };
  faq: { q: string; a: string }[];
  course: {
    name: string;
    description: string;
    /** The language the course and its questions are written in. */
    inLanguage: Locale;
    /** Reading time of the published chapters, in minutes; 0 without chapters (no Course then). */
    minutes: number;
  } | null;
  /** The price shown on the page: amount in cents and ISO currency. */
  offer: { amountCents: number; currency: string; monthly: boolean; url: string } | null;
}

/** "PT12H30M": a duration for courseWorkload. */
export function isoDuration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  const hours = h > 0 ? `${h}H` : "";
  const rest = m > 0 || h === 0 ? `${m}M` : "";
  return `PT${hours}${rest}`;
}

export function certificationJsonLd({ urls, names, faq, course, offer }: CertificationJsonLdInput) {
  const organization = urls.site ? `${urls.site}#organization` : "#organization";
  const graph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: names.home, item: urls.home },
        { "@type": "ListItem", position: 2, name: names.hub, item: urls.hub },
        { "@type": "ListItem", position: 3, name: names.code, item: urls.page },
      ],
    },
  ];
  if (faq.length > 0) {
    graph.push({
      "@type": "FAQPage",
      "@id": `${urls.page}#faq`,
      mainEntity: faq.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
    });
  }
  if (course && course.minutes > 0) {
    graph.push({ "@type": "Organization", "@id": organization, name: names.siteName, ...(urls.site && { url: urls.site }) }, {
      "@type": "Course",
      "@id": `${urls.page}#course`,
      name: course.name,
      description: course.description,
      url: urls.page,
      inLanguage: course.inLanguage,
      provider: { "@id": organization },
      hasCourseInstance: { "@type": "CourseInstance", courseMode: "online", courseWorkload: isoDuration(course.minutes) },
      ...(offer && {
        offers: {
          "@type": "Offer",
          // Google's categories: a monthly plan is a subscription, a Pass a payment.
          category: offer.monthly ? "Subscription" : "Paid",
          price: (offer.amountCents / 100).toFixed(2),
          priceCurrency: offer.currency.toUpperCase(),
          url: offer.url,
        },
      }),
    });
  }
  return { "@context": "https://schema.org", "@graph": graph };
}
