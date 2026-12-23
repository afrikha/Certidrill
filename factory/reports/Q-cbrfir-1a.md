# Q-cbrfir-1a — questions, CBRFIR domain `fundamentals` (2026-12-22)

49 questions, prefix `cbrfir-1a-`: 1.1.1 = 17 (`rca-`), 1.2.1 = 17 (`net-`), 1.3.1 = 15 (`anti-`). Types: single 36, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 25 medium, 12 hard. Exhibits in 20. Correct letters of the single questions: 9 of each.

## Sources read

- RFC 3227; NIST SP 800-86; SP 800-61 Rev. 2 (always named with its revision) and Rev. 3.
- `sec.cloudapps.cisco.com`: forensic data collection procedures for IOS XE (v1.7, 2026-04-14), ASA (v1.6), FTD (v1.4, marked retired, not cited) and NX-OS (v1.5, not cited); IOS XE Software Integrity Assurance; Telemetry-Based Infrastructure Device Integrity Monitoring; IOS XE Software Hardening Guide.
- `www.cisco.com`: Configuration Change Notification and Logging, IOS XE 17.x.
- ATT&CK technique pages (v20.1 names, no "Defense Evasion", no technique ID in the stems); Microsoft Learn: Sysmon, SDelete, event 4719.
- The Cisco pages were read through WebFetch, which summarizes: labels of the exhibits come from its short quotations of the pages.

## Choices and doubts

- No question depends on short-term vs long-term containment.
- Two Cisco pages disagree on core files: the IOS XE Integrity Assurance paper says that IOS XE has no recommended core dump method, the more recent forensic procedure has one (step six). The ordering question follows the forensic procedure.
- `net-shell-history`: `service internal` and the line format come from the sample on the integrity page; the lines `platform shell` and `request platform software system shell` are composed in the same format from commands that the page names.
- `net-config-log-scope`: the 17.x guide shows the columns for `show archive log config 1 2`; the form `all` is in the IOS XE hardening guide.
- `net-flow-self-tamper`: whether a router exports flows for its own traffic depends on its configuration, so the stem states that R3 normally does.
- `anti-sysmon-filetime` and `anti-audit-policy-gap` show summaries or fields named on the documentation pages, not raw events.
- `rca-hash-source-changed`, `rca-imaging-sequence`: SP 800-86 speaks of MD5 and SHA-1; the exhibits use SHA-256, the sequence of checks is unchanged.

## Chapter to complete / correct

The questions were compared with chapters 11, 12 and 13 as they stood on 2026-12-22: no contradiction found. These points are tested and missing or incomplete in the chapters (proposed sentences):

- `11-root-cause-evidence`, section `integrity-custody`: "Hash the source before imaging, the image after, and the working copy before each analysis." should add "Then hash the source again, to prove that imaging did not alter it." (https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf, section 4.2.2; `rca-hash-source-changed`, `rca-imaging-sequence`)
- `11-root-cause-evidence`, section `collection-order`: add "An orderly shutdown may delete temporary files or trigger a cleanup by malware. Removing the power preserves them, but may corrupt open files; disconnect the cord at the back of the computer, not at the wall outlet, because of a possible UPS." (same document, section 5.2.2; `anti-shutdown-method`)
- `11-root-cause-evidence`, section `evaluating-report`: add "Look for the same indicators and for persistence on the other potential targets before you state the scope." (https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf, RS.AN-08; `rca-magnitude-check`)
- `12-network-device-forensics`, section `other-platforms`: add "On an ASA, the ROMMON variables ADDRESS, SERVER and IMAGE are empty by default; values there may point to an image loaded from the network." (https://sec.cloudapps.cisco.com/security/center/resources/forensic_guides/asa_forensic_investigation.html; `net-asa-rommon-set`)
- `12-network-device-forensics`, section `off-device`: add "Command accounting needs TACACS+; it is not supported with RADIUS." (https://sec.cloudapps.cisco.com/security/center/resources/IOS_XE_hardening; `net-tacacs-accounting`)
- `13-antiforensic-ttps`: sandbox evasion and environmental keying are absent. Add "Environmental keying derives the decryption key from values of the target, so the payload stays encrypted elsewhere." (https://attack.mitre.org/techniques/T1480/001/) and "Waiting times and checks for a virtual machine or a user can make a sandbox run inconclusive." (https://attack.mitre.org/techniques/T1497/; `anti-environmental-keying`, `anti-sandbox-inconclusive`)
- `13-antiforensic-ttps`: email hiding rules, binary padding and encrypted channels are absent. (https://attack.mitre.org/techniques/T1564/008/, https://attack.mitre.org/techniques/T1027/001/, and SP 800-86 section 6.3.2 for what stays visible in encrypted traffic; `anti-mailbox-rule`, `anti-match-hiding`, `anti-encrypted-channel`)
