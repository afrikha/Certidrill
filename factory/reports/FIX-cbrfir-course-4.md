# FIX-cbrfir-course, part 4 — chapters 41 to 44 and 51 to 53 (2026-12-22)

Seven chapters changed. Section markers, objectives, front matter and code blocks are unchanged. No quiz, profile or bank file changed, and no bank question becomes wrong.
One real correction (STIX `[A] AND [B]`, chapter 53), one sentence made exact (WITHIN, chapter 53), one unsupported wording removed (isolation "you can still query the host", chapter 52). The doubt on uppercase and lowercase NetFlow fields is settled: confirmed. The rest is short additions used by a quiz or a bank question.
Checks: `npx tsx factory/check-cert.ts cbrfir <chapter>`: 0 problem for the seven chapters. `npx tsx factory/check-quiz.ts cbrfir <chapter>`: 0 problem, 0 warning for the seven quizzes. `content:validate -- --cert cbrfir`: 0 problem, 0 warning.
Length by `wc -w` (tables and code included), before → after: 41 2,114 → 2,297; 42 2,014 → 2,210; 43 2,106 → 2,246; 44 2,678 → 2,983; 51 2,344 → 2,557; 52 2,570 → 2,794; 53 2,062 → 2,111. All but 53 are above the 2,200 of the brief (44, 51 and 52 already were).

Below, LM = https://learn.microsoft.com/en-us, EV = LM/previous-versions/windows/it-pro/windows-10/security/threat-protection/auditing, AT = https://attack.mitre.org/techniques, MAN = https://man7.org/linux/man-pages, SEG = https://docs.amp.cisco.com/en/SecureEndpoint/Secure%20Endpoint%20User%20Guide.pdf, STIX = https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html, TAXII = https://docs.oasis-open.org/cti/taxii/v2.1/os/taxii-v2.1-os.html, R2 / R3 = NIST SP 800-61 Rev. 2 / Rev. 3 (https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf and NIST.SP.800-61r3.pdf).
The NIST, STIX, TAXII, CACAO and SEG documents were read in the text copies downloaded the same day by the writers of these chapters, not downloaded again. The other pages were opened with WebFetch.

## Changes

### 41-antiforensic-techniques
- Forged source address unlikely with an established connection. SP 800-86, 6.4.4: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf
- Password-protected archive: command line in event 4688, if recorded. EV/event-4688
- Sandbox that shortens pauses. AT/T1497/003/
- Guardrail: supply the missing value. AT/T1480/ (that it reveals the behavior is a deduction)
- S3 delete marker and deletion with a version ID. https://docs.aws.amazon.com/AmazonS3/latest/userguide/DeletingObjectVersions.html
- Linux mtime and ctime. MAN/man7/inode.7.html
- Events overwritten without event 1102. LM/windows-server/administration/windows-commands/wevtutil (`/rt`)
- Event 4616. EV/event-4616
- First backup = latest possible arrival date; collector with administrators of its own: deductions, consistent with SP 800-86, 3.1.1.

