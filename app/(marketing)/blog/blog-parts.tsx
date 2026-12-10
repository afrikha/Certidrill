import Link from "next/link";
import { prisma } from "@/lib/db";
import type { Locale } from "@/lib/i18n/config";
import { certificationPath, localizedPath } from "@/lib/i18n/routing";

/** The active certifications among codes, in that order (a post may name one not on offer yet: not shown). */
export async function activeCertifications(codes: readonly string[]): Promise<{ code: string; title: string }[]> {
  if (codes.length === 0) return [];
  const rows = await prisma.certification.findMany({ where: { code: { in: [...codes] }, active: true }, select: { code: true, title: true } });
  const byCode = new Map(rows.map((r) => [r.code, r]));
  return codes.flatMap((c) => byCode.get(c) ?? []);
}

/** A certification a post is about: its page, in the language of the post. */
export function CertificationChip({ locale, code, title }: Readonly<{ locale: Locale; code: string; title: string }>) {
  return (
    <Link
      href={localizedPath(locale, certificationPath(code))}
      title={title}
      className="rounded-full border border-border bg-muted px-2.5 py-0.5 font-mono text-xs font-semibold hover:border-primary hover:text-primary"
    >
      {code.toUpperCase()}
    </Link>
  );
}
