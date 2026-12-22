import { createTranslator } from "next-intl";
import { createTransport } from "nodemailer";
import type SMTPTransport from "nodemailer/lib/smtp-transport";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n/config";
import en from "@/messages/en.json";
import fr from "@/messages/fr.json";

/** Lifetime of a magic link (Auth.js email provider maxAge), in minutes. */
export const MAGIC_LINK_MINUTES = 15;
/** Lifetime of the link that confirms a sign-up (lib/auth/signup.ts), in hours. */
export const EMAIL_VERIFY_HOURS = 24;
const DEFAULT_FROM = "Certidrill <no-reply@certidrill.com>";
const MESSAGES = { en, fr } as const;

/** Sender (EMAIL_FROM); an empty value falls back to the default. */
function sender(): string {
  const from = process.env.EMAIL_FROM?.trim() ?? "";
  return from === "" ? DEFAULT_FROM : from;
}

/**
 * SMTP options from EMAIL_SERVER (smtp://user:pass@host:587 or smtps://…:465).
 * The connection is always encrypted: implicit TLS for smtps://, and STARTTLS
 * required for smtp:// — a magic link is a credential and is never sent in
 * clear text, even if the server does not offer STARTTLS.
 */
export function smtpOptions(server: string): SMTPTransport.Options & { host: string; port: number; secure: boolean } {
  let url: URL;
  try {
    url = new URL(server);
  } catch {
    // The TypeError of new URL() carries the input (password included) in error.input.
    throw new Error("EMAIL_SERVER is not a valid URL");
  }
  if (url.protocol !== "smtp:" && url.protocol !== "smtps:") throw new Error("EMAIL_SERVER must be an smtp:// or smtps:// URL");
  // nodemailer used to read options from the query string (?pool=true,
  // ?ignoreTLS=true…). They are refused rather than silently ignored.
  if (url.search) throw new Error("EMAIL_SERVER: query parameters are not supported");
  // An unencoded # in the password starts a fragment: the rest would be lost silently.
  if (url.hash || (url.pathname !== "" && url.pathname !== "/")) {
    throw new Error("EMAIL_SERVER: unexpected path or # (write %23 for # in the password)");
  }
  const secure = url.protocol === "smtps:";
  const defaultPort = secure ? 465 : 587;
  // Port 465 is implicit TLS: smtp:// would wait for a STARTTLS that never comes
  // (nodemailer never inferred TLS from the port for smtp:// URLs either).
  if (!secure && url.port === "465") throw new Error("EMAIL_SERVER: port 465 needs smtps:// (implicit TLS)");
  return {
    // An IPv6 literal keeps its brackets in URL.hostname ("[::1]").
    host: url.hostname.replace(/^\[(.*)\]$/, "$1"),
    port: url.port ? Number(url.port) : defaultPort,
    secure,
    requireTLS: true,
    auth: url.username ? { user: decodeCredential(url.username), pass: decodeCredential(url.password) } : undefined,
  };
}

function decodeCredential(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    // Never echo the value: it is a password.
    throw new Error("EMAIL_SERVER: the user name or password is not URL-encoded (write %25 for %, %40 for @)");
  }
}

export function translator(locale: string) {
  const l: Locale = isLocale(locale) ? locale : defaultLocale;
  return createTranslator({ locale: l, messages: MESSAGES[l], namespace: "email" });
}

