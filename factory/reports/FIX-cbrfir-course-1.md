# FIX-cbrfir-course, part 1 — chapters 00, 11 to 17 (2026-12-22)

Seven chapters changed (11 to 17). Section markers, objectives and code blocks are unchanged. No quiz, profile or bank file changed.
Checks: `npx tsx factory/check-cert.ts cbrfir`: 0 problem. `npx tsx factory/check-quiz.ts cbrfir <chapter>`: 0 problem, 0 warning for the quizzes 11 to 17. `content:validate -- --cert cbrfir` reports 7 problems, all of them quizzes of other chapters that do not exist yet (37, 41, 43, 44, 51, 52, 53).

## Changes

### 11-root-cause-evidence
- Hashes: source before imaging, image, then source again (body and key point). SP 800-86, 4.2.2: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- New table row on how to power off a host once the volatile data is saved (orderly shutdown or power cord, UPS). Same document, 5.2.2. Used by `cbrfir-1a-anti-shutdown-method`.
- Logs that expire: overwritten log files are non-volatile but dynamic. Same document, 3.1.2. Used by quiz question 05.
- Log without a time zone: derive the offset from a common event. Deduction from https://www.rfc-editor.org/rfc/rfc3227.html (difference with UTC, clock drift). Used by `cbrfir-1a-rca-normalize-timezones`.
- "Tools from protected media" is now "statically linked tools from read-only media", with the limit of a kernel rootkit. Used by `cbrfir-1a-anti-rootkit-collection`. RFC 3227, section 5: https://www.rfc-editor.org/rfc/rfc3227.html
- "No other host was affected": search the other potential targets for indicators and persistence. RS.AN-08: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf

### 12-network-device-forensics
- `packages.conf`: verify the file itself and each unique package (body and key point). https://sec.cloudapps.cisco.com/security/center/resources/forensic_guides/iosxe_forensic_guide.html
- Configuration logger: disabling it purges its entries (the "deserves a question" part is a deduction). https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/syst-mgmt/b-system-management/m_cm-config-logger-0.html
- Command accounting is not supported with RADIUS. https://sec.cloudapps.cisco.com/security/center/resources/IOS_XE_hardening
- ASA: ROMMON variables ADDRESS, SERVER and IMAGE are empty by default. https://sec.cloudapps.cisco.com/security/center/resources/forensic_guides/asa_forensic_investigation.html
- NX-OS: guest shell packages and history, Docker images, containers and networks; no start of Docker without `dockerpart`. https://sec.cloudapps.cisco.com/security/center/resources/forensic_guides/nx-os_forensic_investigation.html
- Device clock: how to use the time stamps (offset, time zone, UTC). https://www.rfc-editor.org/rfc/rfc3227.html
- Two doubts of C-cbrfir-1 confirmed, text kept. Asterisk before a time stamp = clock not authoritative, also in syslog: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/bsm/command/bsm-cr-book/bsm-cr-n1.html. `0x2102` default, `0x2142` ignores the startup configuration: https://www.cisco.com/c/en/us/support/docs/routers/10000-series-routers/50421-config-register-use.html

