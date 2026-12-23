# C-clhct-3 — course chapters 21, 22, 23 and 31 (synchronization failures, roles, network, Webex Calling method)

Date: 2026-12-23. English only, all in `content/clhct/course/chapters/`.

| File | Objectives | Words (`wc -w`) |
|---|---|---|
| `21-user-synchronization-failures.en.md` | 2.1.1, 2.1.2 | 2,194 |
| `22-control-hub-roles.en.md` | 2.1.3 | 2,194 |
| `23-network-bandwidth-qos.en.md` | 2.2.1, 2.2.2 | 2,195 |
| `31-webex-calling-method-tools.en.md` | 3.1.1 | 2,197 |

Check: `npx tsx factory/check-cert.ts clhct 21-user-synchronization-failures 22-control-hub-roles 23-network-bandwidth-qos 31-webex-calling-method-tools` → 0 problem for these chapters (the other problems counted by the tool are chapters of other tasks).

Exhibits are fictitious and simplified; the figures were recomputed:
- 21: 236 + 4 = 240; 172 + 8 = 180; 172 + 233 = 405; 233 above a threshold of 20.
- 23: 20×2×40 = 1,600; 30×80 = 2,400; 10×2×80 = 1,600; 4×1,500 = 6,000; total 11,600 kbps.
- 31: 6.1% and 88 ms are above the hop limits (2.5%, 75 ms); at Bruno's endpoint 6.1% is above 5%, 90 ms is below 150 ms, so the loss alone makes it poor. Lyon 09:05 in winter = 08:05 UTC.

## Pages read (references for `course.yaml`, not edited here)

`WX/` = `https://help.webex.com/en-us/article/`. All read with `curl` (200) on 2026-12-23 unless stated.

| Chapter | Subject | URL |
|---|---|---|
| 21 | Directory Connector deployment guide, with its troubleshooting part | `WX/zqvufbb` |
| 21 | SCIM 2.0 custom application in Entra ID | `WX/3211gv` |
| 21 | Legacy gallery application, SCIM 1.1 | `WX/6ta3gz` |
| 21 | Entra ID Wizard App | `WX/heauzeb` |
| 21 | Manage synchronized Entra ID users | `WX/d3p9vfb` |
| 21 | Users list and statuses | `WX/nikzbgy` |
| 21 | Provisioning in quarantine status | https://learn.microsoft.com/en-us/entra/identity/app-provisioning/application-provisioning-quarantine-status |
| 21 | No users are being provisioned (Skipped, nested groups) | https://learn.microsoft.com/en-us/entra/identity/app-provisioning/application-provisioning-config-problem-no-users-provisioned |
| 21 | How provisioning works | https://learn.microsoft.com/en-us/entra/identity/app-provisioning/how-provisioning-works |
| 22 | Assign organization account roles in Control Hub | `WX/fs78p5` |
| 22 | Custom roles in Control Hub | `WX/x7l1qbb` |
| 22 | Delegate location administration | `WX/760wbi` |
| 22 | External administrator roles | `WX/nk1ktdo` |
| 21, 23 | Network requirements for Webex services | `WX/WBX000028782` |
| 23 | Port reference information for Webex Calling | `WX/b2exve` |
| 23 | Media source port ranges for the Webex App | `WX/3btu5u` |
| 23 | CScan, network test for Webex Calling | `WX/y27bej` |
| 23 | Bandwidth settings of devices | `WX/51qu5cb` |
| 23 | Meetings: details of a session, thresholds | `WX/ni3wlvw`, `WX/n0rlwxe` |
| 23 | Preferred Architecture for Webex Calling, tables 7 to 10 (saved copy of another task of the same day, not fetched here) | https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf |
| 23, 31 | Troubleshoot Webex Calling calls | `WX/frj1efb` |
| 31 | Reports: Detailed Call History, columns and examples | `WX/nmug598` |
| 31 | Verify Call Routing | `WX/n0xb944` |
| 31 | Translation patterns, Test Pattern (saved copy) | `WX/nib9o6h` |
| 31 | Report an issue in the Webex App; problem report of a phone | `WX/npxvalo`, `WX/n4hssfr` |

## Doubts

No question may depend on these points.

**21, Directory Connector**
- Interval of incremental runs: 30 minutes or 4 hours, depending on the passage. Not in the chapter.
- Nested group: the page's explanation of the cause contradicts its own solution. Safe: name both groups in the filter.
- Threshold: one passage says "the synchronization fails", another that a warning appears and that Override Threshold starts the run. Safe: the deletions aren't applied until the administrator overrides.
- Three periods exist: 7 days (object deleted by the connector), 30 days (converted user without an account in Active Directory), 30 days (Entra ID recycle bin). The stem names the source; don't ask the number alone.
- The page on proxies lists NTLM for the connector and other passages mention Basic. Don't ask which method the connector supports.

