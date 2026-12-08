# A-ccst-net — architect report, CCST Networking (100-150)

Date: 2026-12-08. No web fetch was needed: every exam fact comes from `factory/reports/R-cisco-5.md` §2 and the
saved topics text `factory/sources/cisco/100-150-v2023-01-23.txt` (used verbatim, page footers ignored).

## Files written

- `content/ccst-net/objectives.yaml`: 6 domains, 25 groups, 25 objectives.
- `content/ccst-net/blueprint.yaml`
- `content/ccst-net/course/course.yaml`: 7 modules, 16 chapters (`00-getting-started` + 15).
- `factory/plans/ccst-net.json`: level `entry`, bankTotal 525 (= ceil(50 × 10 × 1.05)); every objective in exactly one chapter.
- `factory/profiles/ccst-net.md` (445 words).

## Checks

- `npx tsx factory/check-cert.ts ccst-net`: `referential OK: ccst-net v100-150 (blueprint 2023-01-23), 6 domains, 25 objectives`; 57 course problems, all expected (32 missing chapter files, 25 objectives covered by no section yet).
- `npm run -s content:validate -- --cert ccst-net`: only the same 57 course problems; nothing on blueprint or objectives, no unknown-vendor message for Cisco with this code.

## Decisions and unusual points

1. **One objective per topic.** In the 100-150 PDF every numbered topic has exactly one bullet, so every group has a single objective = that bullet's text verbatim (25 objectives, matching R-cisco-5's count). Bullets that list many terms (1.5 protocols, 5.5 show commands, 6.2 security concepts) stay one objective, as the task's rule for term lists says. Group titles = topic texts with the trailing period dropped (as in the gcp-cdl model). Domain codes: `concepts`, `addressing`, `endpoints`, `infrastructure`, `diagnostics`, `security`.
2. **Domain weights (hypothesis).** Proportional to objectives per domain: 5 / 3 / 4 / 5 / 5 / 3 of 25 = 20 / 12 / 16 / 20 / 20 / 12 %. Rounded to 0.05 they sum to 95 %, so the two 12 % domains (addressing, security) have the range 0.10–0.15 (sum 0.95–1.05, accepted by the schema); the others are fixed (0.20, 0.15, 0.20, 0.20).
3. **maxPerObjective = 4**: the highest share per objective is addressing/security at 0.15 / 3 objectives → ceil(50 × 0.15 / 3) + 1 = 4 (the 0.20 domains with 5 objectives give 3).
4. **Course merges** (light topics of the same section): 1.2 + 1.3, 2.1 + 2.2, 3.1 + 3.2, 3.3 + 3.4, 4.1 + 4.2 + 4.3, 4.4 + 4.5, 5.2 + 5.3, 5.4 + 5.5, 6.1 + 6.2. No split. Heaviest chapters to watch for length: `21-ipv4-addressing` (classes, NAT, subnetting), `53-device-access-show` (access methods + 11 show commands, privilege levels, help) and `61-security-concepts` (6.2 is long). Free: `00-getting-started`, `11-network-models`.
5. **Readiness/progression** copied from `content/ccna/blueprint.yaml` (pass 80); the 10 level titles are new, in English and French.
6. **French**: Cisco publishes no French exam topics; all French titles are Certidrill translations. Choices to review: "throughput" → « débit »; "on-premises" → « locaux » (shared glossary); "troubleshooting" → « résolution des problèmes » (shared glossary, not « dépannage »); "accounting" (AAA) → « traçabilité »; "rack layout" → « disposition dans la baie »; "help desk" → « support technique (help desk) »; "Demonstrate" → « Démontrer »; WPA modes "Personal"/"Enterprise" kept in English; "2.4GHz" → « 2,4 GHz ». No term was added to any glossary (not in my file list).
7. **Names (profile, last bullet)**: no page was fetched for them. Catalyst Center (formerly DNA Center) and Meraki come from the CCNA profile checked 2026-12-07; Microsoft Entra ID (formerly Azure AD) from the factory brief; macOS for the topics' "Mac OS", Wi-Fi 6/6E = 802.11ax and Wi-Fi 7 = 802.11be are standard designations. Course and question writers should still verify them on wi-fi.org / cisco.com before relying on them.

## Doubts

- The Learning Network page links a second PDF (created 2023-04-10, wording differs in four places, e.g. 2.2 "CIDR (slash notation)", 5.2 "filtering a capture"). As instructed, the saved 2023-01-23 PDF is the scope; writers may treat "filtering a capture" as background only.
- questionCount 40–50, the 80 % pass mark, the type mix and the domain weights are all Certidrill hypotheses (Cisco publishes none).
- The topics name "show interface status" and "show interface x"; IOS accepts the abbreviation, the full command is `show interfaces status` / `show interfaces <id>`. Writers should show the full form and mention that the abbreviation works.

## Documentation hosts not in `lib/vendors.ts` (cisco) that writers will likely need

- `www.wireshark.org` (5.2: capture, save/open .pcap/.pcapng — Wireshark User's Guide). Listed in BRIEF-CISCO's additional sources but not in the cisco `docsHosts`.
- Android network settings and Wi-Fi (3.4): `support.google.com` (path `/android/`).
- Apple iOS Wi-Fi settings (3.4): `support.apple.com` is listed, but only `/guide/mac-help/` paths are accepted; iPhone pages need `/guide/iphone/` (and possibly `/en-us/` support articles such as the Wi-Fi recommended-settings page).
- Windows (3.4, 5.3, 6.2): `learn.microsoft.com` is limited to command, networking and NetTCPIP/NetAdapter paths; Active Directory (6.2) needs `/en-us/windows-server/identity/ad-ds/`.
- iPerf (1.2): `software.es.net` (iperf3 documentation) or `iperf.fr`.
- Security concepts (6.2), if Cisco pages are not enough: `csrc.nist.gov` / `nvlpubs.nist.gov` (listed in BRIEF-CISCO, absent from the cisco `docsHosts`).
- `catalogOrder` of the cisco vendor lists only `ccna`; the orchestrator may want to add `ccst-net` (I did not edit `lib/`).
