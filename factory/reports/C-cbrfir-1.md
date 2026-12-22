# C-cbrfir-1 — course chapters 00, 11, 12, 13 (2026-12-22)

Files: `content/cbrfir/course/chapters/{00-getting-started,11-root-cause-evidence,12-network-device-forensics,13-antiforensic-ttps}.en.md`.
Length: each chapter at or under about 2,200 words, not counting table pipes and fences (plain `wc -w` counts the pipes and gives more).

## Sources read
- RFC 3227; NIST SP 800-61 Rev. 3 (RS.AN-03, -06, -07, RC.RP-05, -06) and Rev. 2 §3.4; SP 800-86 (§3.4, §4.2).
- Cisco (sec.cloudapps.cisco.com): forensic guides for IOS XE, ASA, FTD (1000/2100/3100 and 5500-X), NX-OS; IOS XE integrity assurance; network integrity monitoring; IOS XE hardening; escalation guidance.
- Cisco (www.cisco.com): IOS XE 17.x Configuration Change Notification and Logging; Catalyst 9300 17.12 system message logs.
- MITRE ATT&CK: TA0005, TA0112, T1027, T1036, T1070 (.003, .004, .006), T1485, T1561, T1564 (.004), T1601, T1685 (.005), T1690, April 2026 updates.
- Microsoft Learn: events 1102 and 4719, Sysmon, fsutil usn.

## Not verified on a page, or inference
- **No standard gives a template for an RCA report** (1.1). The table of components combines SP 800-61 Rev. 3, Rev. 2 and SP 800-86 with usual practice; the "symptom / immediate cause / vector / contributing factor / root cause" layers are usual vocabulary, not a NIST definition. Questions should not depend on an official list of components.
- Chapter 11, decisions for "encryption in progress" and "logs that expire": judgement, consistent with RFC 3227 but not written there.
- Chapter 12: the `*` before a time stamp (clock not authoritative) and the value `0x2142` come from known IOS behavior and a search extract of the Cisco register page, not from a page read in full.
- Chapter 13: "time stamps restored by installers and archive tools" as the innocent explanation of a mismatch is known practice; Microsoft only says that many processes legitimately change creation times. "Isolation may trigger a deadman switch" (RFC 3227) and "isolate the device before examination" (Cisco) are both quoted: a question must give the detail that decides.
- The NetFlow line of chapter 12 uses the classic `show ip cache flow` columns shown in the IOS XE hardening guide; Flexible NetFlow output differs.
- `%SEC_LOGIN-5-LOGIN_SUCCESS` and `%PARSER-5-CFGLOG_LOGGEDCMD` were seen only in search extracts and community posts: not used.
- The exhibits of chapter 11 (case notes, hash record) and the time stamp worksheet of chapter 13 are the analyst's own notes, not tool output.

## For the question writers
- ATT&CK: T1070.003, .004 and .006 stay under Stealth; clearing Windows logs is T1685.005 under Defense Impairment.
- The Cisco page of the FTD guide for ASA 5500-X says that it is no longer updated: cite the 1000/2100/3100 guide.
