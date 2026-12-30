import type { Localized } from "@/lib/i18n/config";

/**
 * Callouts of a chapter: a quotation that starts with one of these bold labels.
 * Apart from course.ts, whose code reads content/: a page that imported it made
 * Next.js trace the 76,000 files of that folder (README, "Mémoire du build").
 */
export const CALLOUTS = {
  trap: { en: "Exam trap.", fr: "Piège d'examen." },
  tip: { en: "Exam tip.", fr: "Conseil d'examen." },
} as const satisfies Record<string, Localized>;
export type CalloutKind = keyof typeof CALLOUTS;
