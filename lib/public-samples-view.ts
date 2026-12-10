import "server-only";
import type { PrismaClient } from "@prisma/client";
import { examStatuses } from "@/lib/exam/bank-query";
import { explainQuestion, type QuestionExplanation } from "@/lib/exam/results";
import { pick, type ContentText, type Locale } from "@/lib/i18n/config";
import { presentQuestion } from "@/lib/questions/present";
import type { PublicQuestion } from "@/lib/questions/public";
import { localizeDocsUrl } from "@/lib/vendors";

export interface PublicSample {
  id: string;
  order: number;
  /** The domain's code, to show its title as the page does (translated for an exam in English only). */
  domainCode: string;
  domain: string;
  /** The language the question is shown in: the page's, or English when the exam has no other. */
  locale: Locale;
  question: PublicQuestion;
  correction: QuestionExplanation;
}

/**
 * The sample questions of a certification's public page (lib/public-samples.ts),
 * with their correction, in the language of the page when its exam has it,
 * else in English. Only samples that may still enter an exam are shown: one
 * reported as wrong (needs_review) or retired disappears from the page.
 */
export async function publicSamples(db: PrismaClient, certification: { id: string; languages: readonly string[] }, locale: Locale): Promise<PublicSample[]> {
  const rows = await db.question.findMany({
    where: { certificationId: certification.id, publicSample: true, status: { in: examStatuses() }, caseStudyId: null, seriesId: null },
    include: { objective: { select: { domain: { select: { code: true, title: true } } } } },
    orderBy: [{ publicSampleOrder: "asc" }, { id: "asc" }],
  });
  const contentLocale: Locale = certification.languages.includes(locale) ? locale : "en";
  return Promise.all(
    rows.map(async (q, i) => {
      const correction = await explainQuestion(q, contentLocale, { options: true });
      return {
        id: q.id,
        order: i + 1,
        domainCode: q.objective.domain.code,
        // The domain in the language of the page (its title has French when the page does).
        domain: pick(q.objective.domain.title as ContentText, locale),
        locale: contentLocale,
        question: await presentQuestion(q, contentLocale),
        correction: { ...correction, references: correction.references.map((r) => ({ title: r.title, url: localizeDocsUrl(r.url, contentLocale) })) },
      };
    }),
  );
}
