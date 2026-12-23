# C-clhct-2 — course chapters 14 to 17 (Local Gateway, site survivability, calling features)

Date: 2026-12-23. English only, all in `content/clhct/course/chapters/`.

| File | Objectives | Words (`wc -w`) |
|---|---|---|
| `14-registration-based-local-gateway.en.md` | 1.4.2 | 2,086 |
| `15-certificate-based-local-gateway.en.md` | 1.4.1 | 1,986 |
| `16-site-survivability.en.md` | 1.5.1 | 2,115 |
| `17-hot-desking-auto-attendant.en.md` | 1.6.1, 1.6.2 | 2,162 |

Check: `npx tsx factory/check-cert.ts clhct 14-registration-based-local-gateway 15-certificate-based-local-gateway 16-site-survivability 17-hot-desking-auto-attendant` → 0 problem for these chapters.

## Pages read (references for `course.yaml`, not edited here)

`WX/` = `https://help.webex.com/en-us/article/`. All fetched with `curl` (200) or reread from the copies saved the same day by A-clhct.

| Chapter | Title | URL |
|---|---|---|
| 14, 15 | Configure Local Gateway on Cisco IOS XE for Webex Calling | `WX/jr1i3r` |
| 14, 15 | Configure trunks, route groups, and dial plans for Webex Calling | `WX/n0xb944` |
| 14, 15 | Get started with Local Gateway | `WX/t9xctu` |
| 14, 15 | Port Reference Information for Webex Calling | `WX/b2exve` |
| 14 | Validate Cisco Local Gateway configuration through Control Hub | `WX/2zx7fg` |
| 14, 16 | Enroll Cisco IOS managed gateways to Webex Cloud; Assign services to managed gateways | `WX/xftgfc`, `WX/n0qkgho` |
| 14, 16 | Preferred Architecture for Webex Calling (PDF, saved by A-clhct) | `https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf` |
| 14 to 16 | Webex Managed Gateway Command Reference | `WX/yp8gwt` |
| 15 | Supported root certificate authorities; Manage your domains | `WX/WBX9000008850`, `WX/cd6d84` |
| 16 | Site survivability for Webex Calling | `WX/d68vi1` |
| 16 | Colocation of Local Gateway and Site Survivability | `WX/w0qmeu` |
| 16 | Webex App, Site survivability | `WX/dgjdi9` |
| 17 | Configure Hot Desking for phones; Hot desk only devices | `WX/eb1du4`, `WX/n6fhptq` |
| 17 | Webex Calling configuration workflow (hoteling) | `WX/32gfts` |
| 17 | Auto attendants; Hunt groups; Configure Call Queue | `WX/nsioxoi`, `WX/o6rfjeb`, `WX/nzkg083` |
| 17 | Create schedules in Control Hub; Operating modes | `WX/n6wyx8t`, `WX/fozeml` |

## Doubts (no question may depend on them)

**Local Gateway (14, 15)**
- SAN of an SRV trunk: `jr1i3r` says the names behind the SRV are *optional* in the SAN, `n0xb944` that the SRV record and the derived A record are *required*. The chapter advises both. A question may use a certificate without the SRV name (wrong on both pages), never one without the A names.
- Client authentication EKU: `jr1i3r` says that a server-only certificate is accepted. The chapter doesn't mention EKU.
- Limit of 250 calls and refusal with `403 Forbidden`: documented, but a figure. Write the limit in the stem. No figure is given for the capacity of a certificate-based trunk.
- `jr1i3r` isn't consistent about the username: its example uses one value in the command and another in the explanation. The chapter follows the command (`credentials number` = Line/Port, `username` = authentication username).
- `registrar … expires 240`: the Preferred Architecture says that Webex applies its own value. Don't ask for the real refresh interval.
- `show sip-ua register status` may not reflect registrations made in a tenant (already in the report C-clcor-7). It isn't in chapter 14. No question on its output for this trunk.
- Exact effect of a missing `otg=` rule, or of a missing keepalive profile, isn't described as a symptom. The chapter gives the documented role of each line; the troubleshooting tables of 14 and 15 are reasoned from these roles. Give deciding evidence in a stem.

**Survivability (16)**
- First IOS XE release: 17.12.3 on `d68vi1`, 17.9.3a elsewhere. No release is given.
- Call forwarding, hunt group and auto attendant in Survivability mode: supported only from a recent release, by hand. State the release or avoid it.
- Several locations on one gateway is documented. The reverse, several gateways for one location, is excluded only by the Preferred Architecture. No question.
- "A phone that hasn't received its file since the assignment doesn't know the gateway" and "a user created since the last synchronization can't register" are consequences of the documented mechanism, not sentences of the page.

**Calling features (17)**
- Skill-based routing: the wizard on `nzkg083` offers Circular, Top Down and Longest Idle; the CSV table of the same page lists Simultaneous too, and omits Longest Idle. Only Weighted is excluded by both, and the chapter says only that.
- Number of the hunt group agents, queue sizes, timers: not given.
- Alternate numbers of queues are being replaced by DNIS entries. Left out.
- Hunt group and business hours: `upg0eu` says no, `fozeml` shows that modes apply to hunt groups. The chapter follows `fozeml` and refers to chapter 32.
- Hoteling: one short source (`32gfts`). Use it as a distractor or contrast only.
- Models that accept the voice portal sign-in are fewer than those that show the QR code. The model never decides.

## Chapter to complete / correct

- None of the four is incomplete. Sources weren't enough for a sample `show` output on either trunk: chapters 31 and 34 should take theirs from a page that shows one.
- Chapter 34 owns the statuses and messages of the trunk, 23 the ports, 32 the modes, 33 the route groups, 53 the dial plan with Unified CM: 14 to 17 refer to them.
- Limits known and left out of the text: CUBE high availability as a Local Gateway (`WX/ndiofhf`), diagnostic signatures, Webex for Government cipher.

## Access and rules

- `www.cisco.com`: no request sent by this task. The PDF above was read from the copy of A-clhct.
- No refusal (401, 403, 429) from `help.webex.com`. One WebSearch, limited to Cisco hosts; no fact comes from it alone.
- No instruction addressed to an AI was noticed in the pages read. No git command. Nothing written outside the four chapters, this report and the private scratch folder.
