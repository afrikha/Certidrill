import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { countClick, isConversionKind } from "@/lib/conversion";
import { destination } from "@/lib/email/conversion";
import { logError } from "@/lib/log";

/**
 * The buttons of the advice and offers e-mails: the click is counted by
 * e-mail and day (never who clicked), then the browser goes on to the page.
 * The destination is built here from the e-mail and the certification's
 * code: the link cannot send anywhere else.
 */
export async function GET(request: Request) {
  const url = new URL(request.url);
  const kind = url.searchParams.get("k") ?? "";
  const raw = url.searchParams.get("c");
  const code = raw && /^[a-z0-9-]{2,40}$/.test(raw) ? raw : null;
  const base = process.env.AUTH_URL ?? url.origin;
  if (!isConversionKind(kind)) return NextResponse.redirect(new URL("/dashboard", base), 303);
  // A failed count never keeps the reader from the page.
  await countClick(prisma, kind).catch((err: unknown) => logError("conversion.click", err));
  return NextResponse.redirect(new URL(destination(kind, code), base), 303);
}
