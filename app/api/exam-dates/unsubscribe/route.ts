import { prisma } from "@/lib/db";
import { stopEmails, UNSUBSCRIBE_PURPOSE } from "@/lib/exam-dates";
import { readToken } from "@/lib/security/signed-token";

/**
 * One-click unsubscribe (RFC 8058): the List-Unsubscribe-Post of the
 * preparation e-mails. Mail clients POST "List-Unsubscribe=One-Click" to the
 * address of the List-Unsubscribe header, from their own servers: no session,
 * no Origin, the signed token is the authority. A link opened in a browser
 * goes to /email/unsubscribe instead (GET changes nothing).
 */
export async function POST(request: Request) {
  const value = readToken(UNSUBSCRIBE_PURPOSE, new URL(request.url).searchParams.get("t"));
  if (!value) return new Response("Invalid link", { status: 400 });
  const [examDateId, via] = value.split(":");
  const done = await stopEmails(prisma, { examDateId: examDateId!, all: false, via: via ?? "link" });
  return done ? new Response(null, { status: 204 }) : new Response("Invalid link", { status: 400 });
}
