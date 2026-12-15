# C-sise-3 — course chapters 26, 27, 31, 32 (300-715 SISE v1.2, Cisco ISE 3.5), English only

Date: 2026-12-15. Files written (English only, no `.fr.md`):

- `content/sise/course/chapters/26-trustsec.en.md` (2.6.1; 2,410 words by `wc -w`, about 2,110 without code blocks)
- `content/sise/course/chapters/27-policy-sets-authorization.en.md` (2.7.1; 2,264 words, about 2,220 without code)
- `content/sise/course/chapters/31-web-authentication.en.md` (3.1.1; 2,204 words, about 2,030 without code)
- `content/sise/course/chapters/32-guest-access.en.md` (3.2.1; 2,295 words, about 2,250 without code)

`wc -w` counts section markers, tables and code blocks: 26, 27 and 32 are above the 2,200-word target (dense decision tables), in the same range as the other SISE chapters.

Checks:

- `npx tsx factory/check-cert.ts sise 26-trustsec 27-policy-sets-authorization 31-web-authentication 32-guest-access` → referential OK, 0 problems for these chapters (other agents' chapters still in progress account for the rest).
- `npm run content:validate -- --cert sise --course --chapters 26-trustsec,27-policy-sets-authorization,31-web-authentication,32-guest-access` → 0 problems in these four chapters.

Method: Cisco pages were downloaded with curl and converted to text locally (WebFetch for the TOC and RFC 3580), then every command, keyword, default, menu path and output layout in the chapters was checked against that text.

## Sources fetched (2026-12-15)

- ISE 3.5 administrator guide (www.cisco.com/c/en/us/td/docs/security/ise/3-5/admin_guide/b_ise_admin_3_5/): `b_ISE_admin_segmentation.html` (policy sets, conditions, authorization profiles, DACLs, TrustSec, SXP), `b_ISE_admin_guest.html`, `b_ISE_admin_secure_wired_access.html` (network device Advanced TrustSec Settings), `b_ISE_admin_maintain_monitor.html` (endpoint purge), `b_ISE_admin_troubleshooting.html`, `b_ISE_admin_basic_setup.html`, `b_ISE_admin_byod.html`, `b_ISE_admin_asset_visibility.html`.
- Catalyst 9300 IOS XE 17.15 TrustSec configuration guide (`b_1715_cts_9300_cg`): overview, SGT mapping, endpoint admission control, SGACL policies, SXP, inline tagging.
- Catalyst 9300 IOS XE 17.15 security configuration guide (`b_1715_sec_9300_cg`): web-based authentication, identity control policies (IBNS 2.0 parameter maps), web authentication redirection to original URL, SISF.
- Tech notes: 222858 (ISE 3.4 PAC-less with C9300 17.15.1: `show cts environment-data` layout), 212216 (NDAC seed: `pac key`), 200278 (SXP: `show cts role-based sgt-map all` and `show cts role-based permissions` layouts), 113362 (switch CWA: redirect ACL, `show authentication sessions interface` layout), 117278, 213920 (Catalyst 9800 CWA, described in prose), 226566.
- RFC 3580 (VLAN attributes).

## Doubts and points for review

1. **Authorization "first match"**: the ISE 3.5 guide says authentication picks the identity source on "the first rule that matches" and that authorization rules are "checked and matched" in table order, but never states "first match" for authorization in so many words (the NDAC policy section does: "the first rule that evaluates to true"). Chapter 27 teaches first match (also listed in the profile's classic traps).
2. **Policy set "Monitor Only"**: the 3.5 guide's policy set table says Monitor Only "will not be evaluated", while the authentication and authorization rule tables say "evaluated, but not enforced" and visible in Live Logs. Chapter 27 describes Monitor Only for rules only.
3. **ISE doc errors avoided**: the smart condition table shows Non_Compliant_Devices as "equals Compliant" and Switch_Web_Authentication as WirelessWebAuth; neither is used. The Dot1X default authentication rule is said to use the internal endpoints database (odd for 802.1X): chapter 27 does not state its identity source.
4. **Hotspot CoA type**: the DRW process says Termination CoA for wired and wireless (Change of Auth with VLAN DHCP Release); the "authorize portals" note says the Hotspot portal supports Reauthenticate and Terminate. Chapter 32 gives both, without calling either one "the default".
5. **Switch `show authentication sessions interface` layout** (chapter 31): the only layout seen is from tech notes on older platforms (3750, 15.x); `show access-session ... details` on 17.15 was not seen with output. The exhibit follows the 113362 layout with a few lines removed.
6. **HTTPS redirect on switches**: tech note 113362 permits TCP 443 in the redirect ACL, but the Catalyst 9300 17.15 guide says HTTPS interception for CWA redirect is not supported; chapter 31 redirects port 80 only and states the 9300 limit.
7. **SGT ranges**: Cisco pages differ (0–65,519, 1–65,533 for `cts sgt`, 16-bit); no range is taught beyond "16-bit" and Unknown = 0.
8. **SGACL monitor mode CLI** on IOS XE is inconsistent in the 17.15 guide (`cts role-based monitor all` vs `monitor enable`): no monitor-mode command is written; only the ISE Allow Monitoring / Monitor All behavior is taught.
9. **Patch-only or later features excluded**: Primary/Secondary SGT drop-downs in authorization profiles (3.5 patch 5), SXP devices with IPv6 (3.5 patch 3), default endpoint purge rules (3.5 patch 5), Lua scripting in authorization profiles and periodic AUP acceptance (`Endpoints.LastAUPAcceptanceHours`, release level unclear) are not taught.
10. **Reauthentication RADIUS-Request (0)/(1)**: ISE wording ((0) disconnects, (1) maintains) is the opposite naming of the switch guide; chapter 27 quotes the ISE wording only (already logged for SCOR chapter 62).
11. **CoA port**: chapter 31 states UDP 1700 for Cisco devices, consistent with SCOR chapter 62 (3799 for RFC 5176 devices).
12. **Overlap**: chapter 32 names sponsor groups (ALL_ACCOUNTS, GROUP_ACCOUNTS, OWN_ACCOUNTS) and self-registration approval only as far as guest flows need them; portal settings and sponsor configuration are left to chapter 33.
