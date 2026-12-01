# C-gcp-gwa-6 — COURSE gcp-gwa, chapters 51, 52, 61, 62 (2026-12-01)

## Output
- content/gcp-gwa/course/chapters/51-mobile-devices.en.md (5.1.1–5.1.4, ~1,670 prose words)
- content/gcp-gwa/course/chapters/52-chrome-browsers.en.md (5.2.1–5.2.3, ~1,410)
- content/gcp-gwa/course/chapters/61-diagnosing-issues.en.md (6.1.1–6.1.4, ~1,580)
- content/gcp-gwa/course/chapters/62-troubleshoot-mail-calendar.en.md (6.2.1–6.2.7, ~2,160)
- English only. `check-cert.ts`: 0 problems in these chapters; `content:validate --course`: 0 problem(s). No question written (task is COURSE; `content/gcp-gwa/questions/` does not exist yet).

## Pages fetched (knowledge.workspace.google.com unless stated)
Compare mobile management features; Set up basic mobile device management; Set up advanced mobile management; Wipe corporate data from a device; support.google.com/chrome/a 9301891 (enroll browsers), 9037717 (policy precedence), 6177431 (apps and extensions), 9838774 (Chrome updates); Set up offline access to Docs, Sheets & Slides; Find messages with Email Log Search; Email Log Search delivery status definitions; Admin log events; Data retention and lag times; www.google.com/appsstatus/dashboard; Set Google Calendar sharing options; support.google.com/calendar 99358 (Apple Calendar); Get ready & install GWSMO.

## Written from knowledge, not re-verified this run (reviewer: check or trim)
- Chrome extension installation policy labels "Allow install", "Force install", "Force install + pin to browser toolbar", and that Block removes an installed extension (the fetched page named only Block).
- Company-owned inventory upload by serial number/IMEI (the comparison page confirms company-owned features are advanced, not the upload method).
- User page actions: "Login challenge > Turn off for 10 minutes", "Sign-in cookies > Reset", admin-generated 2SV backup codes, 2SV new user enrollment period.
- Admin Toolbox tools (Messageheader, Check MX, Dig) and what Check MX covers (toolbox is a JS app, not fetched).
- Gmail settings named in 6.1.4/6.2.4: inbound gateway, approved senders / email allowlist, outbound gateway, split delivery, Automatic forwarding under End user access, DKIM "Authenticate email" / "Start authentication", default selector `google`.
- Calendar Interop management path and its role for Exchange free/busy (only the GWSMO Calendar Connector/FreeBusyURL part was fetched).
- Security investigation tool edition ("for example Enterprise Plus") and the "Rules" page for activity rules.
- Automatic suspension by Google for sending-limit abuse (limit figure deliberately not stated).

## Doubts and deviations
- Mobile management options: the fetched pages show Basic, Advanced and Custom; an "Unmanaged"/off option was not confirmed and is not mentioned.
- Third-party MDM (5.1.1): the docs only point to "third-party partner integrations"; the chapter keeps the decision criteria generic (no product names, no claimed setting).
- Group vs OU precedence for Chrome extension policies is not stated by the fetched page; the chapter only says groups target users (not browsers). Calendar sharing page confirms group settings override OU settings.
- Email Log Search: no figure for the delay before a new message appears; only the 1 minute–1 hour search duration is stated.