### 13-antiforensic-ttps
- Corrected (table and key point): SDelete also overwrites the name, by 26 renames; the original name comes from another record. https://learn.microsoft.com/en-us/sysinternals/downloads/sdelete
- Sysmon event 28 (file shredding blocked). https://learn.microsoft.com/en-us/sysinternals/downloads/sysmon
- USN journal: meaning of the reasons used in quiz question 08; the record names no process. https://learn.microsoft.com/en-us/windows/win32/api/winioctl/ns-winioctl-usn_record_v2
- Four table rows for techniques tested in the bank: Email Hiding Rules (https://attack.mitre.org/techniques/T1564/008/), Binary Padding (https://attack.mitre.org/techniques/T1027/001/), Environmental Keying (https://attack.mitre.org/techniques/T1480/001/), Virtualization/Sandbox Evasion (https://attack.mitre.org/techniques/T1497/).
- Encrypted channel: look for the content on the host. SP 800-86, "Encrypted Traffic" (chapter 6): devices on the path see only basic characteristics.

### 14-encoding-obfuscation
- PNG prefix `iVBORw0KGgo` (computed; signature: https://www.w3.org/TR/png-3/).
- Base64 with its own alphabet: https://attack.mitre.org/techniques/T1132/002/
- Double percent-encoding: https://community.owasp.org/Double_Encoding
- XOR: one-byte key visible in every second byte of UTF-16LE text; start of the key at an offset that is a multiple of its length (calculations, quiz questions 08 and 09).

### 15-yara-rules
- `xor` applied after the other modifiers; `@a[1]` and `!a[1]`; undefined module values. https://yara.readthedocs.io/en/stable/writingrules.html
- YARA-X: a literal `{` must be escaped in regular expressions. https://virustotal.github.io/yara-x/docs/writing_rules/differences-with-yara/ ("Process scanning is not implemented" confirmed: https://virustotal.github.io/yara-x/docs/intro/yara-x-vs-yara/)

### 16-analysis-tools
- End of the sections of an unsigned executable (PointerToRawData + SizeOfRawData). https://learn.microsoft.com/en-us/windows/win32/debug/pe-format
- Very short search word: matches by chance, check offset 0 (reasoning, quiz question 04).
- Rolling key: read the decoding function. https://attack.mitre.org/techniques/T1027/013/ (procedure examples)
- UPX fails on altered packing data although the sample may still run (observed by Q-cbrfir-1c with UPX 4.2.2, not run again here; used by `cbrfir-1c-upx-modified-data`).
- A matching hash does not prove that a memory image shows one instant. SP 800-86, 4.2.2 for the role of the hash; the second half is reasoning.

### 17-virtual-cloud-evidence
- Associated customer managed key for a snapshot under the AWS managed key; CloudTrail events of snapshot sharing. https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modifying-snapshot-permissions.html
- The lock does not protect the KMS key. https://docs.aws.amazon.com/ebs/latest/userguide/snapshot-lock-considerations.html
- Copy with the forensic account's own key. https://docs.aws.amazon.com/ebs/latest/userguide/ebs-copy-snapshot.html
- Snapshot sharing not visible in flow logs: deduction from https://attack.mitre.org/techniques/T1537/
- Reading of the log file validation results. https://docs.aws.amazon.com/awscloudtrail/latest/userguide/cloudtrail-log-file-validation-cli.html
- Corrected: termination protection alone does not stop Auto Scaling; suspend `ReplaceUnhealthy`. https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/Using_ChangingDisableAPITermination.html
- Tracked connections: a network ACL cuts them, for the whole subnet. https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/security-group-connection-tracking.html
- `.vmem`: needs the `.vmsn` or `.vmss` file. The page https://volatility3.readthedocs.io/en/latest/volatility3.framework.layers.vmware.html only says that a separate metadata layer is required; the file names come from the tool's message quoted in `cbrfir-1c-vm-memory-file-metadata`.

## Not confirmed / left as is

- `00-getting-started`: no point reported, not changed; its facts were not checked again.
- Quizzes 11 to 17: read against the corrected chapters, no contradiction, no change. No bank question becomes wrong.
- HxD, Ghidra, edb-debugger, xortool, XORBruteForcer: general role only, as before (no accepted page).
- Polymorphic / metamorphic: the chapter already says that the definitions come from the withdrawn 2005 edition of SP 800-83.
- Chapter 11, "encryption still in progress": judgement, already worded with "may"; no question depends on it.
- Length: the additions bring chapters 11 to 14 slightly over the 2,200 words of the brief (about 2,330, 2,340, 2,230 and 2,230 without table marks and code fences). Nothing was cut, as the existing text is right.