**21, Entra ID**
- Quarantine thresholds (40% from 5,000 failures, 40,000, 60,000): "subject to change" on Microsoft's page. Left out as figures.
- `application-provisioning-quarantine-status` speaks of cycles "gradually reduced to once per day", then gives retry times. No question on the delays.
- An expired token as the cause of a quarantine is a deduction (the token expires; invalid credentials cause quarantine). The stem should show the refused credentials.
- "Skipped" on Cisco's page means "generally because the user already exists" for the on-demand test, and "not in the scope" for the summary of a run. The stem must say where the word appears.
- Clearing an attribute: Cisco says that null values aren't sent, and sends the reader to Microsoft. No workaround is documented.
- Group objects with SCIM 2.0 without the wizard, and the host of the tenant URL: same contradictions as in C-clhct-1.
- Names of user statuses differ between pages (Not Verified, Pending, Inactive).

**22**
- Read-only administrator: the text says "view and monitor all areas", the table gives no audit log. The chapter follows the table. Avoid a question that depends only on this cell.
- User and device administrator: the text lets this role assign the location administrator role, the table leaves "Assign roles" empty. Not in the chapter; avoid.
- Table legend: "Troubleshooting" is described as recent *meetings*, but `WX/frj1efb` gives the Calling view to full, read-only and support administrators. The text also gives the security activity administrator the Calling and meeting logs, but `frj1efb` doesn't name this role. No question on this role and the Calling view.
- Numbers of locations and administrators per location are contradictory. Left out.
- "Remove, leave the group, enter again" is the documented procedure; why it is necessary isn't explained.
- The 24 hours (partner) and 12 hours (Cisco support) of temporary access are documented, but left out as figures.

**23**
- Thresholds: 5% / 400 ms / 150 ms at the endpoint and 2.5% / 200 ms / 75 ms on a hop are those of Control Hub. CLCOR 61 teaches 1% / 30 ms / 150 ms one way as design targets. A stem gives the threshold or its source.
- Exactly 5%: "less than or equal" for meetings, "less than" for Webex Calling. Never use 5% exactly.
- Rate per call: 40 or 80 kbps in the Preferred Architecture (codec rate without IP overhead), 100 kbps per leg in CScan. The stem gives the rate.
- Source ports of the app: 8500–8599 and 8600–8699 (`b2exve`), 8500–8598 and 8600–8698 (`3btu5u`). Meetings use other ranges. The stem gives the range.
- Signaling: CS0 for the app and CS3 for the devices. Always name the client.
- Activation of the separate source ports on Windows: "contact your account team" (`b2exve`), installer option or registry (`3btu5u`), organization option (CLCOR 62). The chapter only says that it must be enabled first.
- Internal DNS and NTP servers: one page says that 53 and 123 needn't be opened, the other that they must. No question.
- Symptoms of a short NAT timeout, of SIP ALG and of the wrong marking point come from general network knowledge and from the documented rule, not from a Cisco symptom table. The stem must give the evidence (log, capture, counters).

**31**
- `UnassignedNumber`: Refusal in the table of reasons, called a failure code in an example of `frj1efb`. Don't ask its class.
- Direction of a call reason to a place to look (second table of "Refusal or failure?"): built from the definitions of the reasons, except `CallRejected`, whose examples are on the page. The stem must give a second piece of evidence.
- History: 21 days in the Troubleshooting view; for the report, 89 days or 400 days with the Pro Pack on one page, 13 or 12 months elsewhere. Only the 21 days appear, with their source, and they must not decide.
- "Webex isn't receiving media from the sender/receiver": the page doesn't say who acts. "You" is the logical reading, because it names Cisco only for the other cases. Safe questions: the Local Gateway case (customer) and the Cloud PSTN case (Cisco).
- Correlation ID: the same through a transfer or a forwarding, different for a parked call that is retrieved. The page also describes Interaction ID, with exceptions: no question.

## Chapter to complete / correct

None found in the chapters of other tasks. To watch:

- `12-directory-synchronization`, "Users of a group nested inside `Webex-Users` aren't synchronized properly with this filter": agrees with chapter 21.
- `61` and `62` (not written when this report was made): the compliance officer role is only named in chapter 22; its functions belong to 62.
- `32` to `35` can refer to chapter 31 for the columns of the Detailed Call History report and to chapter 23 for the thresholds.

## Notes for the question writers

- 21: the evidence names the source first (Event Viewer, dry run, provisioning log). Good pairs: proxy or service account; filter or real departures; Skipped or Failed; UPN or email address.
- 22: ask "which role is missing" or "why is it refused", not a definition: CLCOR 58 already has the list of roles.
- 23: the same blocked UDP gives two symptoms (meeting, Webex Calling call). One-way loss gives the direction.
- 31: don't repeat the one-way audio method of CLCOR 61. Give records or hop figures.

## Access and rules

- No www.cisco.com page was opened by this task. No refusal (401, 403, 429) met. No sub-agent, no git command, no page saved in the repository.
- No instruction addressed to an AI noticed on the pages read.
