# FIX-cbrcor-course, part 6: chapters 36, 37, 38 and 39 (2026-12-22)

Four chapters changed. No quiz and no bank question changed. Section markers, objectives, front matter and minutes are unchanged.
Real correction: the camera flow in chapter 36. The rest is short additions used by a quiz or a bank question, balanced by cuts.
Checks: `check-cert.ts cbrcor`: 0 problem. `check-quiz.ts cbrcor` with the four quizzes: 0 problem, 0 warning. `content:validate -- --cert cbrcor`: 0 problem, 0 warning.
Words, code blocks included, table bars not counted: 36 2,277 → 2,379; 37 2,117 → 2,155; 38 2,325 → 2,355; 39 2,137 → 2,292.

AT = https://attack.mitre.org/techniques, ML = https://learn.microsoft.com/en-us, S3 = https://docs.aws.amazon.com/AmazonS3/latest, CS = https://cheatsheetseries.owasp.org/cheatsheets

"PDF text" or "saved" = text of the official NIST or OASIS file extracted by an earlier task and read again here, not downloaded again.

## Changes

### 36-endpoint-investigations
- **Corrected**, `iot`: the flow sent by the camera to the recorder had destination port 554. The recorder opens the connection, so 554 is the **source** port of the camera's packets, as in `cbrcor-3d-ep-camera-filter` and quiz question 9. Column "Src Port" added (invented values). No source page: consistency with the question and quiz.
- `desktop`: a process ID is unique only while the process runs. ML/windows/win32/api/processthreadsapi/nf-processthreadsapi-getprocessid
- `desktop`: Logon ID, and logon types 2, 3, 7 and 10. ML/windows/win32/api/ntsecapi/ne-ntsecapi-security_logon_type and ML/windows-server/identity/securing-privileged-access/reference-tools-logon-types (types only; the link through the Logon ID comes from the event page, which answers 404)
- `desktop`: `/proc/PID/exe` of a deleted program. https://man7.org/linux/man-pages/man5/proc_pid_exe.5.html
- `desktop`: `KeepAlive` and `RunAtLoad`. AT/T1543/001/ (the two keys) and https://developer.apple.com/library/archive/documentation/MacOSX/Conceptual/BPSystemStartup/Chapters/CreatingLaunchdJobs.html (`KeepAlive`: launchd tries to keep the job running)
- `desktop`: when to choose a graceful shutdown or a power cut. SP 800-86, 5.2.2 (PDF text), https://csrc.nist.gov/pubs/sp/800/86/final
- `laptop`: logon type 11, no trace in the central logs. ML/windows/win32/api/ntsecapi/ne-ntsecapi-security_logon_type (cached credentials, no use of the network; the absence in the central logs is a deduction)
- `laptop`: isolation behind a full VPN tunnel, written "with some products". ML/defender-endpoint/respond-machine-alerts
- `laptop`: local administrator credentials. ML/intune/device-management/actions/retire
- `scope-close`: remove every persistence entry. SP 800-61 Rev. 3, RS.MI-02 (PDF text); the script that creates the file again is an example.
- `scope-close`: path to a device missing from the inventory. https://www.cisco.com/c/en/us/support/docs/ip/syslog/221140-troubleshoot-mac-address-flap-notificati.html (MAC address table, CDP or LLDP, next switch; the page doesn't mention the ARP table, which is general practice)
- Cut: two rows of the situation table and some repeated sentences.

### 37-sandbox-iocs
- `REPEATS` follows the same rule as `WITHIN`. STIX 2.1, 9.5.1 (text of the page saved by an earlier task), https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html
- List = OR, modifier `all` = AND. https://sigmahq.io/docs/basics/modifiers.html
- Window and threshold from two measurements. https://sigmahq.io/docs/meta/correlations.html for the fields; the method is a deduction.
- One time zone, then the error of each clock. SP 800-92 (PDF text, note on normalizing times), https://csrc.nist.gov/pubs/sp/800/92/final
- Hosts that didn't answer are "not checked". SP 800-83 Rev. 1, 4.2.2.4 (PDF text): the scan must be repeated; the wording is a deduction.

