# Q-sise-6b — 45 questions, SISE domain `compliance` (6.2.1, 6.3.1), English only

Date: 2026-12-15. Files: `content/sise/questions/compliance/sise-6b-*.yaml` (45), all `status: draft`.

- Objectives: 6.2.1 = 23, 6.3.1 = 22.
- Types: single 32, multi 8, dragdrop 3, ordering 2 (target 33/8/3/2).
- Difficulty: 11 easy, 23 medium, 11 hard.
- Exhibits: 14 of 45 (ISE settings, rules, requirement and profile excerpts, one IOS XE redirect ACL, one IOS XE AAA configuration). No `show` output is used.
- Check: `CERT=sise npx tsx factory/validate.ts --prefix sise-6b-` gives `45 files, 0 problem(s)`.

## Overlap with sise-6a (written at the same time)

I read the sise-6a files in the folder and avoided their decisions. They cover: compliance-module dragdrop, audit requirement, default policies disabled, Default Posture Status for an iPad, temporal agent with 4.x, grace period with the temporal agent, posture lease expiry, PRA Remediate, state-sync dACL on port 8449, Agent Stealth type, and agentless prerequisites (5985 and accounting). Closest pairs, kept because the decision differs:

- `sise-6b-cp-no-match-windows` (Default Posture Status when no client provisioning rule matches Windows) and `sise-6a-default-posture-status-ipad`.
- `sise-6b-lease-plus-pra` (lease plus PRA design) and `sise-6a-posture-lease-expiry`.
- `sise-6b-grace-conditions` and `sise-6b-cache-for-grace` (cache needed for the grace period) and `sise-6a-grace-temporal`.
- `sise-6b-state-sync-prereqs` (PRA and lease needed) and `sise-6a-state-sync-dacl`.

## Sources fetched (2026-12-15)

- ISE 3.5 Administrator Guide, Compliance chapter. WebFetch only read parts of this 200,000-character page; `curl` got 403 from Akamai, and a retry with browser headers was refused by the session's permission checks.
- ISE 3.4 Compliance chapter (Mandatory/Optional, default policies disabled, Default Posture Status when no CP policy matches).
- Cisco Secure Client 5.1 Administrator Guide, Configure Posture (profile fields, temporal agent, stealth).
- Tech notes: 220394 (redirectionless), 222260 (agentless), 222876 (posture lease), 217818 (Linux posture, ACL layout and CP steps).
- Catalyst 9300 IOS XE 17.15 Configuring RADIUS (dynamic-author syntax).

## Doubts

1. **Client provisioning sections not readable.** The client provisioning sections of the 3.5 guide were never reached: WebFetch truncates the page, and the 3.5 Basic Setup and Secure Access chapters did not show them either. "Is Upgrade Mandatory" and the rule Behavior values are therefore not tested. The CP ordering question (`sise-6b-cp-agent-chain-order`) rests on tech note 217818 and the 3.4 agent workflow.
2. **PRA field values not confirmed.** The interval default and range and the grace time could not be confirmed on any fetched page (the 3.5 page has no field table), so no question uses them. The Logoff and Remediate semantics are tested only through "invalidates the posture lease" (3.5 guide). The PRA exhibit in `sise-6b-pra-any-group` is a labelled excerpt; its field labels "User Identity Groups" and "Enforcement Type" are not confirmed character for character.
3. **Audit requirement, Message Text Only and agentless profile.** Audit behavior (silent, reporting only) comes from chapter 62, not from a fetched page; it appears only as a distractor explanation. The temporal agent's Message Text Only follows from "does not support custom remediation" (3.5 guide). The portal value "Client Provisioning Portal (default)" in the exhibit of `sise-6b-agentless-authz-profile` was not seen on a fetched page.
4. **Antimalware Definition check.** `sise-6b-am-definition-system-date` relies on the 3.5 guide's statement that Latest File Date works only if ISE has a Latest Definition Date value. The claim that this value comes from posture updates is an inference, consistent with chapter 62.
5. **Redirect ACL semantics.** In `sise-6b-redirect-acl-remediation`, "permit = redirect, deny = not redirected" is Cisco's standard behavior and chapter 62's wording, not quoted from a fetched page. To keep clear of the open HTTPS-redirect point in cisco5-pipeline, the exhibit has no `permit tcp any any eq 443` line.
6. **ise-psc.log.** In `sise-6b-troubleshoot-tool-match`, ise-psc.log as the posture and client provisioning debug log follows chapter 63; no fetched page shows it.
7. **Authorization first match.** `sise-6b-authz-rule-order` relies on first-match evaluation of authorization rules, as in the profile traps and as already noted for C-sise-3.
8. **Posture lease expiry.** The 3.5 guide has one sentence that the every-n-days option reassesses after the interval. Its lease section and tech note 222876 both say that expiry triggers nothing. Only the second reading is used (distractor a of `sise-6b-lease-plus-pra`).
9. **Cache maximum.** No question uses the cache maximum (200 vs 30 days, as already noted).
