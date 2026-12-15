# C-sise-6 — course chapters 62, 63, 71 (300-715 SISE v1.2, Cisco ISE 3.5), English only

Date: 2026-12-15. Files written (English only, no `.fr.md`):

- `content/sise/course/chapters/62-posture-conditions-policy.en.md` (about 2,130 words by `wc -w`; 6.2.1)
- `content/sise/course/chapters/63-posture-work-center.en.md` (about 2,200 words; 6.3.1)
- `content/sise/course/chapters/71-aaa-tacacs-device-admin.en.md` (about 2,200 words; 7.1.1, 7.2.1)

`wc -w` counts section markers, tables and code blocks; 63 and 71 sit at the 2,200-word ceiling (2,202 and 2,201).

Check: `npx tsx factory/check-cert.ts sise 62-posture-conditions-policy 63-posture-work-center 71-aaa-tacacs-device-admin` → referential OK, 0 problems for these chapters (other agents' chapters in progress show problems that are not mine).

## Sources fetched (2026-12-15)

- ISE 3.5 administrator guide chapters (www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/): `b_ISE_admin_compliance.html`, `b_ISE_admin_device_admin.html`, `b_ISE_admin_secure_wired_access.html`, `b_ISE_admin_deployment.html`, `b_ISE_admin_licensing.html`, `b_ISE_admin_maintain_monitor.html`, `b_ISE_admin_troubleshooting.html`, `b_ISE_admin_basic_setup.html`, `b_ISE_admin_overview.html`, `b_ISE_admin_byod.html`, `b_ISE_admin_guest.html`, `b_ISE_admin_asset_visibility.html`, `b_ISE_admin_threat_containment.html`.
- ISE 3.5 release notes: www.cisco.com/c/en/us/td/docs/security/ise/3-5/release_notes/cisco-ise-release-notes-35.html (base vs patch 1/3/4/5 feature tables).
- Catalyst 9300 IOS XE 17.15 security configuration guide: `configuring_tacacs_.html`, `configuring_authorization.html`, `configuring_accounting.html`.
- Tech notes: 200208 (ISE and IOS TACACS+ command sets, ISE 2.0: used only for the device output layout and error 13025), 225097 (TACACS+ over TLS 1.3, IOS XE 17.18.1 and ISE 3.4p2: source of the AAA command lines), 217818 (posture with Linux, redirect ACL pattern), 220394 (redirectionless posture), 222260 (agentless posture), 222876 (posture lease).
- RFC 8907 (TACACS+), RFC 2865 and RFC 2866 (RADIUS) from rfc-editor.org.

## Doubts and points for review

1. **Cache Last Known Posture Compliant Status maximum**: tech note 222876 gives up to 200 days (4,800 hours, 288,000 minutes); the ISE 3.5 guide gives 1–30 days, 1–720 hours, 1–43,200 minutes. No number written in chapter 63; questions should not test the maximum.
2. **Posture Work Center top-level menu**: only Client Provisioning, Policy Elements, Posture Policy and Settings (and their sub-pages) are confirmed on accepted hosts. Overview, Network Devices, Policy Sets, Troubleshoot or Reports entries were seen only on community.cisco.com (not an accepted host) and are not mentioned.
3. **"Visibility" requirement type** (chapter 62): listed in the 3.5 guide but not found in the release-notes feature tables; the chapter says "listed in the 3.5 guide" and does not build questions on it.
4. **Patch-only features excluded as exam content** (per profile): continuous reassessment (patch 3), posture policy export/import (patch 4), sessionless posture and extended posture lease (patch 5), Min/Max grace period and USB disk encryption (patch 1), Windows osquery (patch), TACACS+ for ISE CLI administrators (patch 5). Chapter 63 names some of them once as patch features; posture with mutual TLS was left out (patch level unclear).
5. **TACACS+ "encryption"**: Cisco IOS XE pages say the exchanges are encrypted; RFC 8907 calls it obfuscation. Chapter 71 gives both (classic exam wording plus the RFC nuance).
6. **`aaa authorization config-commands` default**: Cisco pages are contradictory; chapter 71 states only what the command and its `no` form do.
7. **RADIUS ports**: RFC 2865 uses 1812 (early deployments 1645); Cisco pages differ on IOS defaults (1645/1646 vs 1812/1813). Chapter 71 states the RFC ports only.
8. **Catalyst 9300 TACACS+ example** writes `aaa authentication login default tacacs+ local` and `aaa authorization exec default tacacs+` (no `group` keyword); chapter 71 uses the `group <server-group>` form from tech note 225097 (and 200208).
9. **Remove Agentless Plugin after each run**: the 3.5 guide shows it disabled and recommends keeping it disabled, while tech note 222260 says agentless posture "automatically removes itself upon completion". Chapter 63 keeps the guide's statement only.
10. **Console authorization**: the 9300 guide says AAA authorization is disabled on the console by default; chapter 71 does not name the command that enables it.
11. **Exhibits**: chapter 62 shows a redirect ACL following tech note 217818; chapter 71 shows an IOS XE AAA configuration adapted from tech note 225097 (server, group, key and names are examples; the key is an obvious placeholder) and a short device output following the tech note 200208 layout ("Command authorization failed."). No `show` output from ISE or IOS XE invented.
12. Not sourced on a fetched Cisco page, kept from RFC 8907: authentication status names GETUSER/GETPASS, authorization PASS_ADD/PASS_REPL, accounting START/STOP/WATCHDOG, single connection flag.
