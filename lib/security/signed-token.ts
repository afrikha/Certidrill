/**
 * Links that act without signing in (unsubscribe, answer to an e-mail): the
 * value they carry is signed with a key derived from AUTH_SECRET, one key per
 * purpose, so that a token made for one use is refused by another.
 */
import { createHmac, timingSafeEqual } from "node:crypto";

function key(purpose: string): Buffer | null {
  const secret = process.env.AUTH_SECRET;
  if (!secret) return null;
  return createHmac("sha256", secret).update(`certidrill:${purpose}`).digest();
}

function mac(k: Buffer, value: string): string {
  return createHmac("sha256", k).update(value).digest("base64url");
}

/** A token carrying `value` for `purpose`; throws without AUTH_SECRET. */
export function signToken(purpose: string, value: string): string {
  const k = key(purpose);
  if (!k) throw new Error("AUTH_SECRET is not configured");
  return `${Buffer.from(value, "utf8").toString("base64url")}.${mac(k, value)}`;
}

/** The value of a token made for `purpose`, or null (forged, altered, other purpose, no secret). */
export function readToken(purpose: string, token: string | null | undefined): string | null {
  const k = key(purpose);
  if (!k || !token || token.length > 512) return null;
  const dot = token.indexOf(".");
  if (dot <= 0) return null;
  const value = Buffer.from(token.slice(0, dot), "base64url").toString("utf8");
  const expected = Buffer.from(mac(k, value));
  const given = Buffer.from(token.slice(dot + 1));
  return expected.length === given.length && timingSafeEqual(expected, given) ? value : null;
}
