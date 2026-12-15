# Q-sise-4b — SISE questions, domain profiler (4.3.1 CoA, 4.4.1 endpoint identity management)

## Result

- 50 questions in `content/sise/questions/profiler/`, prefix `sise-4b-`, all `status: draft`, English only.
- 4.3.1: 25 (ids `sise-4b-coa-*`); 4.4.1: 25 (ids `sise-4b-eig-*`).
- Types: single 37, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy / 26 medium / 12 hard.
- Exhibits in 15 questions: IOS XE configuration (dynamic-author, interface), ISE settings shown as field lists, a CSV import file. There are no `show` or debug output exhibits because no fetched Cisco page showed a usable layout for CoA (`show access-session` appears on the 17.15 page without sample output). Live Logs and CoA-NAK details are given in prose.
- `CERT=sise npx tsx factory/validate.ts --prefix sise-4b-` returns 50 files, 0 problem(s).

## Sources fetched (2026-12-15)

- ISE 3.5 Administrator Guide chapters:
  - Asset Visibility: profiler CoA global and per-policy settings, exemptions, endpoint identity groups, static assignment, import and export, custom attributes, logical profiles.
  - Maintain and Monitor: ANC, Live Sessions CoA options, endpoint purge.
  - Threat Containment: the network device profile CoA template table is on this page.
  - Secure Access: CoA port per network device.
  - Segmentation: the Suppress Profiler CoA option, default authorization rules.
  - Guest and Secure WiFi: the Hotspot AUP access code and the endpoint group.
- Catalyst 9300 IOS XE 17.15 Security Configuration Guide: Change of Authorization Support, Configuring RADIUS.
- RFC 5176.

## Doubts and points for review

- **Last/rerun reauthentication.** The ISE 3.5 guide (Live Sessions) says "Session reauthentication with last/rerun" is not supported in Cisco IOS. The Catalyst 9300 17.15 CoA chapter documents `subscriber:reauthenticate-type=last|rerun`. No answer depends on this. The explanation of `sise-4b-coa-livesession-port-bounce` option d does not mention it.
- **ANC configuration order.** The ISE guide is not consistent: its "Before you begin" asks for the exception authorization policies first, while the procedure creates the ANC policy and then associates it with the rule. The ordering question `sise-4b-coa-anc-pxgrid-order` orders runtime events instead, to avoid this ambiguity. The CoA type that ANC Quarantine sends is not documented, so the event says only that SW1 "sends a new RADIUS Access-Request".
- **Blocked List group name.** The group is "Blocked List" on the identity group pages but "Endpoint Identity Groups:Blocklist" in the default rule table (Wireless Black List Default). The questions use "Blocked List" and never quote the rule condition.
- **CoA port mismatch.** The Network Devices CoA Port note says that a per-device CoA port must also be set in the network device profile, which is unclear. `sise-4b-coa-port-mismatch` therefore fixes the switch side (`port 1700`) and says that the ISE device settings must not change.
- **Switch default listening port.** The 17.15 RADIUS chapter does not give the default port of `aaa server radius dynamic-author`. No answer depends on it.
- **Policy default CoA type name.** The guide calls the default "General Setting" in one passage and "Global Settings" in the policy field table. The questions use "Global Settings", as chapter 41 does.
- **Patch-only feature left out.** The 3.5 patch 5 system purge rules (Unknown 15 days, Profiled 30 days, and others) are left out under the profile rule "no patch-only features". The default schedule (daily at 3:00 a.m. in the primary PAN's time zone, endpoints older than 30 days) is from the base text.
- **Hotspot AUP question.** `sise-4b-eig-hotspot-aup-purge` relies on one Guest chapter sentence: the AUP access code page appears only after the MAC address is removed from the portal's endpoint identity group, by manual deletion or by endpoint purge.
- **RFC 5176 silent discard.** In `sise-4b-coa-nak-session-not-found`, the explanation that a key mismatch gives a timeout rather than a NAK comes from RFC 5176. The RFC says a request with a wrong Message-Authenticator is silently discarded, and ISE sends Message-Authenticator by default. Cisco's switch pages do not describe the switch's behaviour.
- **Overlap with sise-4a.** My first draft of a "disabled parent policy breaks the group used in authorization" question had the same decision and answer as `sise-4a-parent-disabled`. I replaced it with `sise-4b-eig-static-policy-logical-coa`. Close but distinct decisions to check in review:
  - `sise-4b-eig-static-group-kiosk` (static flag versus dynamic move) and `sise-4b-eig-preprovision-static` (creating an endpoint ISE has never seen on the Endpoints page versus the group widget) both end in Static Group Assignment.
  - `sise-4b-coa-livesession-shutdown` and `sise-4b-coa-livesession-port-bounce` share the same four Live Sessions options, with different answers.
- **Statements in chapter 43 not confirmed.** For FIX-sise-course, two sentences of chapter 43 were not seen on the fetched pages:
  - "ISE still records the policy they would match" (statically assigned endpoints).
  - The Live Sessions "ANC status" column. The Maintain and Monitor guide lists an ANC Status field in a session column table, which is probably Live Sessions.

  No question uses either.
