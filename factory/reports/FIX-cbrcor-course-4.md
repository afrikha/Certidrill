# FIX-cbrcor-course, part 4: chapters 31, 32, 33, 34 and 35 (2026-12-22)

Five chapters changed. No quiz and no bank question changed, and none found that becomes wrong. Section markers, objectives, front matter and minutes are unchanged.
Real corrections: password spraying (32), YARA rule and process memory (34), missing packets and compressed size (33). The rest is short additions used by a quiz or a bank question.
Checks: `check-cert.ts cbrcor`: 0 course problem. `check-quiz.ts cbrcor` with the five quizzes: 0 problem, 0 warning. `content:validate -- --cert cbrcor`: 0 problem, 0 warning.
Words, code blocks included, table bars not counted: 31 1,884 → 2,033; 32 2,052 → 2,270; 33 2,152 → 2,250; 34 2,071 → 2,249; 35 2,096 → 2,237.

AT = https://attack.mitre.org/techniques, NIST = https://nvlpubs.nist.gov/nistpubs, ML = https://learn.microsoft.com/en-us, RFC = https://www.rfc-editor.org/rfc

## Changes

### 31-threat-models
- SP 800-154: "never finalized" becomes "that NIST plans to finalize" (planning note of 23 January 2025). https://csrc.nist.gov/pubs/sp/800/154/ipd
- Authorized locations of the data, with a printed copy as an output; vulnerability as a violated trust assumption, misuse of a feature included; the processor of one vector as the source of the next; elimination rule before the scores. Same publication (2.1.1, 2.1.3, 4.1, 4.4).
- Attack tree: OR branch and AND steps. https://cheatsheetseries.owasp.org/cheatsheets/Threat_Modeling_Cheat_Sheet.html ("alternative or required paths")
- Eliminate: test that the function no longer answers. Same page for "remove the feature or component"; the test is a deduction.
- A MAC doesn't hide the content, and doesn't show the sender if several parties hold the key. NIST/SpecialPublications/NIST.SP.800-175Br1.pdf (4.2.2)
- Indirect paths in the diagram. Reasoning, no source.

### 32-investigating-common-cases
- "this is password spraying" becomes "consistent with password spraying"; the log doesn't show the passwords; credential stuffing only if the pairs come from another breach. AT/T1110/003/, AT/T1110/004/
- UTC or local time, and the error of each clock. RFC/rfc3227.html
- What makes a good scoping key. Deduction, as in the quiz report.
- `Received` lines: added at the top; name given by the other host, address observed on the connection. RFC/rfc5321.html (4.4)
- Second wave of messages from the account. AT/T1534/. That the internet gateway may not see them is a deduction.
- Actions of the account: shared mailboxes and sites. ML/security/zero-trust/security-operations-playbook-password-spray (says to check the other resources and the compromised data; "at that time" is a deduction)
- Malicious application: a password reset doesn't stop it (ML/defender-office-365/detect-and-remediate-illicit-consent-grants); disable rather than delete (ML/security/zero-trust/security-operations-playbook-app-consent)
- Sign-in protocol without MFA. ML/entra/identity/conditional-access/policy-block-legacy-authentication
- Crash by a few requests: AT/T1499/. No scan of the source addresses: NIST/Legacy/SP/nistspecialpublication800-86.pdf (6.4.4)
- Insider: tasks and tickets of that moment. Judgment, needed by `cbrcor-3a-ic-insider-context`; AT/T1213/ supports only unusual access to repositories.

### 33-malware-samples-dynamic-analysis
- Missing packets: a damaged file, or no object at all. Result of the `tshark` 4.2.2 tests in Q-cbrcor-3b and FIX-cbrcor-bank-processes-1, not repeated here; https://www.wireshark.org/docs/wsug_html_chunked/ChIOExportSection.html only says that reassembled objects are exported.
- `Content-Encoding: gzip` and `Content-Length`; `Content-Range`; no content in a 304. RFC/rfc9110.html (8.4, 8.6, 14.4, 15.4.5)
- New row in the checks: error page under the requested name, email exported whole. Shown by the exhibits of the bank (3b-ext).
- SFTP and encrypted SMB are unreadable. General knowledge. The protocol list of `tshark --export-objects help` was run again (4.2.2) and agrees with the chapter.
- Macros need settings that allow them: AT/T1059/005/. Exported function of a DLL, by name or ordinal: AT/T1218/011/
- Answers of simulated services say nothing about the attacker's server. Logical consequence.
- New rows: system language check (AT/T1614/001/); second server name (AT/T1008/; the choice of a run before the code is a judgment)
- Shortened: introduction, and the sentence on the Secure Malware Analytics appliance.

