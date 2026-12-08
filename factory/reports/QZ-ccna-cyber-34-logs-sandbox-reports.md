# QZ-ccna-cyber-34-logs-sandbox-reports: report

File written: `content/ccna-cyber/quizzes/34-logs-sandbox-reports.yaml` (10 questions, `ccnacyber-qz-34-01` to `-10`, English only).
Check: `npx tsx factory/check-quiz.ts ccna-cyber 34-logs-sandbox-reports` gives 0 problems and 0 warnings. I ran it after writing the file and again after the candidate reread (which added the DNS-layer service and the proxy/port detail to Q10's stem).

## Coverage and formats

| Pos. | Objective | Diff. | Type | Decision tested |
| --- | --- | --- | --- | --- |
| 1 | 3.5.1 | 1 | single | Recognize a SIEM correlation alert (rule, severity, contributing events) versus SOAR, sandbox or Sysmon records |
| 2 | 3.6.3 | 1 | single | Static versus dynamic analysis: only a run shows a Run value written during execution |
| 3 | 3.6.1 | 2 | single | The same SHA-256 value in lowercase (report) and uppercase (Sysmon): hex is case-insensitive, so it matches |
| 4 | 3.6.2 | 2 | single | Look-alike subdomain `example.com.account-check.example.net` belongs to example.net (names read right to left) |
| 5 | 3.6.3 | 2 | single | Clean report but the same hash acts 31 min later on a host: delay beyond the 180-s run; the environment line rules out rights and internet access |
| 6 | 3.5.1 | 3 | dragdrop | Log source per requirement: 4104 (decoded script), Sysmon 1 (image hash), auditd execve (web shell, no history), 4688 (DC without Sysmon) |
| 7 | 3.5.1 | 3 | single | Correlate 4688 with 4624 by Logon ID, not by time proximity: the RDP session from 198.51.100.73 |
| 8 | 3.6.1 | 3 | multi | Which hosts ran the dropped payload: renamed file with same hash (yes), same name and path with other hash (no), near-match differing in two middle digits (no), document opened in Word only (no) |
| 9 | 3.6.3 | 3 | ordering | Causal chain across report sections: download → file created → process started → DNS → POST; Run value and OS query are distractors |
| 10 | 3.6.3 | 3 | multi | SOAR playbook all "success" but on the wrong indicators: still hunt the dropped payload's hash and block the hard-coded C2 address at the firewall |

All four objectives are tested (3.5.1 ×3, 3.6.1 ×2, 3.6.2 ×1, 3.6.3 ×4). Positions 6–10 use dragdrop, multi and ordering. Before writing, I read all 73 mock-exam questions of 3.5.1 and 3.6.1–3.6.3 in `content/ccna-cyber/questions/host/`. The bank has no question on: identifying a SIEM record type; static versus dynamic findings; hex case; subdomain look-alikes (it has userinfo `@` and IDN look-alikes instead); delayed execution (it has "no Office installed" instead); choosing a log source per requirement; Logon ID correlation; a playbook that succeeds with the wrong indicators. Q8 and Q10 reuse notions that the bank tests separately (hash identifies content, dropped payload versus sample, DNS-layer cannot block a hard-coded IP), but each combines them into a different decision with other traps.

## Sources fetched (2026-12-08)

- Microsoft Learn, events 4688 and 4624: Creator Subject Logon ID and New Logon Logon ID ("can help you correlate this event with recent events that might contain the same Logon ID"); logon type 10 = RemoteInteractive; Process Command Line empty by default; 4688 has no hash field.
- Microsoft Learn, *Sysmon*: event 1 records "a full hash of the file" with the configured algorithms (SHA1 default; MD5, SHA256, IMPHASH; several at once); event 3 network connections.
- Microsoft Learn, *PowerShell security features*: script block logging writes to Microsoft-Windows-PowerShell/Operational.
- RFC 4648 §8: "Base 16 encoding is the standard case-insensitive hex encoding".
- RFC 1034 §3.1: names read left to right from the most specific label; "a subdomain's name ends with the containing domain's name".
- GNU Bash manual, *The Set Builtin*: the `history` option "is on by default in interactive shells"; *Bash History Facilities* (not cited).
- man7.org *auditctl(8)*: `-a`, `-S` with any syscall name (not cited; the question only states that an execve rule exists).
- MITRE ATT&CK T1497.003 (time-based sandbox evasion; example of a 30-minute delay). Cited only as a reference: no answer depends on the technique ID or a tactic name.
- CSRC glossary *sandbox* and *indicator*; CSRC page of SP 800-83 Rev. 1 (current, not withdrawn).
- Cisco, *What Is SIEM?* (collects, normalizes, correlates, alerts; integrates with SOAR) and the Secure Malware Analytics appliance guide introduction (static and dynamic analysis).

## Doubts and points to review

- **Q6.** "4104 shows the decoded script" comes from the chapter; the PowerShell page I fetched says only that script block logging logs the processing of script blocks to the Operational log. The `about_Logging_Windows` page (which says more) sits under `/powershell/module/microsoft.powershell.core/`, a path that `lib/vendors.ts` does not accept for this vendor, so I neither fetched nor cited it. Item `~/.bash_history` relies on Bash history being on by default only in interactive shells (verified). The auditd target states the execve rule in the stem; no rule syntax is shown.
- **Q8 and Q3.** Sysmon output is shown in uppercase hex, as in the existing mock questions. I did not find a page stating the case Sysmon uses; the questions do not depend on it (Q3 states the values, and the answer is about hex being case-insensitive).
- **Q7.** A UAC-filtered administrator logon creates two linked logon sessions with different Logon IDs. To avoid that ambiguity, the stem makes `svc_deploy` a standard (non-administrator) account.
- **Q10.** The hash hunt "found on 0 hosts" for the document is plausible when users opened it from the mailbox (temporary copy), but it is not a documented product behaviour; the answer does not depend on why the document was not found.
- **Q9.** "Each event of the chain is required for the next one" is the stated rule that excludes the Run value (persistence, not needed for the first check-in, and its time relative to the DNS query is unknown).
- **Chapter.** No error found. One nuance: the chapter says 4104 shows the script "after decoding", which I could not confirm on an accepted page (see Q6).
