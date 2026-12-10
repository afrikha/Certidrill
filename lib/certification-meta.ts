/**
 * Title and meta description of a certification page (spec A6). The title
 * reads "{CODE} practice exam and sample questions: {Name} · Certidrill"; past
 * TITLE_MAX characters it drops "and sample questions", then the site name,
 * and for the longest names keeps "{CODE} practice exam and sample questions
 * · Certidrill" (the name is in the description and the H1 area). The
 * description is the first variant, longest first, of DESCRIPTION_MIN to
 * DESCRIPTION_MAX characters; else the longest under the maximum.
 */
import { SITE_NAME } from "@/lib/seo";

export const TITLE_MAX = 65;
export const DESCRIPTION_MIN = 140;
export const DESCRIPTION_MAX = 160;
/** What the root layout's template adds ("%s · Certidrill"). */
export const TITLE_SUFFIX = ` · ${SITE_NAME}`;

/** The texts of the title: with the name (`full`, `short`) and without it (`generic`). */
export interface TitleVariants {
  full: string;
  short: string;
  generic: string;
}

/** The title as written in <title>, and whether the layout's template must be skipped (absolute). */
export function certificationTitle(v: TitleVariants): { text: string; absolute: boolean; shown: string } {
  const fits = (s: string) => s.length <= TITLE_MAX;
  if (fits(v.full + TITLE_SUFFIX)) return { text: v.full, absolute: false, shown: v.full + TITLE_SUFFIX };
  if (fits(v.short + TITLE_SUFFIX)) return { text: v.short, absolute: false, shown: v.short + TITLE_SUFFIX };
  if (fits(v.short)) return { text: v.short, absolute: true, shown: v.short };
  return { text: v.generic, absolute: false, shown: v.generic + TITLE_SUFFIX };
}

/** The description among `variants` (longest first): one of the right length, else the longest that is short enough. */
export function fitDescription(variants: readonly string[]): string {
  const inRange = variants.find((d) => d.length >= DESCRIPTION_MIN && d.length <= DESCRIPTION_MAX);
  if (inRange) return inRange;
  const short = variants.filter((d) => d.length <= DESCRIPTION_MAX).sort((a, b) => b.length - a.length);
  return short[0] ?? variants.at(-1) ?? "";
}
