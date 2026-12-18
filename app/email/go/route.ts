import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { countClick, isConversionKind } from "@/lib/conversion";
import { destination } from "@/lib/email/conversion";
import { logError } from "@/lib/log";
import { clientIp, emailClickLimiter } from "@/lib/security/rate-limit";

/** A prefetch by the browser or a mail client is not a click (Sec-Purpose, or Purpose for older browsers). */
const isPrefetch = (headers: Headers) => /prefetch|prerender/i.test(`${headers.get("sec-purpose") ?? ""} ${headers.get("purpose") ?? ""}`);

/**
 * The buttons of the advice and offers e-mails: the click is counted by
 * e-mail and day (never who clicked), then the browser goes on to the page.
 * The destination is built here from the e-mail and the certification's
 * code: the link cannot send anywhere else. The count is approximate: a
 * prefetch is not counted, nor more than 10 clicks per hour from one IP, so
 * that a script cannot write at will; the link works all the same. Without a
 * known IP (no X-Real-IP), the limit is shared: clicks are then undercounted,
 * which only lowers a figure, unlike the sign-up limit, which would lock out.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const kind = url.searchParams.get("k") ?? "";
  const raw = url.searchParams.get("c");
  const code = raw && /^[a-z0-9-]{2,40}$/.test(raw) ? raw : null;
  const base = process.env.AUTH_URL ?? url.origin;
  if (!isConversionKind(kind)) return NextResponse.redirect(new URL("/dashboard", base), 303);
  // A failed count never keeps the reader from the page.
  if (!isPrefetch(request.headers) && emailClickLimiter.take(`email-click:${clientIp(request.headers)}`).ok) {
    await countClick(prisma, kind).catch((err: unknown) => logError("conversion.click", err));
  }
  return NextResponse.redirect(new URL(destination(kind, code), base), 303);
}
