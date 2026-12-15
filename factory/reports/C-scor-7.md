# C-scor-7 — course, SCOR chapters 61–64 (2026-12-15)

## Files written

- `content/scor/course/chapters/61-identity-compliance-duo.en.md` (6.1.1, 6.2.1, 6.7.1)
- `content/scor/course/chapters/62-ise-dot1x-mab-coa.en.md` (6.3.1, 6.4.1)
- `content/scor/course/chapters/63-exfiltration.en.md` (6.5.1)
- `content/scor/course/chapters/64-xdr-siem-soar-splunk.en.md` (6.6.1, 6.8.1)

English only, no `.fr.md`. Checks: `npx tsx factory/check-cert.ts scor 61-… 62-… 63-… 64-…` → 0 problems (all chapters: 0); `npm run content:validate -- --cert scor --course --chapters …` → 28 chapters, 47/47 objectives covered, 0 problems.

## Sources actually read

- Cisco ISE Administrator Guide 3.4: Guest and Secure WiFi, Asset Visibility (profiler), BYOD, Compliance (posture), Secure Access (MDM), Segmentation (policy sets, authorization profiles, allowed protocols), Threat Containment, Maintain and Monitor (ANC), pxGrid, Basic Setup.
- Catalyst 9300 Security Configuration Guide, IOS XE 17.16.x: 802.1X, RADIUS (CoA configuration), CoA Support, Identity Control Policies (IBNS 2.0).
- Tech note 113362 (CWA with a switch and ISE).
- duo.com/docs: policy, trust-monitor, trusted-endpoints, device-health, risk-based-auth, sso, identity-security.
- Cisco XDR help: getting started, incidents, AI analysis view, detection AI analysis, Investigate, pivot menu, Automate.
- help.splunk.com: ES 8 get started, detections, RBA, findings terminology, UEBA, agentic AI (8.6), SOAR overview, CIM Network Resolution, `stats`.
- Cisco Security Cloud App for Splunk User Guide (PDF); Cisco Secure Access Help (PDF, updated December 9, 2026: threat categories).
- MITRE ATT&CK TA0010, T1048, T1048.003, T1567, T1567.002, T1071, T1071.004, T1095, T1572; RFC 5905, RFC 7194; Talos "Everyday tools, extraordinary crimes" (March 19, 2026).

Note: `www.cisco.com` answered 200 to `curl` on 2026-12-15 (A-scor reported 403); the ISE and Catalyst chapters were read in full that way.

## Doubts and decisions

- **Duo Trust Monitor (6.7 names it)**: duo.com/docs/trust-monitor says it was removed from the Duo Admin Panel in July 2026, its Admin API endpoint ends support on January 31, 2027, and Cisco Identity Intelligence is the only user threat detection option for new customers. A search result quoted another Duo page saying it was unavailable to new Advantage/Premier subscriptions from September 29, 2025 (not fetched). The chapter teaches Trust Monitor as retired and CII (trust levels Trusted…Unknown) as its replacement. Questions should not present Trust Monitor as a current feature to configure.
- **"Adaptive Access policies"**: Duo lists "Adaptive Access Policies" as a product name but the docs do not define it as one feature; the chapter maps it to Duo's policy engine (precedence, settings) plus Risk-Based Authentication. Duo does not state that Risk-Based Authentication is part of Adaptive Access.
- **RADIUS ports**: the Catalyst 17.16 guide gives switch defaults 1645/1646; RFCs give 1812/1813; ISE listens on 1812 and 1645 (auth), 1813 and 1646 (acct). The configuration exhibit sets ports explicitly; questions must not depend on the switch default (same as the ENARSI FIX note).
- **ISE default Dot1X authentication rule**: the ISE 3.4 table says it uses "the internal endpoints database" (looks like a copy of the MAB row). The chapter says the identity source is chosen by the administrator and does not state a default.
- **Host mode multi-auth**: the 17.16 guide describes it both as "one authentication on a voice VLAN and multiple on the data VLAN" and "multiple authenticated clients on both the voice VLAN and data VLAN". The chapter uses the first.
- **authentication priority**: only Cisco's example (`order mab dot1x` + `priority mab dot1x`, "MAB will have priority") was verified; the chapter gives no other priority semantics.
- **Session exhibit (ch 62)**: the `show authentication sessions` table and the `%AUTHMGR`/`%MAB` syslog lines follow the layout of the 17.16 guide. The `details` output is described in prose only (the only layout seen is a legacy tech note).
- **XDR pivot menu**: "Add to custom detections list" is documented as requiring "Secure Client" (probably Secure Endpoint); the chapter names the action without the product.
- **NTP and messenger exfiltration**: no Cisco or ATT&CK page covers NTP exfiltration; the chapter relies on RFC 5905 (UDP 123, 48-octet header, extension fields) and gives generic signs and controls. Messengers: only ATT&CK T1567.004 (webhooks) and a Telegram API procedure example.
- **Versions**: ISE 3.4 guide (no 3.5 guide at the usual URL); IOS XE 17.16 guide (17.17 and 17.18 guides exist; commands used are long-standing).
- **Length**: raw `wc -w` (markup and code included): 61 ≈ 2,560, 62 ≈ 2,330, 63 ≈ 2,190, 64 ≈ 2,080. Chapter 61 goes past the 2,200-word target (three topics); posture and MDM were shortened, with pointers to the posture and MDM chapters (52, 51), which cover them in depth.
