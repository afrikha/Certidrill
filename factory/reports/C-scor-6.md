# C-scor-6 — course report (2026-12-15)

Chapters written (English only): `51-epp-edr-mdm` (5.1.1, 5.2.1), `52-posture-secure-client-malware-analytics` (5.3.1, 5.4.1), `53-secure-endpoint` (5.5.1, 5.6.1), `54-email-threat-defense` (5.7.1). About 2,100 / 1,870 / 2,200 / 2,180 prose words. One code block (53: Cisco's own IP list example, layout as in the Secure Endpoint user guide); no command-output exhibit, no inline links.

Checks: `npx tsx factory/check-cert.ts scor 51-epp-edr-mdm 52-posture-secure-client-malware-analytics 53-secure-endpoint 54-email-threat-defense` → 0 problems for these chapters; `npm run content:validate -- --cert scor --course --chapters ...` → 0 problem(s).

## Sources (fetched 2026-12-15)

- Cisco Secure Endpoint User Guide (PDF, docs.amp.cisco.com, © 2026, Windows connector 8.6.0 listed): policies, groups, conviction modes, engines, cache TTLs, Outbreak Control, exclusions, isolation, events, IOCs, trajectories, prevalence, File Analysis.
- Cisco Secure Email Threat Defense User Guide (docs.cmd.cisco.com, all 128 pages of the user guide TOC, build 2026-12-01; the PDF link answers 403).
- Cisco ISE 3.3 admin guide: Compliance chapter (posture types, conditions, timers, grace period, PRA) and Secure Wired Access chapter (MDM integration); tech notes 220394 (redirectionless posture) and 222837 (posture on Catalyst 9800).
- Cisco Secure Client 5.1 admin guide (deployment chapter: module names, deployment methods); Threat Defense DAP use cases guide; NAM tech note 222236.
- Cisco pages "What is endpoint detection and response (EDR)?" and "What is endpoint security?"; Secure Malware Analytics product page, integrations page and Threat Grid Cloud data sheet.
- Meraki: Best Practice Design - Endpoint Management; Security Policies in Systems Manager. CIS Controls list (v8.1).

## Doubts and choices

- **ETD Read mode and EML downloads**: the Mail Flow Configuration page says Read allows "visibility only, no remediation or EML downloads", while the Graph permissions table maps `Mail.Read` to "EML download, Reclassification feedback". The chapter says only "visibility only, no remediation (messages can still be reclassified)"; questions should not test EML download in Read mode.
- **ETD message rules**: the guide still says they "will be removed on May 18, 2026" (date passed); the chapter says "deprecated, scheduled for removal on May 18, 2026" and teaches policy exceptions.
- **ISE posture attribute name**: `Session:PostureStatus` not found in fetched text (tech note 220394 shows "Session PostureStatus NOT_EQUALS Compliant"); the chapter names the statuses (Unknown, NonCompliant, Compliant) without the dictionary attribute. The Default Posture Status default value is not stated on the page: chapter gives none.
- **ISE MDM attributes**: the 3.3 guide's table uses DeviceCompliantStatus, DeviceRegisterStatus, DiskEncryptionStatus, PinLockStatus, JailBrokenStatus, MDMServerReachable (not the MDMCompliantStatus-style names often seen); the chapter describes them in prose only.
- **Secure Endpoint device flow correlation names**: the PDF text shows "Infected.Bothost.Low Risk", "CnC.Host.Medium Risk" with spaces that may be extraction artifacts; only `DFC.CustomIPList` is quoted, others in prose.
- **Secure Endpoint file conviction mode**: the guide names Audit only; the other value is not named, so the chapter says "Audit, or a protecting mode".
- **Cisco's IP list example** uses `192.168.1.0/23` (not on a /23 boundary); reproduced as Cisco shows it, but question writers should not reuse it for subnet arithmetic.
- **Secure Malware Analytics**: threat score scale (for example 0–100) and current behavioral indicator count not found on current pages; neither is given. Feed formats (JSON, STIX, CSV, Snort) come from the older Threat Grid Cloud data sheet.
- **Secure Client modules**: names from the 5.1 admin guide. The Network Access Manager is described from the NAM tech note (user and machine EAP authentication) because "802.1X supplicant" was not on a fetched page; Network Visibility Module and ThousandEyes descriptions kept to the guide's wording.
- **Name**: topic 5.7 wording "Cisco Security Email Threat Defense" quoted once; the product name Cisco Secure Email Threat Defense is used elsewhere. AMP for Endpoints, Threat Grid, HostScan and AnyConnect appear only as "formerly".
