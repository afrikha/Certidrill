import Link from "next/link";
import { getTranslations } from "next-intl/server";
import type { PublicSample } from "@/lib/public-samples-view";
import { vendorOf, vendorOfUrl } from "@/lib/vendors";
import { Html } from "@/components/questions/html";
import { withKeys } from "@/components/with-keys";
import { buttonClasses } from "@/components/ui/button";
import { Icon } from "@/components/icon";
import { SampleQuestionView } from "./sample-question-view";

/**
 * The sample questions of a certification page, each with its correction in
 * a <details>: closed at first, but in the HTML the server sends, so that
 * search engines read it and it opens without script.
 */
export async function PublicSamples({ code, vendor, samples, total, pageLocale, cta }: Readonly<{
  code: string;
  vendor: string;
  samples: PublicSample[];
  /** Questions of the bank, samples included. */
  total: number;
  pageLocale: string;
  cta: { href: string; label: string };
}>) {
  const [t, tResults] = await Promise.all([getTranslations("certificationPage"), getTranslations("results")]);
  const name = code.toUpperCase();
  return (
    <section aria-labelledby="samples" className="mt-16" data-testid="public-samples">
      <h2 id="samples" className="text-2xl font-bold tracking-tight">{t("samplesTitle", { code: name })}</h2>
      <p className="mt-2 text-muted-foreground text-pretty">{t("samplesSubtitle")}</p>
      <ol className="mt-6 space-y-6">
        {samples.map((s) => (
          <li key={s.id} className="rounded-xl border border-border p-5" data-testid="public-sample">
            <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-sm">
              <span className="text-base font-semibold">{t("sampleNumber", { n: s.order })}</span>
              <span className="text-muted-foreground">{s.domain}</span>
            </p>
            {s.locale !== pageLocale && <p className="mt-2 text-sm text-muted-foreground">{t("sampleEnglish")}</p>}
            <div className="mt-4" lang={s.locale}>
              <SampleQuestionView question={s.question} />
            </div>
            <details className="group mt-5 rounded-lg border border-border">
              <summary className="cursor-pointer list-none rounded-lg px-4 py-2.5 font-semibold text-primary hover:bg-muted [&::-webkit-details-marker]:hidden">
                <span className="inline-flex items-center gap-2">
                  <Icon name="arrow" className="size-4 transition-transform group-open:rotate-90" />
                  {t("showAnswer")}
                </span>
              </summary>
              <div className="space-y-4 border-t border-border p-4 text-sm" lang={s.locale} data-testid="public-sample-correction">
                <section className="rounded-md bg-green-50 p-4">
                  <h3 className="mb-2 font-semibold text-green-900">{tResults("correctAnswer")}</h3>
                  <ul className="space-y-1">
                    {withKeys(s.correction.correctAnswer, (l) => `${l.label ?? ""}|${l.html}`).map(({ key, item: line }) => (
                      <li key={key}>{line.label && <><Html html={line.label} inline /> → </>}<strong><Html html={line.html} inline /></strong></li>
                    ))}
                  </ul>
                </section>
                <section>
                  <h3 className="mb-2 font-semibold">{tResults("explanation")}</h3>
                  <Html html={s.correction.explanationHtml} />
                  {s.correction.optionExplanations.length > 0 && (
                    <>
                      <h4 className="mb-1 mt-3 font-semibold">{tResults("whyNot")}</h4>
                      <ul className="list-disc space-y-1 pl-5">
                        {withKeys(s.correction.optionExplanations, (o) => o.label).map(({ key, item: o }) => (
                          <li key={key}><Html html={o.label} inline /> — <Html html={o.html} inline /></li>
                        ))}
                      </ul>
                    </>
                  )}
                  {s.correction.references.length > 0 && (
                    <ul className="mt-3 space-y-1">
                      {s.correction.references.map((ref) => (
                        <li key={ref.url}>
                          <a href={ref.url} target="_blank" rel="noreferrer" className="text-primary underline">{(vendorOfUrl(ref.url) ?? vendorOf(vendor)).docsName} — {ref.title}</a>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              </div>
            </details>
          </li>
        ))}
      </ol>
      <div className="mt-6 flex flex-col items-start gap-3 rounded-xl bg-muted/50 p-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-pretty">{t("samplesCta", { count: samples.length, total })}</p>
        <Link href={cta.href} className={buttonClasses("primary", "shrink-0 px-4 py-2.5")}>{cta.label}<Icon name="arrow" className="size-4" /></Link>
      </div>
    </section>
  );
}
