# Q-sise-3a — questions, SISE (300-715 v1.2), domain `guest`, English only

Date: 2026-12-15. 68 standalone questions in `content/sise/questions/guest/sise-3a-*.yaml`, all `status: draft`, `{ en }` only, written for Cisco ISE 3.5 (no patch-only feature).

| Objective | Count | Types | Difficulty (easy/medium/hard) |
| --- | --- | --- | --- |
| 3.1.1 Configure web authentication | 34 | 25 single, 6 multi, 2 dragdrop, 1 ordering | 8 / 18 / 8 |
| 3.2.1 Configure guest access services | 34 | 24 single, 6 multi, 3 dragdrop, 1 ordering | 9 / 16 / 9 |

Total 49 single, 12 multi, 5 dragdrop, 2 ordering (as asked). Difficulty 17 / 34 / 17. 21 questions carry an exhibit (about a third). Correct single answers spread a/b/c/d 13/12/12/12; multi answers varied.

Checks: `CERT=sise npx tsx factory/validate.ts --prefix sise-3a-` → 68 files, 0 problem(s); `npm run -s content:validate -- --cert sise --prefix sise-3a-` → 0 problem(s), 0 warning(s). No sise-3b file existed when I finished, so no stem comparison with 3.3.1 was possible.

## Sources (fetched for this batch)

ISE 3.5 Administrator Guide chapters Guest and Secure WiFi, Segmentation, Secure Access, Maintain and Monitor (plus Deployment, Basic Setup, Asset Visibility and the 3.5 release notes, read but not cited); tech notes 113362 (CWA with a switch), 213920 (CWA on Catalyst 9800), 220405 (LWA with external authentication on 9800), 217457 (EWA on 9800); Catalyst 9300 IOS XE 17.18 Security Configuration Guide, Web-Based Authentication; RFC 5176.

## Topics covered and avoided

- 3.1.1: CWA (MAB continue on user not found, redirect ACL semantics on switch and 9800, CoA, DNS, proxies, called-station-ID), 9800 CWA/LWA/EWA settings in prose (AAA override, NAC, webauth parameter map types, global parameter map, HTTPS interception, webauth-http-enable, FlexConnect redirect ACL), 9300 web-based authentication (prerequisites, custom pages, Apple pseudo-browser, max login attempts), ISE authorization profile common tasks, smart conditions for LWA, third-party NAD redirect and RFC 5176, Device Registration WebAuth.
- 3.2.1: guest types (first login, simultaneous logins, max devices, bypass portal, endpoint group, days and times, retiring a type), guest locations and time zones, purge policy, password and username policies, SMS and email settings, Remember Me logging, guest flow conditions, Hotspot CoA and periodic AUP, access code reappearance, endpoint PurgeDate, guest compliance, Session-Timeout precedence, PSN session services, personas, guest reports.
- Avoided to leave room for sise-3b (3.3.1): portal customization, sponsor groups and sponsor portal settings, self-registration approval, social login. Avoided SCOR 6a decisions (CWA event order, ip http server for CWA, redirect ACL deny on switch, CWA vs LWA for ISE portals, hotspot traits, guest type duration and identity group).

## Doubts and choices

1. **HTTPS interception on Catalyst 9300 for CWA**: the 17.18 guide says HTTPS traffic interception for central web authentication redirect is not supported, while tech note 113362 (old ISE 1.1 / IOS 12.2 example, still Cisco's switch CWA example) uses `ip http secure-server` for HTTPS redirection. No question depends on switch HTTPS interception.
2. **RADIUS ports and CoA port**: contradictory or undocumented (cisco4 notes); no question depends on them.
3. **Segmentation chapter default-rule table is garbled** (Wi-Fi_Guest_Access, Switch_Web_Authentication shown with WirelessWebAuth); not used. Smart conditions used only where the text was clear (Catalyst_Switch_Local_Web_Authentication, WLC_Web_Authentication).
4. **Guest type change propagation**: the guide says changes to access time settings do not apply to existing accounts, but another passage is contradictory; only the first statement is used (sise-3a-gt-retire-guest-type, option d explanation).
5. **9300 guide syntax**: `fail page` in the example vs `failure` in the syntax line (the question uses the syntax line); the interface-level `ip admission` command is garbled on the page, so it is described in prose.
6. **EWA with several portal IPs**: the 217457 note conflicts (URL filter "only option" vs custom ACL); no question built on it.
7. **Patch-only features avoided**: default endpoint purge rules (3.5 patch 5) and OIDC for self-registered portals. sise-3a-endpoint-purge-purgedate uses only the purge conditions, cited from Maintain and Monitor.
8. **Etc/GMT sign** (sise-3a-guest-location-gmt-sign) relies on Cisco's note that the offsets are the opposite of what is shown.
9. **Exhibits**: the only 9800 output is the log trace layout of 213920; `show ip admission configuration` follows the layout in the ISE guest chapter; authorization profile "Attributes Details" follow the `cisco-av-pair = ...` style of the Segmentation chapter; policy rules, guest type and portal settings are written as plain GUI summaries, not as command output. sise-3a-session-timeout-precedence shows `Session-Timeout = 3600` in that style (assumption about the display line).
10. **Condition names in options** (`Network Access:AuthenticationStatus EQUALS UnknownUser`, `Radius:Service-Type EQUALS Call Check`, `Session:PostureStatus EQUALS ...`, `IdentityGroup Name EQUALS Endpoint Identity Groups:GuestEndpoints`) are written in the dictionary:attribute form; the guide writes the posture one as `Session:Posture Status=Compliant`.
11. **sise-3a-called-station-contains** uses CONTAINS in one exhibit rule, a possible mild hint; kept because the question asks which rule fails.
12. **sise-3a-ad-employee-guestflow** relies on the note that GuestFlow also applies to AD and LDAP users who log in as guests; it does not claim how to build an employee rule (AD group availability after the guest CoA is not documented on the fetched pages).
13. **sise-3a-persona-roles-guest** states that the PSN sends the CoA after the guest login; the guide describes the guest server sending the CoA without naming the persona explicitly.
14. **sise-3a-hotspot-access-code-reappear** and **sise-3a-aup-periodic-hotspot** touch Hotspot portal settings (AUP, access code); they are framed on endpoint registration and authorization rules, but a 3.3.1 overlap with sise-3b is possible.