### 38-data-loss-investigations
- "At least" once in the S3 log. S3/userguide/ServerLogs.html
- `HeadObject` = metadata only; copy to another account = loss without a download. S3/API/API_HeadObject.html, AT/T1537/
- Presigned URL: the signer, not the user. S3/userguide/using-presigned-url.html
- `SharedSnapshotCopyInitiated`, `SharedSnapshotVolumeCreated`. https://docs.aws.amazon.com/ebs/latest/userguide/ebs-modifying-snapshot-permissions.html
- "The evidence is only in the control plane log" became "in the provider's logs": `CopyObject` is a data event.
- Forwarding rule active after a password reset. AT/T1114/003/
- Data inside DNS names. AT/T1048/003/
- Open session on a lost laptop. SP 800-111, full disk encryption (PDF text), https://csrc.nist.gov/pubs/sp/800/111/final ; the reach to the cloud files is a deduction.
- Hash searched among all the files written; search in all the accounts since the flaw appeared; logons of the workstation behind a service account. Deductions used by quiz questions 6, 5 and 1.
- "The exact list of the records lost" was the list of all status 200 answers. It is now limited to the invoices of other customers, as in `cbrcor-3e-dl-api-scope`.
- Cut: the SP 1800-29 sentence on liability and some repeated sentences.

### 39-vulnerability-mitigation-triage
- Attacked: attempted or successful attacks, or a tool. https://www.first.org/cvss/v4.0/specification-document
- `MPR:N` and `MAV:N` as examples that raise a score. Same page for the replacement of the base value; score recalculated, see below.
- Library: evaluate it again for each application. https://www.first.org/cvss/v4.0/user-guide
- Percentile. https://www.first.org/epss/faq
- Sum of EPSS scores. https://www.first.org/epss/using-epss
- EPSS and KEV need a CVE identifier. https://www.first.org/epss/faq and https://www.cisa.gov/known-exploited-vulnerabilities
- SSVC timelines. https://www.cisa.gov/stakeholder-specific-vulnerability-categorization-ssvc
- Virtual patch: log-only mode first, describe valid input. CS/Virtual_Patching_Cheat_Sheet.html ; traffic that avoids the filter is a deduction.
- Old clients on a separate endpoint without sensitive data. CS/Transport_Layer_Security_Cheat_Sheet.html
- A patch can need a configuration change. SP 800-40 Rev. 4, 2.3.2 (PDF text), https://csrc.nist.gov/pubs/sp/800/40/r4/final
- Sessions and secrets after a patch. CS/Session_Management_Cheat_Sheet.html (a session ID is equivalent to the authentication); the rest is a deduction.
- Test over IPv4 and IPv6, exception past its end date, vulnerable component removed: deductions used by the bank and by quiz question 8.
- "The finding stays open for the patch" became "the patch is still due", because the quiz uses "open" as another status.

## CVSS scores

The scores of chapter 39 (five vectors), of quiz 39 and of every full vector in the exhibits of `cbrcor-3f-*` were recalculated with the Python package `cvss` 3.6: all agree with the printed values. The official FIRST calculator was not run, so the check asked for in the pipeline notes is done with this package only.

## Bank questions 3d, 3e, 3f

Read for the four chapters (`3d-ep-*`, `3e-*`, `3f-*`), mostly without the explanations of the wrong options. No wrong answer found, none contradicted by the chapters, none edited. `3d-ia-*` belongs to chapter 35 and was not read.

## Not confirmed / left as is

- Microsoft event pages (404): no new reference. Quiz 36, question 10, still cites the page of event 4688, like the bank. The two Win32 pages above work and could replace it for the process ID and the logon types.
- Chapter 38 keeps its text on events 4663 and 6416, whose pages could not be opened again.
- The order of the triage steps and the tie-break order are not standards (C-cbrcor-7); the chapter still says so for the tie-break.
