# Q-clhct-1c — 1.4.2, registration-based Local Gateway (2026-12-23)

28 questions in `content/clhct/questions/config/`, prefix `clhct-1c-`: 20 single, 5 multi, 2 dragdrop, 1 ordering; 7 easy, 14 medium, 7 hard; 10 with an exhibit. Correct positions of the `single` questions: 5 each on a, b, c, d. The correct option is the longest one in 5 of 20, ties included.

Check: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-1c-` → 0 problem(s).

## Pages read

- help.webex.com (`curl`, 200, no refusal): `jr1i3r`, `t9xctu`, `n0xb944`, `b2exve`, `2zx7fg`, `yp8gwt`, `xftgfc`, `n0qkgho`.
- Preferred Architecture for Webex Calling (PDF): one WebFetch, alone in its message. The tool returned no text but saved the file, read with `pdftotext`. Its content is the same as the copy of R-cisco-31.

## Doubts

- **Name checked by `cn-san-validate server`.** `jr1i3r` says "the host name configured in tenant 200", `yp8gwt` "the configured session target domain name"; neither says whether it is the outbound proxy or the register domain when they differ. In `alias-of-the-proxy`, the certificate contains the register domain and the original proxy name, so that the alias is the only mismatch. That the check covers the `outbound-proxy` name is the reading of the first page. This is the question to review first.
- **`identities-sent-to-provider`** follows the text of `jr1i3r` on `asserted-id pai` in the tenant (PAI fills both outgoing headers).
- **`second-authentication-realm`**: the need for the second realm comes from the configuration of `jr1i3r` and from the rule of `yp8gwt` (a user name and password with a realm are valid for that realm only). The trace is built, not copied from a page.
- **`new-trunk-old-label`**: that `dtg` is in the request URI follows from `incoming uri request` and the `pattern dtg=` of `jr1i3r`. No page shows a full INVITE, so none is shown.
- The limit of 250 calls is always in the stem. No question on the registration interval, `show sip-ua register status`, or a missing `otg=`.
- `jr1i3r` gives two different values for the user name of `authentication` (command and explanation). The questions follow the command.

## Chapter to complete / correct

Chapter 14 (`14-registration-based-local-gateway.en.md`):

- **To correct.** "A provider that must receive the direct line for billing, and the main number for display, needs the setting **enabled**." This is true for what Webex sends, but the chapter's own tenant contains `asserted-id pai`, with which CUBE fills the outgoing `From` and PAI from the received PAI: the provider then receives the direct line in both. Source: https://help.webex.com/en-us/article/jr1i3r
- **To add**, tested here and absent from the chapter:
  - type 6 passwords: the primary key isn't in a saved configuration and must be entered again on a replacement router (https://help.webex.com/en-us/article/yp8gwt);
  - `ip http client proxy-server` before the import of the trustpool behind a web proxy (`jr1i3r`);
  - ISDN PRI: no ICE media optimization without internal loopback dial peers (`jr1i3r` and the Preferred Architecture);
  - `show voice iec description`, "Toll fraud call rejected", as evidence of a source absent from the trusted list (`yp8gwt`);
  - what is entered for a **Registering** trunk (location, name) and only for a certificate-based one (device type, address, maximum number of calls) (https://help.webex.com/en-us/article/n0xb944).

## Rules

No git command, no sub-agent, no page saved in the repository. No instruction addressed to an AI noticed. Two private scratch folders were used: `Q-clhct-1c` for pages, `Q-clhct-1c-s` for scripts, because scripts must not be in a folder of downloaded pages.