### 34-malware-static-reverse-engineering
- YARA rule: removed "or on memory". `filesize` never matches a running process; for memory, a version without `filesize` (text and key points). Different strings, `ascii` and `wide`. https://yara.readthedocs.io/en/stable/writingrules.html
- `ldd` can execute an untrusted file, use `objdump -p`. https://man7.org/linux/man-pages/man1/ldd.1.html
- `strings`: one byte per character by default, `-e l` for UTF-16. https://man7.org/linux/man-pages/man1/strings.1.html
- Reproducible build in place of a compile time. ML/windows/win32/debug/pe-format
- Hash mismatch of a signature: AT/T1036/001/. Embedded resource as a new sample: AT/T1027/009/. Static linking and exports of a DLL: shown by the exhibits of the bank (3c-st).
- Other conditions: mutex (AT/T1480/002/), time since the start (ML/windows/win32/api/sysinfoapi/nf-sysinfoapi-gettickcount64)
- Sharing: "currently under investigation", consistent replacement of addresses, tear line. NIST/SpecialPublications/NIST.SP.800-150.pdf (text extracted from the file that WebFetch saved)
- STIX: same `id`, later `modified`, `revoked`, creator only, permanent. https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html (3.6)
- Shortened: introduction; sentence on the worm of SP 800-86 removed.

### 35-attack-sequences-iocs-ioas
- Learning period: no alert doesn't mean no event (deduction). The history sentence is shorter and keeps the figures 1, 7 and 36 days, not checked again.
- New row: internal relay. AT/T1090/001/ (the order of the sessions is a deduction)
- Clock and start time calculations. Arithmetic; importance of synchronized clocks: NIST/Legacy/SP/nistspecialpublication800-86.pdf
- A smaller upload doesn't exclude exfiltration. AT/T1560/
- Cisco also lists "behavioral" IOCs. https://www.cisco.com/site/us/en/learn/topics/security/what-are-indicators-of-compromise-ioc.html
- Match in a quarantine or on an analysis machine; limit of the retention; legitimate tool: rule on the context. Deductions needed by quiz 35 and the 3d-ia questions.
- New row: repeated MFA requests, then an approval. AT/T1621/ (the first action is a judgment, as in `cbrcor-3d-ia-push-fatigue`)
- Backup: check for indicators before use (NIST/SpecialPublications/NIST.SP.800-61r3.pdf, RC.RP-03); older than the earliest evidence (deduction).

## For the bank (not changed)

- `cbrcor-4a-py-purpose-accounts` ("the trace of password spraying") and `cbrcor-4b-py-many-accounts` ("the pattern of a password spray"): explanations slightly firmer than the single line of the pipeline note. Keys not affected. Proposal: "consistent with password spraying".

## Not confirmed / left as is

- Quizzes 31 to 35: their reports list no answer to correct, and their answers agree with the changed chapters. They cite no page of the Windows security events.
- Event 4625 and 4624 in the exhibit of chapter 32: read when the chapter was written; the Microsoft pages answer 404 at the moment. No reference added.
- Chapter 35: "the start can be earlier still when a source has a shorter retention" isn't written as such; "at the latest" and the sentence on the retention cover it.
- Chapter 32, malware: the footnote of SP 800-83 named by the quiz report supports a sentence that is already right. Nothing to change.
- NIST SP 800-154, 800-86 and 800-61 Rev. 3 were read in the text copies made by an earlier task from the NIST files. For most other pages, WebFetch returned extracts, not the full text.
- No site refused access.
- `AGENTS.md`, imported by `CLAUDE.md`, isn't in the repository folder: it could not be read.
