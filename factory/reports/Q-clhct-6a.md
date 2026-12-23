# Q-clhct-6a — questions, CLHCT, domain `security` (6.1.1 to 6.1.4, 6.2.1)

Date: 2026-12-23. 36 files in `content/clhct/questions/security/`, prefix `clhct-6a-`, English only, all draft.

| Objective | Questions | Single | Multi | Matching | Ordering | Easy / medium / hard |
|---|---|---|---|---|---|---|
| 6.1.1 Administrator access | 8 | 7 | 1 | 0 | 0 | 2 / 4 / 2 |
| 6.1.2 Endpoints | 6 | 3 | 1 | 1 | 1 | 1 / 3 / 2 |
| 6.1.3 Meetings | 9 | 7 | 1 | 1 | 0 | 3 / 3 / 3 |
| 6.1.4 Compliance | 9 | 7 | 2 | 0 | 0 | 2 / 5 / 2 |
| 6.2.1 Identity realm | 4 | 2 | 1 | 1 | 0 | 1 / 3 / 0 |
| Total | 36 | 26 | 6 | 3 | 1 | 9 / 18 / 9 |

Check: `CERT=clhct npx tsx factory/validate.ts --prefix clhct-6a-` → `36 files, 0 problem(s)`; `content:validate` with the same prefix: 0 problem, 0 warning.
Correct answers of the 26 `single`: a 6, b 7, c 6, d 7. The correct answer is the longest option in 4 of them. 16 questions have an exhibit.

## Pages read

`WX/` = `https://help.webex.com/en-us/article/`, fetched with `curl` (200).

| Subject | URL |
|---|---|
| Roles, custom roles, external administrators | `WX/fs78p5`, `WX/x7l1qbb`, `WX/nk1ktdo` |
| MFA, idle timeout of the web client, app access and tokens | `WX/52szeq`, `WX/2j42yk`, `WX/d2xpgm` |
| Allowed domains, admin activities, sign-in data | `WX/m0jby2`, `WX/2tc9yx`, `WX/pf66vg` |
| Mobile devices, Reset Access | `WX/alsshfb`, `WX/nigu6hc` |
| Devices: PIN, configurations, certificates, passphrase, remote access | `WX/7y056e`, `WX/pyfxdf`, `WX/n959q76`, `WX/j27bd0`, `WX/gge81eb` |
| Meetings: best practices, restrictions, Zero-Trust, session types, codes | `WX/ov50hy`, `WX/nlapmibb`, `WX/5h5d8ab`, `WX/nedfu0h`, `WX/n4f016ab`, `WX/nsj2xpfb`, `WX/rzam8`, `WX/nhxkyce` |
| Compliance: retention, legal hold, eDiscovery, archiving, malware | `WX/nqmr56k`, `WX/nvxjt52`, `WX/DOC-21569`, `WX/nmbm0jk`, `WX/yr6g4bb` |
| Real-time file DLP | https://developer.webex.com/compliance/docs/webex-real-time-file-dlp-basics |
| Realms, identity service | `WX/n5hs5mg` |
| Webex Messaging Security paper (December 2022): sign-in and tokens | https://www.cisco.com/c/dam/en/us/td/docs/voice_ip_comm/cloudCollaboration/spark/esp/cisco-spark-security-white-paper.pdf |

## To reread by a person first

- `mtg-room-device-refused`: the page says that video devices must be allowed for the site **and** for the users. That it is the *host's* setting that counts is our reading; the stem gives the comparison with other hosts.
- `mtg-external-identity-of-device`: devices only. For users of the Webex App, `nedfu0h` and `nhxkyce` disagree (already noted in C-clhct-7).
- `adm-session-never-ends`: the page describes the extension ("get a new refresh token and maintain a valid session"). That turning it off gives the seven-day limit follows from the description of the refresh token lifetime.
- `cmp-copy-before-release`: the page says that the data of a released matter is released or deleted under the retention policy. The time before the purge isn't given; the answer is only the safe order.
- `idn-dd-token-for-exchange`, `idn-first-information`: only source is the 2022 paper, still online.

## Doubts, not used

- `WX/nhxkyce` now describes "Standard Meetings with Adaptive Security": a standard meeting can be Zero-Trust while every participant supports it. The page marks some features as planned, but the marks don't appear in the text. No question says that the cloud can always decrypt a standard meeting.
- New phone and MFA: `WX/52szeq` gives two ways, a password reset by the user and **Reset MFA** by the administrator. No question chooses between them.
- `WX/pf66vg` says that automatic sign-ins aren't in the authentication activities, then lists a non-interactive value. No question.
- Browser and Linux clients in Zero-Trust meetings, read-only administrator and audit log, values of retention: avoided, as C-clhct-7 asks.
- The layouts of the admin activities, the DLP tool log and the proxy rules are simplified. Their fields come from the pages, the lines are invented.

## Closeness with other batches

- The idle timeout of Control Hub is asked in `clhct-4a-org-idle-timeout-scope`: this batch asks only about the web client.
- `clcor-5e-cap-owner-not-updatable` also uses `ownedBy`, for recordings and an update that is ignored. `clhct-6a-cmp-webhook-for-all-uploads` asks for the missing field of a file inspection webhook.
- Two drafts of 6.2.1 were changed after reading `clhct-6b-`: what stays in the cloud, and the token of a service, are asked there.

## Chapter to complete / correct

No sentence found wrong. Optional additions:

- Chapter 61, `sign-in`, "If the test fails, or if no address is configured, the *outside* value applies.": add that the internal server must accept the origin `web.webex.com`. Source: `WX/2j42yk`.
- Chapter 61, `tenant-control`, "Client access per type: mobile, desktop, web.": add the token policy (lifetime of the refresh token, automatic extension). Source: `WX/d2xpgm`.
- Chapter 61, `room-devices`, "A device configuration makes the lock optional or **enforced**.": add that a shared device needs `ScreenLock Workspace Allowed` and a one-time PIN, and that a value on the device beats the location and the organization. Sources: `WX/7y056e`, `WX/pyfxdf`.
- Chapter 61, `device-network`, "Install the certificate authority (CA), then set `AllowMissingCA` to **False**.": add that the CA of the server can differ from the CA of the device certificate, and that the device is rebooted after the activation. Source: `WX/n959q76`.
- Chapter 62, `ordinary-meeting`, "The password for the *phone* is a separate setting.": add the separate requirement to have an account when joining by phone. Source: `WX/ov50hy`.
- Chapter 62, `identity`, "It is off by default.": add the conditions for Webex Calling (primary lines, two Webex Apps). Source: `WX/5h5d8ab`.
- Chapter 62, `legal-hold`, "The hold also covers the spaces that they join later.": add the spaces that they leave, and the limit to spaces owned by the organization. Source: `WX/nvxjt52`.
- Chapter 62, `ediscovery-dlp`, "without an answer in time, the file is **approved** by default": add that this state is final (the message must then be deleted) and that real-time DLP covers files only. Source: the DLP page above.
- Chapter 62, `ediscovery-dlp`, "The second protects users from infected files.": add which files are scanned at upload and at download. Source: `WX/yr6g4bb`.
- Chapter 63, `identity`: add how the app finds the authorization service and the KMS from the email address. Source: the 2022 paper.

## Access and rules

- One www.cisco.com fetch (the paper), alone in its message. The tool gave no text but saved the PDF outside the repository; it was read with `pdftotext` in the private folder.
- No 401, 403 or 429. No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
