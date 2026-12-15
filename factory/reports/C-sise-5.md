# C-sise-5 — course chapters 51, 52, 53, 61 (SISE, English only)

Date: 2026-12-15. Written for Cisco ISE 3.5 (no patch-only feature taught as exam content).

## Files written

- `content/sise/course/chapters/51-byod-functionality.en.md` (5.1.1, 5.1.2, 5.1.3), about 2,040 words (`wc -w`, markup included)
- `content/sise/course/chapters/52-byod-onboarding.en.md` (5.2.1), about 2,080 words
- `content/sise/course/chapters/53-byod-certificates-lifecycle.en.md` (5.3.1, 5.4.1), about 2,200 words
- `content/sise/course/chapters/61-posture-concepts.en.md` (6.1.1), about 1,920 words

Checks: `npx tsx factory/check-cert.ts sise 51-byod-functionality 52-byod-onboarding 53-byod-certificates-lifecycle 61-posture-concepts` → 0 problems for these chapters; `npm run -s content:validate -- --cert sise --course --chapters ...` → 0 problems.

## Sources (fetched 2026-12-15)

The ISE 3.5 HTML chapters are cut short by WebFetch (the CA, client provisioning and native supplicant sections were missing), so the chapter PDFs were fetched with WebFetch and read with `pdftotext`:
- ISE 3.5 Administrator Guide: Bring Your Own Device (BYOD), Compliance, Basic Setup (Cisco ISE CA Service, OCSP, certificate renewal), Segmentation (default authorization rules and smart conditions), Secure Access (MDM attributes and polling). Release notes 3.5 (patch numbers of new posture features).
- Tech notes: 217161 (Understand ISE Internal Certificate Authority Services: hierarchy, EST port 8084), 222841 (ISE BYOD single and dual SSID with Catalyst 9800, ISE 3.3), 216535 (single SSID BYOD on Windows), 213920 (CWA on Catalyst 9800), 213919 (802.1X on Catalyst 9800), 113362 (CWA with a switch).
- Catalyst 9800 17.15 configuration guide, Central Web Authentication (`aaa-override`, `nac`, redirect ACL predefined, deny/permit meaning, `client ... server-key 0 ...`).
- Catalyst 9300 IOS XE 17.15 Security Configuration Guide: Web-Based Authentication (HTTP server, SISF device tracking prerequisite, HTTPS interception for CWA redirect not supported, permit = CPU) and RADIUS (`aaa server radius dynamic-author` prompts, `radius server` / `aaa group server radius`).

All CLI blocks use commands and prompts seen on those pages; no command output exhibit was written (none needed).

## Doubts and decisions

1. **Default certificate template name.** The 3.5 guide lists `EAP_Authentication_Certificate_Template` (with `CA_SERVICE_Certificate_Template` and `pxGrid_Certificate_Template`), but its MAC-randomization step says "EAP Certificate Template" and tech note 216535 says `EAP_Certificate_Template`. The chapter uses the 3.5 list name. Questions should not hinge on the exact spelling.
2. **Blocked list authorization profile.** The Segmentation table gives the default rule `Wireless Black List Default` → `Blackhole_Wireless_Access`; the CA service section of Basic Setup calls the profile `Block_Wireless_Access` (with `url-redirect-acl=BLACKHOLE`). Chapter 53 cites both names.
3. **Issued certificates path.** The guide gives both "Administration > System > Certificates > Endpoint Certificates" and "Certificate Authority > Issued Certificates" (revoke procedure). The chapter uses the revoke procedure path.
4. **Root CA regeneration.** Tech note 217161 names the button "Replace ISE Root CA Certificate Chain"; the 3.5 guide shows "Regenerate Root CA For All Nodes / For Secondary Node(s)" with a status page (root CA regeneration monitoring is a patch 5 feature per the release notes). The chapter only names Certificate Signing Requests > Generate CSR > ISE Root CA.
5. **Native supplicant OS list.** The 3.5 guide still lists Windows 7, 8 (excluding RT), Vista and 10, and no Windows 11; the chapter quotes the guide's list as such.
6. **Ports.** EST on 8084 comes from tech note 217161 (based on ISE 3.0); the SCEP URL on port 9090 appears only in the ASA VPN enrollment section; OCSP responder 2560 from the 3.5 guide.
7. **HTTPS redirect on switches.** The 9300 17.15 guide says HTTPS traffic interception for the CWA redirect is not supported; tech note 113362 (2016, Catalyst 3560) says `ip http secure-server` is required to redirect HTTPS. Chapter 52 follows 17.15 (redirect ACL permits TCP 80 only). Note for FIX: chapter 62 (another agent) has `permit tcp any any eq 443` in its posture redirect ACL; posture redirect may differ from CWA, but the two chapters should be reconciled.
8. **Posture features left out as patch-only or unconfirmed.** Sessionless posture (3.5 patch 5), continuous reassessment (patch 3), posture policy export (patch 4); posture mutual TLS (in the guide, not in the release notes); the Visibility requirement type (in the guide, not in the release notes). None is taught in chapter 61.
9. **Posture status set.** Chapter 61 teaches Unknown, Compliant, NonCompliant (the guide's three profiles). The guide also mentions a Pending state in posture state synchronization; not taught. The 3.5 table misprints the definition of `Non_Compliant_Devices` (equals Compliant): the chapter gives no definition for it.
10. **"No matching posture policy → Unknown"**: the guide says "may be set to unknown"; chapter 62 says the Default Posture Status applies when no client provisioning policy matches. Chapter 61's trap is worded with "may".
11. **Authorization rule order.** The chapters state first match and that onboarding-specific rules go above the default rule (guide: "Insert additional policy rules above the default rule"); the position of `Wireless Black List Default` in the default policy set is not stated (not confirmed).
12. **9800 GUI name of `nac`** (ISE NAC / RADIUS NAC) not confirmed; the chapter uses the CLI keyword only.
13. **Reinstate.** Blocked List portal text: a found device is reinstated without registering again; status text: a reinstated stolen device returns to Not Registered and must be deleted, added back and onboarded. Chapter 53 gives both (lost vs stolen).
14. **Device tracking** prerequisite stated in prose only (no SISF command shown).
15. Retry URL default `192.0.2.123` is the value Cisco documents (a documentation address).
