import { prisma } from "@/lib/db";
import { objectToOffers, OFFERS_UNSUBSCRIBE_PURPOSE } from "@/lib/conversion";
import { readToken } from "@/lib/security/signed-token";

/**
 * One-click unsubscribe (RFC 8058) of the advice and offers e-mails: mail
 * clients POST "List-Unsubscribe=One-Click" to the address of the
 * List-Unsubscribe header, without a session; the signed token is the
 * authority. A link opened in a browser goes to /email/offers instead.
 */
export async function POST(request: Request) {
  const userId = readToken(OFFERS_UNSUBSCRIBE_PURPOSE, new URL(request.url).searchParams.get("t"));
  if (!userId || !(await prisma.user.findUnique({ where: { id: userId }, select: { id: true } }))) return new Response("Invalid link", { status: 400 });
  await objectToOffers(prisma, { userId, via: "email" });
  return new Response(null, { status: 204 });
}
