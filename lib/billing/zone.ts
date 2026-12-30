/**
 * The currency a visitor pays in: euros in the euro area, US dollars
 * everywhere else. The country comes from the visitor's address (clientIp),
 * looked up in DB-IP's free country database (CC BY 4.0: the note under the
 * prices links to DB-IP, as its licence asks). Nothing is stored: the address is read for
 * the request, as for the rate limits.
 */
import { readFileSync } from "node:fs";
import path from "node:path";
import { Reader, type Response } from "mmdb-lib";
import { clientIp } from "@/lib/security/rate-limit";

export const CURRENCIES = ["eur", "usd"] as const;
export type Currency = (typeof CURRENCIES)[number];

export function isCurrency(value: unknown): value is Currency {
  return typeof value === "string" && (CURRENCIES as readonly string[]).includes(value.toLowerCase());
}

/**
 * Where the euro is the currency (ISO 3166-1 alpha-2): the 21 member states
 * of the euro area (Bulgaria since 1 January 2026), the states that use it by
 * agreement or on their own (Andorra, Monaco, San Marino, the Vatican,
 * Montenegro, Kosovo), and the territories listed apart by ISO that use it
 * (French overseas departments and collectivities, Åland).
 */
export const EURO_COUNTRIES: ReadonlySet<string> = new Set([
  // Euro area
  "AT", "BE", "BG", "CY", "DE", "EE", "ES", "FI", "FR", "GR", "HR", "IE", "IT", "LT", "LU", "LV", "MT", "NL", "PT", "SI", "SK",
  // Other states using the euro
  "AD", "MC", "SM", "VA", "ME", "XK",
  // Territories with their own ISO code
  "AX", "BL", "GF", "GP", "MF", "MQ", "PM", "RE", "TF", "YT",
]);

/** Euros in the euro area, US dollars elsewhere, and when the country is not known. */
export function currencyForCountry(country: string | null | undefined): Currency {
  return country && EURO_COUNTRIES.has(country.toUpperCase()) ? "eur" : "usd";
}

/** The database shipped with @ip-location-db/dbip-country-mmdb (GEOIP_DB_PATH replaces it). */
function databasePath(): string {
  return process.env.GEOIP_DB_PATH?.trim() || path.join(process.cwd(), "node_modules", "@ip-location-db", "dbip-country-mmdb", "dbip-country.mmdb");
}

/** After a failed read, the next attempt waits this long: no file read at every request, no restart needed either. */
export const GEOIP_RETRY_MS = 5 * 60_000;

let reader: Reader<Response> | null = null;
let failedAt: number | null = null;

/** Read on first use and kept; null (and logged) while the file is missing or unreadable, read again every GEOIP_RETRY_MS. */
function geoReader(): Reader<Response> | null {
  if (reader) return reader;
  const now = Date.now();
  if (failedAt !== null && now - failedAt < GEOIP_RETRY_MS) return null;
  try {
    // turbopackIgnore: this path is computed, so Next.js traced the whole project (content/ included, 5 GB of memory
    // to build). The file is named in outputFileTracingIncludes (next.config.ts).
    reader = new Reader<Response>(readFileSync(/*turbopackIgnore: true*/ databasePath()));
    failedAt = null;
  } catch (err) {
    console.error(`[geoip] country database unavailable, every visitor pays in US dollars until it can be read: ${err instanceof Error ? err.message : String(err)}`);
    failedAt = now;
  }
  return reader;
}

/** Whether the country database could be read: without it, every visitor pays in US dollars. */
export function geoDatabaseReady(): boolean {
  return geoReader() !== null;
}

/** The country of an IP address (two capital letters), or null: private, unknown or malformed address. */
export function countryOf(ip: string): string | null {
  if (!ip || ip === "unknown") return null;
  try {
    // DB-IP's records hold the country only: { country_code: "FR" }.
    const code = (geoReader()?.get(ip) as { country_code?: unknown } | null | undefined)?.country_code;
    return typeof code === "string" && /^[A-Z]{2}$/.test(code) ? code : null;
  } catch {
    // mmdb-lib throws on a string that is not an IP address.
    return null;
  }
}

/** The currency of the visitor who sent these headers (see clientIp for the address read). */
export function visitorCurrency(headers: Headers): Currency {
  return currencyForCountry(countryOf(clientIp(headers)));
}
