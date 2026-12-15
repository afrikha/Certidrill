# C-sise-2 — Course chapters 22, 23, 24, 25 (300-715 SISE v1.2), English only

## Files written

| File | Objectives | Prose words (code blocks excluded) |
| --- | --- | --- |
| `content/sise/course/chapters/22-pki-mfa-local-stores.en.md` | 2.2.3, 2.2.4, 2.2.5 | 2,203 |
| `content/sise/course/chapters/23-wireless-dot1x.en.md` | 2.3.1 | 1,706 |
| `content/sise/course/chapters/24-wired-ibns2-host-modes.en.md` | 2.4.4 | 1,585 |
| `content/sise/course/chapters/25-deployment-modes-mab.en.md` | 2.4.1, 2.4.2, 2.4.3, 2.5.1 | 1,932 |

No `.fr.md`, no `fr` keys; course.yaml, objectives and blueprint untouched. Plain `wc -w` gives 2,160–2,600 because table pipes and IOS XE code blocks count. Chapter 22 cross-refers to chapter 21 (AD/LDAP) and 23; 23 teaches EAP methods and certificate validation (as A-sise planned), 24 and 25 refer to it.

## Checks

- `npx tsx factory/check-cert.ts sise 22-pki-mfa-local-stores 23-wireless-dot1x 24-wired-ibns2-host-modes 25-deployment-modes-mab`: `referential OK`, **course problems (your chapters): 0** (all chapters: 0).
- `npm run content:validate -- --cert sise --course --chapters 22-pki-mfa-local-stores,23-wireless-dot1x,24-wired-ibns2-host-modes,25-deployment-modes-mab`: 0 problems, 0 warnings; 36/36 objectives covered.

## Sources (fetched on www.cisco.com and duo.com, December 2026)

- ISE 3.5 Administrator Guide: Asset Visibility (internal users, password and account disable policies, identity groups, endpoint identity groups, identity source sequences, certificate authentication profiles, RADIUS token and RSA SecurID), Segmentation (policy sets, default rules and failure options, allowed protocols, Duo MFA integration from 3.3 patch 1, authorization profiles), Basic Setup (system and trusted certificates, certificate status validation OCSP/CRL).
- Catalyst 9300 IOS XE 17.15 Security Configuration Guide (IBNS overview, identity control policies, service templates incl. the LOW_IMPACT_TEMPLATE example, interface templates, 802.1X, RADIUS, critical voice VLAN) and 17.18 Security Command Reference (`access-session host-mode multi-host [peer]`, `access-session mac-move deny`, `authentication violation`, `authentication priority`).
- Tech note "Standardize wired 802.1X on access points" (IOS XE 26.1, ISE 3.5): closed-mode IBNS 2.0 policy, global RADIUS attributes, templates, `show access-session` layout (used for the only output exhibit).
- Catalyst 9800 17.15 configuration guide (WLAN security, WPA3, AAA override and VLAN override, CWA policy profile with `nac`, MAC filtering) and tech note 213919 (9800 + ISE 802.1X).
- Cisco Wired 802.1X and MAB Deployment Guides (monitor / low impact / high security modes, MAB sequence, attribute formats, 90-second timeout formula), Cisco SD-Access design guide (open/monitor, low-impact, closed; brownfield vs greenfield), duo.com Cisco ISE RADIUS page.

## Doubts and unverified points

1. **Phased-mode definitions (chapter 25)** — main doubt. The current ISE Secure Wired Access prescriptive guide is on community.cisco.com (403, and not an accepted host). Monitor / low impact / closed are taught from the 2011 cisco.com 802.1X and MAB deployment guides plus the current SD-Access design guide and the 9300 LOW_IMPACT_TEMPLATE example. ISE-side monitor-mode authorization (for example a permit-all result) is not prescribed.
2. **IBNS keyword semantics (chapter 24)**: the fetched pages give the keywords and defaults (`match-all` default, `do-until-failure` default) but no definition of `match-first`, `do-all` or `do-until-success`. The chapter names them without detailed semantics. The name of the IBNS violation event was not found, so violations are described as actions only.
3. **Multi-auth and voice**: the 9300 command reference says only one voice device in multi-auth with a voice VLAN; the configuration guide also says "multiple authenticated clients on both the voice VLAN and data VLAN". The chapter follows the command reference.
4. **Continue failure option (chapter 22)**: the ISE 3.5 guide has two lists. The chapter only says that Continue works for MAB and PAP-type requests and that MS-CHAPv2-based requests are always rejected (common to both lists).
5. **WPA2-Enterprise defaults on the 9800 (chapter 23)**: no page states the default security of a new WLAN; the chapter infers WPA2 + 802.1X AKM from the WPA3 procedure that removes them. The policy tag submode prompt was not seen, so the tag commands are given in prose.
6. **RADIUS ports**: the 9300 defaults table says 1645/1646; all examples use 1812/1813 explicitly, and no point depends on the default.
7. **Message Authenticator Required On Response** for RADIUS Token (BlastRADIUS) is not taught: the guide's default wording is unclear.
8. Chapter 24 global configuration combines verified commands from the tech note and the 9300 guide; `radius-server attribute 6 on-for-login-auth` and `attribute 31 send nas-port-detail mac-only` were left out to keep the block short.
