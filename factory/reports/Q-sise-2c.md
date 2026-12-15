# Q-sise-2c — SISE policy questions (2.5.1 MAB, 2.6.1 TrustSec, 2.7.1 policies)

72 standalone questions in `content/sise/questions/policy/`, prefix `sise-2c-`, all `status: draft`, English only.

- Objectives: 2.5.1 = 24 (`sise-2c-mab-*`), 2.6.1 = 24 (`sise-2c-ts-*`), 2.7.1 = 24 (`sise-2c-pol-*`).
- Types: single 52, multi 12 (11 "Choose two.", 1 "Choose three."), dragdrop 5, ordering 3. Difficulty: 18 easy, 36 medium, 18 hard (6/12/6 per objective).
- Exhibits: 24 of 72. Single-answer positions: a 13, b 14, c 12, d 13.
- Check: `CERT=sise npx tsx factory/validate.ts --prefix sise-2c-` gives 0 problem(s). `npm run content:validate -- --cert sise` gives 0 problems and 0 warnings for the whole bank (681 files).

## Sources fetched (2026-12-15)

- ISE 3.5 Administrator Guide:
  - "Segmentation": policy sets and evaluation flow, authentication failure options, Continue cases, smart conditions, operators, exceptions, authorization profiles and common tasks, DACLs, allowed protocols (Process Host Lookup, CHAP), MAB for Cisco and non-Cisco devices, RADIUS settings (repeated failures), and the whole TrustSec part (general and matrix settings, security groups, egress policy, Monitor All, Network Device Authorization, CoA, SXP).
  - "Asset Visibility": endpoint Static Group Assignment, anomalous behavior detection.
  - "Secure Access" (page `b_ISE_admin_secure_wired_access.html`; the exact page title is "... Release 3.5 - Secure Access ...", not "Secure Wired Access"): Advanced TrustSec Settings, network device profiles.
- Catalyst 9300 IOS XE 17.18.x:
  - Security Configuration Guide, chapters "Configuring IEEE 802.1x Port-Based Authentication" and "Configuring Identity Control Policies".
  - Command Reference, "Security" (`authentication priority`, `show access-session` layouts).
  - Cisco TrustSec Configuration Guide, chapters "Cisco TrustSec Overview", "Configuring Security Group ACL Policies", "Configuring SGT Exchange Protocol", "Configuring Security Group Tag Mapping", "Configuring SGT Inline Tagging", "Configuring Endpoint Admission Control".
- "MAC Authentication Bypass Deployment Guide - Cisco" (TrustSec 1.99 era).
- Tech notes: "Setup ISE 3.4 PAC-less Authentication between ISE and NAD for Trustsec" (`show cts environment-data` layout) and "Configure ISE 2.0 TrustSec SXP Listener and Speaker".

## Exhibits

- `show` outputs follow layouts seen on the fetched pages:
  - `show access-session` and `show access-session mac ... details` (17.18 command reference);
  - `show cts role-based permissions` / `counters` with "(monitored)" (17.18 TrustSec guide);
  - `show cts environment-data` (PAC-less tech note).
  Some lines were left out to stay under 15 lines.
- The other exhibits are configuration excerpts using commands from the 17.18 guides (the IBNS policies are the guide's own examples), or plain-text summaries of ISE tables and fields (policy sets, rules, allowed protocols, egress policy, Advanced TrustSec Settings). They do not copy a screenshot layout.
- Policy set conditions on network device groups are written in prose ("Location is HQ"), because no fetched page shows the exact condition syntax.

## Doubts and choices

- **Service-Type numbering.** The ISE guide and the MAB guide both write "Service-Type equals 1 (Framed)" for MAB EAP and EAP-MD5 host lookups. In RFC 2865, Framed is 2. Questions name Framed and Call-Check only by name; only the value 10 for Call-Check is stated.
- **Restricted VLAN and guest VLAN with MAB.** `sise-2c-mab-guest-vlan-fail` follows the 17.18 guide literally: when MAB authorization fails, the port goes to the guest VLAN, and the restricted VLAN is not supported for MAB clients. The guide's wording is old, so a reviewer may want to confirm it on current IOS XE.
- **"MAB only if 802.1X is enabled".** The 802.1X chapter says so, while the TrustSec EAC chapter says MAB does not require 802.1X first. No question relies on either statement.
- **Timeout formula.** The formula (max-reauth-req + 1) x tx-period comes from the 2011 MAB guide. The 17.18 guide gives the tx-period default as 30 s in its table but 5 s in the procedure. `sise-2c-mab-timeout-formula` sets both values explicitly. `sise-2c-mab-session-timeout-outage` relies on the 30 s / 2 defaults that the MAB guide states and the 17.18 table confirms.
- **Reauthentication labels in the profile.** The guide says "RADIUS-Request (1)" keeps the endpoint connected and "the default RADIUS-Request (0)" disconnects it. The questions use these labels as written.
- **Rejected endpoint release.** The RADIUS settings section says to release a rejected endpoint from Context Visibility > Endpoints by clicking "Remove", or with the ERS call `releaserejectedendpoint`. The answer in `sise-2c-mab-repeated-failures` says "release ... in Context Visibility > Endpoints" and does not name the button.
- **Default SGT names.** The 3.5 guide lists the default SGTs as `SGT_TrustSecDevices`, `SGT_NetworkServices`, … but also writes "TrustSec_Devices" as the Network Device Authorization default. The PAC-less tech note output shows TrustSec_Devices, Network_Services, Quarantined_Systems. The questions use those names.
- **Anomalous behavior detection.** The base feature is used, without a version claim. The strict reprofiling for Call-Check is from 3.5 patch 4 and is not used.
- **SXP roles.** The 17.18 guide says both that `mode` "specifies the role of the remote peer device" and that `local` means the role refers to the local device. `sise-2c-ts-sxp-mode-local` follows the second statement, which the guide's speaker/listener example confirms. The SXP tech note (ISE 2.0) is inconsistent about roles and is not used for them.
- **PAC-less wording.** The 17.18 overview describes PAC-less mode but still mentions PAC opaque in its flow text. The question uses only the explicit restrictions list: ISE 3.4+, all servers with `key`, no IPv6, at most 2 ISE servers, and no credentials needed for SGACL requests.
- **Patch-only features excluded.** Primary/Secondary SGT drop-downs and the multi-select matrix (patch 5), single-IP static mapping and SXP IPv6 (patch 3), and strict reprofiling (patch 4) are not used.
- **Avoided contradictions.**
  - Continue for EAP-TLS: the guide says both "not possible" and "proceeds".
  - Non_Compliant_Devices is listed as "PostureStatus equals Compliant".
  - The policy-set "Monitor Only" wording ("will not be evaluated").
  - The RADIUS 1645/1812 ports.
  None of these is used.
- **Overlap with 3a.** CWA-related decisions (user-not-found Continue, CoA, redirect ACL, static FQDN, local web auth) are left to `sise-3a-*`. `sise-2c-pol-common-tasks-match` shows url-redirect-acl only as one attribute among others.
- **No MAB course chapter yet.** The 2.5 questions could not be checked against a course chapter. The TrustSec and policy questions agree with chapters 26 and 27.