### 42-web-server-logs
- `$msec` minus `$request_time`; conditional logging with `if=`. https://nginx.org/en/docs/http/ngx_http_log_module.html
- Conditional logging with `env=`; `-` written by `%L`. https://httpd.apache.org/docs/2.4/mod/mod_log_config.html
- One 401, then a 200 with a user name. https://www.rfc-editor.org/rfc/rfc9110.html (11.3 and 15.5.2)
- New table rows: broken link (deduction), insecure direct object reference (https://top10.owasp.org/2025/A01_2025-Broken_Access_Control)
- `mod_remoteip` trusts every host by default, right-to-left order. https://httpd.apache.org/docs/2.4/mod/mod_remoteip.html
- `set_real_ip_from 0.0.0.0/0`, `$realip_remote_addr`. https://nginx.org/en/docs/http/ngx_http_realip_module.html ; address added at the end: https://nginx.org/en/docs/http/ngx_http_proxy_module.html
- Forged log lines. https://community.owasp.org/attacks/Log_Injection

### 43-netflow-wireshark
- Uppercase = key fields, lowercase = nonkey fields: **confirmed**, sentence kept, link added. `show flow monitor`, usage guidelines: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9400/software/release/16-12/command_reference/b_1612_9400_cr/flexible_netflow_commands.html
- Timeouts 1,800 s and 15 s: confirmed as defaults, link added. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/fnetflow/command/fnf-cr-book/fnf-c1.html
- Missing return path, two exporters on the path: deductions from the definition of an observation point. https://www.rfc-editor.org/rfc/rfc3954.html
- New table row: ICMP channel. https://www.rfc-editor.org/rfc/rfc792.html and AT/T1095/
- New table row: open ports found by the scan (SYN and ACK), filter already run by QZ-cbrfir-43. https://www.wireshark.org/docs/dfref/t/tcp.html (not opened again)
- Size condition that hides the smaller requests. https://www.wireshark.org/docs/dfref/h/http.html
- One destination in the filter for `frame.time_delta_displayed`. https://www.wireshark.org/docs/dfref/f/frame.html
- "The capture shows nothing": capture filter and address translation. https://www.rfc-editor.org/rfc/rfc3022.html

### 44-file-triage-binaries
- `od -x` and byte order. MAN/man1/od.1.html for the unit; the order was checked by running the command.
- Compressed members of an Office document. https://docs.python.org/3/library/zipfile.html ("the usual ZIP compression method")
- Entropy of a whole file. AT/T1027/001/ and LM/windows/win32/debug/pe-format (section flags); the effect on the value is arithmetic.
- `strings -n 3`. MAN/man1/strings.1.html, and run.
- `ldd` on an untrusted file. MAN/man1/ldd.1.html
- `objdump -D` shows nothing either on an ELF packed with UPX: run on a harmless program.
- Constants with the lowest byte first (calculated example), file offset to address: used by `cbrfir-4b-bin-connect-target`, `-stack-string` and `-string-to-address`.
- Section `next-step`: member names of an encrypted ZIP; new rows for a DLL (LM/windows/win32/debug/pe-format), padding (AT/T1027/001/), external template (AT/T1221/), disk image and shortcut (AT/T1553/005/, LM/windows/win32/shell/links), right-to-left override (AT/T1036/002/).

### 51-incident-response-playbooks
- Containment of hosts, accounts and sessions; a host is not cleared by an earlier search. R3, RS.MI-01, RS.MI-02 and RS.AN-08 (sessions: deduction)
- Limited analysis of small incidents. R2, 3.4.1
- End of a temporary measure. R2, 3.3.1 names the duration; the rest is a deduction.
- Functional impact, information impact, recoverability and priority. R2, 3.2.6, tables 3-2 to 3-4
- List of elements published by AWS. https://docs.aws.amazon.com/wellarchitected/latest/framework/sec10-bp03.html
- Permissions of a step. https://docs.aws.amazon.com/wellarchitected/latest/framework/ops05-bp02.html (the page asks to record them; "granted and tested in advance" is a deduction)
- Escalation without an answer. R2, 3.2.6
- Search by hash alone. R3, RS.AN-08, R1 (variant: deduction)
- CACAO `severity`, `priority`, `parallel`. https://docs.oasis-open.org/cacao/security-playbooks/v2.0/security-playbooks-v2.0.html
- Tabletop and functional exercises. https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-84.pdf

### 52-malware-report-endpoint-scans
- File without a threat score in the Management Center. https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/admin/100/management-center-admin-10-0/events-file-malware.html
- SEG: exception for the fetch of clean files; empty network profile; cache before a second event; Analyze button; allow list without port numbers; Orbital not enabled during isolation; files refused by a Simple Custom Detection; cache counted per connector, Blocked Applications and On Execute Mode; content of the Endpoint IOC flash scan.
- "so you can still query the host" replaced by "so the console still manages the connector": no page says that Orbital queries work during isolation.
- Immediate and scheduled queries for offline devices. https://orbital.amp.cisco.com/help/Content/Topics/Queries.htm and https://orbital.amp.cisco.com/help/Content/Topics/Scheduled-Queries.htm
- Computers without a connector are outside the target count: deduction.
- Confirmed, unchanged: 10-minute limit and test on random devices (https://orbital.amp.cisco.com/help/Content/Topics/Orbital-Builder.htm), results kept 90 days (https://orbital.amp.cisco.com/help/Content/Topics/Orbital-Results.htm).

### 53-stix-taxii
- Corrected: `[A] AND [B]` **needs** two different observations (was "can be satisfied by"). STIX, 9.5.2
- Corrected: `WITHIN` is strict, and `FOLLOWEDBY` accepts equal times. STIX, 9.5.1 and 9.5.2
- `granular_markings`. STIX, 7.2.3
- `count` and `number_observed`. STIX, Sighting
- 404 after a failed authentication on a collection. TAXII, 5.1 to 5.8
- Usual cause of a 406. TAXII, 3.1

## Not confirmed / left as is
- Chapter 41, isolate or power off during an active wipe: no source settles it; the chapter already says to weigh and record.
- Chapter 41, position of SystemTime (old or new clock) in event 4616: not on the page, not written in the chapter.
- Chapter 42: Apache writing a space in a user name without escaping comes from the chapter and was not tested on a server; quiz question 8 gives the line.
- Chapter 43: exact columns of `show flow monitor ... cache format table` depend on the record; the exhibit is unchanged.
- Chapter 44: AT&T operand order is not described on the objdump page; checked on compiled programs by QZ-cbrfir-44.
- Chapter 52: no band or threshold for the Secure Malware Analytics score, as already written in the chapter.
- Quizzes 41 to 44 and 51 to 53: read again against the corrected chapters (stems and main explanations), no contradiction found, no change.
