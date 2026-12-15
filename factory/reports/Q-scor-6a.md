# Q-scor-6a — questions, SCOR, domain access (2026-12-15)

## Output

63 standalone questions in `content/scor/questions/access/`, prefix `scor-6a-`, English only, `status: draft`.

- 6.1.1: 21, 6.2.1: 21, 6.3.1: 21
- Types: single 46, multi 11, dragdrop 4, ordering 2 (all or nothing, no NOTE sentence)
- Difficulty: 16 easy, 31 medium, 16 hard
- Correct option positions (single): a 11, b 12, c 11, d 12
- Exhibits: 21 of 63 (configurations, ISE rule and settings summaries, `show authentication sessions`, syslog)
- Checks: `CERT=scor npx tsx factory/validate.ts --prefix scor-6a-` gives 0 problems; `npm run content:validate -- --cert scor --prefix scor-6a-` gives 0 problems and 0 warnings.

## Sources read (curl or WebFetch, 2026-12-15)

- Cisco ISE Administrator Guide 3.4: Guest and Secure WiFi, Asset Visibility, BYOD, Compliance, Segmentation, Secure Access (MDM), Deployment.
- Catalyst 9300 Security Configuration Guide, IOS XE 17.15.x: 802.1x Port-Based Authentication, Identity Control Policies (IBNS 2.0).
- Tech note 113362 (Central Web Authentication with a Switch and ISE).
- FMC 10.x Application detection; duo.com/docs/device-health (Duo Desktop).

## Exhibit layouts

- `show authentication sessions` table and the `%AUTHMGR` / `%MAB` syslog lines follow the layout in the 17.15 802.1X guide.
- The redirect ACL follows the layout in tech note 113362. Its `show authentication sessions interface` details layout is a legacy one, so that session (scor-6a-session-cwa-state) is described in prose.
- The IBNS 2.0 policy excerpt is cut down from Cisco's example in the Identity Control Policies chapter.
- ISE rules and settings are text summaries of GUI fields, not CLI output.

## Doubts and decisions

- **Contradictions logged in the pipeline: no answer depends on them.** These are the RADIUS switch default ports, the default identity source of the ISE Dot1X rule, the two descriptions of multi-auth, and Trust Monitor. Exhibits set the RADIUS ports explicitly. The multi-auth question only uses "several data clients", which both descriptions share.
- **802.1X retransmission timer.** The 17.15 guide shows the tx timer under the wrong command (`authentication timer reauthenticate`, "default is 5"), while its defaults table says 30 s. No question uses it.
- **ISE smart condition `Non_Compliant_Devices`.** The ISE 3.4 table defines it as "Session PostureStatus equals Compliant", which is a copy error. Questions only use the condition names.
- **IBNS 2.0 `access-session closed`.** The guide says the port is open by default under `access-session`. scor-6a-ibns-access-closed relies on this sentence only.
- **Agentless posture prerequisites.** These are TCP 5985 and PowerShell 7.1 or later on Windows, and SSH on macOS. They come from the ISE 3.4 page and may change with later ISE releases.
- **MDM polling.** The external MDM server polling interval is 240 minutes by default. The same chapter also shows a field "Polling Interval … default 3600" in seconds for another server type. The question names the MDM server setting and its 240-minute default only.
- **Temporal Agent and admin rights.** The page says the Temporal Agent "runs as a user process" but does not state that it needs no admin rights. The stem therefore rules out the other options on other grounds (permanent install, ISE connecting with an admin account).
- **Allowed protocols for MAB.** It was not confirmed whether PAP/ASCII must also be allowed for MAB host lookups. scor-6a-phl-disabled therefore offers no PAP option, and its stem shows no allowed-protocols screen.
- **Overlap avoided.** Existing questions already test `dot1x system-auth-control`, `aaa authorization network`, the critical VLAN and `authentication order mab dot1x`, so none of these is tested again. CoA (6.4, scor-6b) and Duo (6.7, scor-6c) appear only in passing; one dragdrop maps a Duo Desktop health check as one of four controls.