const HTML_ESCAPES: Record<string, string> = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const escapeHtml = (s: string) => s.replace(/[&<>"']/g, (c) => HTML_ESCAPES[c]!);

export interface EmailMessage {
  subject: string;
  text: string;
  html: string;
}

export interface Layout {
  locale: string;
  subject: string;
  preheader: string;
  /** The heading of the card. */
  heading: string;
  intro: string;
  /** A summary shown in a box under the intro (certification, amount, dates). */
  details?: { label: string; value: string }[];
  /** Short paragraphs under the summary, before the links and the button (what the summary means). */
  paragraphs?: string[];
  /** Links listed under the summary (chapters to review), after a sentence of their own. */
  linksTitle?: string;
  links?: { label: string; url: string }[];
  button: { label: string; url: string };
  /** An address of the site, for the logo and the footer, when the button leads elsewhere (an official booking page). Default: the button's. */
  site?: string;
  /** Other answers, as plain buttons next to the main one (an e-mail asking a question). */
  moreButtons?: { label: string; url: string }[];
  /** Short paragraphs under the button (expiry, what to do if unexpected). */
  notes: string[];
  /** A discreet line at the end of the card (the offer, for a user without full access). */
  aside?: { text: string; link: { label: string; url: string } };
  /** Records kept for legal reasons (the waiver of the right of withdrawal), in a box of their own. */
  legal?: { text: string; link?: string }[];
  /** Why the recipient gets this e-mail, under the card. */
  why?: string;
  /** The link that stops these e-mails, under the card. */
  unsubscribe?: { label: string; url: string };
  fallback: string;
}

const BRAND = "#1d4ed8";
const INK = "#0f172a";
const MUTED = "#475569";
const LINE = "#e2e8f0";
const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

/** The logo of the site (components/site-header.tsx) in tables and inline styles: mail clients drop SVG. */
function brandHeader(home: string): string {
  return [
    `<a href="${home}" style="text-decoration:none;color:${INK}">`,
    '<table role="presentation" cellpadding="0" cellspacing="0"><tr>',
    `<td width="32" height="32" align="center" valign="middle" style="width:32px;height:32px;border-radius:9px;background:#2563eb;background-image:linear-gradient(135deg,#2563eb,#4f46e5);color:#ffffff;font-size:18px;font-weight:700;line-height:32px;font-family:${FONT}">&#10003;</td>`,
    `<td style="padding-left:10px;font-size:20px;font-weight:700;letter-spacing:-0.3px;color:${INK};font-family:${FONT}">Certi<span style="color:${BRAND}">drill</span></td>`,
    "</tr></table></a>",
  ].join("");
}

/**
 * Plain text and HTML around one call to action. The HTML follows what mail
 * clients accept: tables, inline styles, no images (they are often blocked).
 */
const note = `margin:16px 0 0;font-size:14px;line-height:1.6;color:${MUTED}`;
const linkTo = (url: string) => `<a href="${escapeHtml(url)}" style="color:${BRAND};word-break:break-all">${escapeHtml(url)}</a>`;

/** The summary box under the intro. */
function summaryHtml(details: NonNullable<Layout["details"]>): string[] {
  if (details.length === 0) return [];
  const rowSeparator = `padding:12px 16px;border-top:1px solid ${LINE};`;
  return [
    `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin:0 0 28px;background:#f8fafc;border:1px solid ${LINE};border-radius:10px">`,
    ...details.map((d, i) => {
      const cell = i ? rowSeparator : "padding:12px 16px;";
      return (
        `<tr><td style="${cell}font-size:14px;color:${MUTED}">${escapeHtml(d.label)}</td>` +
        `<td align="right" style="${cell}font-size:14px;font-weight:600;color:${INK}">${escapeHtml(d.value)}</td></tr>`
      );
    }),
    "</table>",
  ];
}

/** Paragraphs under the summary, before the links and the button. */
function paragraphsHtml(paragraphs: string[]): string[] {
  return paragraphs.map((p) => `<p style="margin:0 0 20px;font-size:15px;line-height:1.6;color:#334155">${escapeHtml(p)}</p>`);
}

/** The links under the summary, after their sentence. */
function linksHtml(linksTitle: string | undefined, links: NonNullable<Layout["links"]>): string[] {
  if (links.length === 0) return [];
  return [
    ...(linksTitle ? [`<p style="margin:0 0 12px;font-size:16px;line-height:1.6;color:#334155">${escapeHtml(linksTitle)}</p>`] : []),
    '<ul style="margin:0 0 28px;padding:0 0 0 20px">',
    ...links.map((l) => `<li style="margin:0 0 8px;font-size:15px;line-height:1.5"><a href="${escapeHtml(l.url)}" style="color:${BRAND}">${escapeHtml(l.label)}</a></li>`),
    "</ul>",
  ];
}

/** The main button, or several answers as buttons that wrap on a phone; and their addresses for the fallback line. */
function buttonsHtml(button: Layout["button"], moreButtons: NonNullable<Layout["moreButtons"]>, colon: string): { buttons: string[]; fallbackLinks: string } {
  if (moreButtons.length === 0) {
    return {
      buttons: [
        '<table role="presentation" cellpadding="0" cellspacing="0"><tr>',
        `<td style="border-radius:8px;background:${BRAND}"><a href="${escapeHtml(button.url)}" style="display:inline-block;padding:14px 28px;font-size:16px;font-weight:600;color:#ffffff;text-decoration:none;border-radius:8px">${escapeHtml(button.label)}</a></td>`,
        "</tr></table>",
      ],
      fallbackLinks: linkTo(button.url),
    };
  }
  const pillPrimary = "background:" + BRAND + ";color:#ffffff";
  const pillOther = "color:" + BRAND;
  const pill = (b: { label: string; url: string }, primary: boolean) =>
    `<a href="${escapeHtml(b.url)}" style="display:inline-block;margin:0 8px 8px 0;padding:12px 20px;font-size:15px;font-weight:600;text-decoration:none;border:2px solid ${BRAND};border-radius:8px;${primary ? pillPrimary : pillOther}">${escapeHtml(b.label)}</a>`;
  const pills = [pill(button, true), ...moreButtons.map((b) => pill(b, false))].join("");
  return {
    buttons: [`<div style="margin:0 0 -8px">${pills}</div>`],
    fallbackLinks: [button, ...moreButtons].map((b) => `${escapeHtml(b.label)}${colon} ${linkTo(b.url)}`).join("<br>"),
  };
}

/** The notes under the button, then the offer line. */
function notesHtml(notes: string[], aside: Layout["aside"]): string[] {
  const [first, ...rest] = notes;
  return [
    ...(first ? [`<p style="margin:24px 0 0;font-size:14px;line-height:1.6;color:${MUTED}">${escapeHtml(first)}</p>`] : []),
    ...rest.map((n) => `<p style="${note}">${escapeHtml(n)}</p>`),
    ...(aside ? [`<p style="${note}">${escapeHtml(aside.text)} <a href="${escapeHtml(aside.link.url)}" style="color:${BRAND}">${escapeHtml(aside.link.label)}</a></p>`] : []),
  ];
}

/** Records kept for legal reasons, in a box of their own. */
function legalHtml(legal: NonNullable<Layout["legal"]>): string[] {
  if (legal.length === 0) return [];
  return [
    `<div style="margin:28px 0 0;padding:14px 16px;background:#f8fafc;border-left:3px solid #cbd5e1;border-radius:4px">`,
    ...legal.map((l, i) => {
      const margin = i ? "8px" : "0";
      const after = l.link ? " " + linkTo(l.link) : "";
      return `<p style="margin:${margin} 0 0;font-size:12px;line-height:1.6;color:${MUTED}">${escapeHtml(l.text)}${after}</p>`;
    }),
    "</div>",
  ];
}

/** Under the card: why this e-mail, how to stop it, and the site. */
function footerHtml(why: string | undefined, unsubscribe: Layout["unsubscribe"], home: string, site: string): string[] {
  return [
    `<tr><td align="center" style="padding:24px 16px 0;font-size:12px;line-height:1.6;color:${MUTED}">`,
    ...(why ? [`<p style="margin:0 0 8px">${escapeHtml(why)}</p>`] : []),
    ...(unsubscribe ? [`<p style="margin:0 0 8px"><a href="${escapeHtml(unsubscribe.url)}" style="color:${MUTED}">${escapeHtml(unsubscribe.label)}</a></p>`] : []),
    `<p style="margin:0"><a href="${home}" style="color:${MUTED};text-decoration:none;font-weight:600">Certidrill</a> · <a href="${home}" style="color:${MUTED}">${site}</a></p>`,
    "</td></tr>",
  ];
}

/** The plain text version, in the order of the HTML. */
function textOf({ intro, details = [], paragraphs = [], linksTitle, links = [], button, moreButtons = [], notes, aside, legal = [], why, unsubscribe }: Layout, colon: string): string {
  return [
    intro,
    ...(details.length ? ["", ...details.map((d) => `${d.label}${colon} ${d.value}`)] : []),
    ...paragraphs.flatMap((p) => ["", p]),
    ...(links.length ? ["", ...(linksTitle ? [linksTitle] : []), ...links.map((l) => `- ${l.label}${colon} ${l.url}`)] : []),
    "",
    ...(moreButtons.length ? [button, ...moreButtons].map((b) => `${b.label}${colon} ${b.url}`) : [button.url]),
    ...notes.flatMap((n) => ["", n]),
    ...(aside ? ["", `${aside.text} ${aside.link.url}`] : []),
    ...legal.flatMap((l) => ["", l.link ? `${l.text} ${l.link}` : l.text]),
    ...(why ? ["", "—", why] : []),
    ...(unsubscribe ? [`${unsubscribe.label}${colon} ${unsubscribe.url}`] : []),
  ].join("\n");
}

export function render(layout: Layout): EmailMessage {
  const { locale, subject, preheader, heading, intro, details = [], paragraphs = [], linksTitle, links = [], button, moreButtons = [], notes, aside, legal = [], why, unsubscribe, fallback } = layout;
  const lang = isLocale(locale) ? locale : defaultLocale;
  // French puts a space before a colon.
  const colon = lang === "fr" ? " :" : ":";
  const target = new URL(layout.site ?? button.url);
  const home = escapeHtml(target.origin);
  const site = escapeHtml(target.host);
  const { buttons, fallbackLinks } = buttonsHtml(button, moreButtons, colon);
  const html = [
    "<!doctype html>",
    `<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${escapeHtml(subject)}</title></head>`,
    `<body style="margin:0;padding:0;background:#f1f5f9;font-family:${FONT};color:${INK};-webkit-text-size-adjust:100%">`,
    // Preview text shown by mail clients next to the subject; hidden in the body.
    `<div style="display:none;max-height:0;overflow:hidden;opacity:0">${escapeHtml(preheader)}</div>`,
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9"><tr><td align="center" style="padding:32px 12px">',
    '<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:560px">',
    `<tr><td style="padding:0 4px 20px">${brandHeader(home)}</td></tr>`,
    `<tr><td style="background:#ffffff;border:1px solid ${LINE};border-top:4px solid ${BRAND};border-radius:12px;padding:32px 32px 28px">`,
    `<h1 style="margin:0 0 16px;font-size:22px;line-height:1.3;font-weight:700;color:${INK}">${escapeHtml(heading)}</h1>`,
    `<p style="margin:0 0 28px;font-size:16px;line-height:1.6;color:#334155">${escapeHtml(intro)}</p>`,
    ...summaryHtml(details),
    ...paragraphsHtml(paragraphs),
    ...linksHtml(linksTitle, links),
    ...buttons,
    ...notesHtml(notes, aside),
    ...legalHtml(legal),
    `<p style="margin:28px 0 0;padding-top:20px;border-top:1px solid ${LINE};font-size:12px;line-height:1.6;color:${MUTED}">${escapeHtml(fallback)}<br>${fallbackLinks}</p>`,
    "</td></tr>",
    ...footerHtml(why, unsubscribe, home, site),
    "</table>",
    "</td></tr></table>",
    "</body></html>",
  ].join("\n");
  return { subject, text: textOf(layout, colon), html };
}

/** The magic link e-mail, in the user's language: plain text and HTML. */
export function magicLinkMessage({ url, locale }: { url: string; locale: string }): EmailMessage {
  const t = translator(locale);
  const { host } = new URL(url);
  const minutes = MAGIC_LINK_MINUTES;
  return render({
    locale,
    subject: t("subject", { host }),
    preheader: t("preheader", { minutes }),
    heading: t("heading"),
    intro: t("intro"),
    button: { label: t("button"), url },
    notes: [t("expires", { minutes }), t("ignore")],
    fallback: t("fallback"),
  });
}

/** Sent after a sign-up: the link that verifies the address (lib/auth/signup.ts). */
export function verificationMessage({ url, locale }: { url: string; locale: string }): EmailMessage {
  const t = translator(locale);
  const hours = EMAIL_VERIFY_HOURS;
  return render({
    locale,
    subject: t("verifySubject"),
    preheader: t("verifyPreheader", { hours }),
    heading: t("verifyHeading"),
    intro: t("verifyIntro"),
    button: { label: t("verifyButton"), url },
    notes: [t("verifyExpires", { hours }), t("verifyIgnore")],
    fallback: t("fallback"),
  });
}

/**
 * Sent instead of a verification link when someone signs up with an address
 * that already has an account: the sign-up page answers the same either way,
 * so it does not reveal which addresses are registered.
 */
export function accountExistsMessage({ url, locale, variant = false }: { url: string; locale: string; variant?: boolean }): EmailMessage {
  const t = translator(locale);
  // variant: the address is a variant ("+…", dots at Gmail) of the one of the account (lib/security/email-identity.ts).
  const intro = t(variant ? "existsVariantIntro" : "existsIntro");
  return render({
    locale,
    subject: t("existsSubject"),
    preheader: intro,
    heading: t("existsSubject"),
    intro,
    button: { label: t("existsButton"), url },
    notes: [t("existsIgnore")],
    fallback: t("fallback"),
  });
}

/**
 * Sends a message by SMTP (EMAIL_SERVER). Without SMTP, the link is only
 * written to the server log when AUTH_LOG_MAGIC_LINKS=true (development, or a
 * personal instance whose administrator reads the logs).
 */
export async function send({ to, message, link, kind, headers }: { to: string; message: EmailMessage; link: string; kind: string; headers?: Record<string, string> }): Promise<void> {
  const server = process.env.EMAIL_SERVER;
  if (!server) {
    if (process.env.AUTH_LOG_MAGIC_LINKS !== "true") throw new Error("EMAIL_SERVER is not configured");
    console.info(`[auth] ${kind} for ${to}: ${link}`);
    return;
  }
  try {
    await transportFor(server).sendMail({ to, from: sender(), ...message, ...(headers && { headers }) });
  } catch (err) {
    // The error is logged by the caller: never with the SMTP credentials.
    throw new Error(redactSmtp(err instanceof Error ? err.message : String(err), server));
  }
}

/** Sends the magic link, in the user's language. */
export function sendMagicLink({ to, url, locale = defaultLocale }: { to: string; url: string; locale?: string }): Promise<void> {
  return send({ to, message: magicLinkMessage({ url, locale }), link: url, kind: "magic link" });
}

export function sendVerificationEmail({ to, url, locale = defaultLocale }: { to: string; url: string; locale?: string }): Promise<void> {
  return send({ to, message: verificationMessage({ url, locale }), link: url, kind: "e-mail verification link" });
}

export function sendAccountExistsEmail({ to, url, locale = defaultLocale, variant }: { to: string; url: string; locale?: string; variant?: boolean }): Promise<void> {
  return send({ to, message: accountExistsMessage({ url, locale, variant }), link: url, kind: "account exists notice" });
}

function transportFor(server: string) {
  const { host, port, secure, auth } = smtpOptions(server);
  // Spelled out so that static analysis sees the TLS settings at the call.
  // Bounded waits (nodemailer waits up to 10 minutes on a silent socket): a
  // stuck SMTP server fails the sign-in request or the check quickly.
  return createTransport({ host, port, secure, requireTLS: true, auth, connectionTimeout: 10_000, greetingTimeout: 10_000, socketTimeout: 30_000 });
}

/** Removes the SMTP user name and password from a message (they may appear in a server reply). */
export function redactSmtp(message: string, server: string): string {
  let url: URL;
  try {
    url = new URL(server);
  } catch {
    return message;
  }
  const decode = (raw: string) => {
    try {
      return decodeURIComponent(raw);
    } catch {
      return raw; // Not decodable: the raw form is what would be sent.
    }
  };
  const user = decode(url.username);
  const pass = decode(url.password);
  const base64 = (s: string) => Buffer.from(s, "utf8").toString("base64");
  const secrets = new Set<string>();
  // The password is always masked; a user name under 3 characters would mask ordinary words.
  for (const [raw, value, min] of [[url.password, pass, 1], [url.username, user, 3]] as const) {
    if (value.length < min) continue;
    // As written in EMAIL_SERVER, decoded, and base64 (AUTH LOGIN sends each one so).
    secrets.add(raw).add(value).add(base64(value));
  }
  // AUTH PLAIN sends "\0user\0password" in base64.
  if (pass) secrets.add(base64(`\0${user}\0${pass}`));
  let out = message;
  // Longest first, so that a secret containing another one is removed whole.
  for (const s of [...secrets].sort((a, b) => b.length - a.length)) out = out.split(s).join("***");
  return out;
}

export interface SmtpCheck {
  host: string;
  port: number;
  /** "tls": implicit TLS (smtps://); "starttls": upgraded on connection. */
  encryption: "tls" | "starttls";
  from: string;
  messageId: string;
}

/**
 * Checks the SMTP settings: connects, authenticates, then sends a test e-mail
 * to `to`. Errors never contain the SMTP password, nor a user name of 3
 * characters or more (as written, decoded or base64).
 */
export async function sendTestEmail({ to, locale = defaultLocale }: { to: string; locale?: string }): Promise<SmtpCheck> {
  const server = process.env.EMAIL_SERVER;
  if (!server) throw new Error("EMAIL_SERVER is not configured");
  const { host, port, secure } = smtpOptions(server);
  const from = sender();
  const t = translator(locale);
  try {
    const transport = transportFor(server);
    await transport.verify();
    const info = await transport.sendMail({ to, from, subject: t("testSubject"), text: t("testBody", { server: `${host}:${port}` }) });
    return { host, port, encryption: secure ? "tls" : "starttls", from, messageId: String(info.messageId ?? "") };
  } catch (err) {
    // nodemailer codes (EAUTH, ECONNECTION, ETIMEDOUT…) say which step failed.
    const code = (err as { code?: unknown } | null)?.code;
    const message = err instanceof Error ? err.message : String(err);
    throw new Error(redactSmtp(typeof code === "string" ? `${code}: ${message}` : message, server));
  }
}
