# QZ-ccst-cyber-51-security-monitoring — report

File: `content/ccst-cyber/quizzes/51-security-monitoring.yaml`, 10 questions, en + fr. `npx tsx factory/check-quiz.ts ccst-cyber 51-security-monitoring`: 0 problem(s), 0 warning(s), before and after the candidate reread.

## Layout

| Pos. | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 5.1.1 | 1 | single | What a SOAR playbook is (vs correlation rule, signature, baseline) |
| 2 | 5.1.2 | 1 | single | Syslog "Error or more serious" = severities 0–3 |
| 3 | 5.1.3 | 1 | single | Event 1102 (audit log cleared) as a sign of covering tracks |
| 4 | 5.1.2 | 2 | single | tcpdump: random names answered NXDomain = malware looking for its C2 |
| 5 | 5.1.1 | 2 | single | Badge + VPN from abroad = SIEM correlation (normalization already done) |
| 6 | 5.1.2 | 3 | multi (2 of 5) | Firewall log: internal SMB sweep; the one ALLOW means the file server's own logs must be checked |
| 7 | 5.1.1 | 3 | ordering (5 of 7) | Collect → normalize → correlate → alert → SOAR playbook |
| 8 | 5.1.3 | 3 | dragdrop (reuse) | SP 800-61 Rev. 2 information impact: privacy breach, proprietary breach, integrity loss (×2) |
| 9 | 5.1.2 | 3 | single | DNS logs show only traffic through that server: a host using an outside resolver is invisible there |
| 10 | 5.1.3 | 3 | single | Password spraying under a per-account rule and the lockout threshold, with one success = false negative |

No overlap with the 19 mock-exam questions of 5.1.1–5.1.3 (`ccstcyber-5a-*`): those cover the SIEM/SOAR choice, normalization, retention, a missing source, the SIEM/SOAR dragdrop, verdict matching, the no-answer escalation, flows, HTTPS captures, DNS + proxy logs, DHCP attribution, IDS validation, path traversal and alert triage.

## Sources fetched

- Cisco, "What Is SIEM?": collection, normalization, correlation, alerting, retention, reporting; SIEM integrated with SOAR "to automate workflows and playbooks". The Cisco SOAR page (`/what-is-soar.html`) returns 404, so Q1 and Q7 cite the SIEM page for SOAR too, as the mock-exam questions do.
- RFC 5424, Table 2 (severities 0–7).
- tcpdump man page: `-n`; query format `3+ A? name. (37)`; response format `2 NXDomain* 0/1/0 (97)`. The exhibit of Q4 follows this format; no answer depends on the length values in parentheses.
- NIST SP 800-61 Rev. 2 (PDF read as text locally): Tables 3-2 to 3-4, the escalation paragraph (about 15 minutes), Table 3-1 (network device logs give "little information about the nature of the activity"; network flows).
- Microsoft Learn event pages 1102 and 4625. The Q3 exhibit shows only the fields that the 1102 page documents (Log Name, Event ID, description, Subject account name and domain). I left out the "Source" and "Level" lines because I could not confirm how Event Viewer displays them.
- MITRE ATT&CK, Password Spraying page: spraying spreads attempts across accounts "to avoid account lockouts". Q10 cites the page, but no answer depends on the technique ID or the tactic count.

## Doubts

- Q8: in Table 3-3, the categories other than None "are not mutually exclusive". So that each incident fits only one category, the findings were written to keep them apart. INC-3 is malware that overwrote a file and sent nothing out. INC-4 is an employee who was allowed to read the folder and deleted it. Both are integrity loss without any access or exfiltration. A reviewer should still check that no candidate can reasonably argue for a second category.
- Q6 and Q9 firewall logs are generic "simplified" formats, not a real product's output (as in the mock-exam exhibits).

## Chapter remarks (FIX-ccst-cyber-course)

- Chapter 51, table of suspicious events: "Account lockouts across many users (event 4740) → Password spraying". Password spraying is designed to *avoid* lockouts: MITRE says it spreads attempts across accounts "to avoid account lockouts". Many lockouts across users point rather to a noisy guessing attempt. Suggested wording: "Failures spread over many accounts from one source, each below the lockout threshold → password spraying". Q10 follows MITRE.
- Chapter 51 cites SP 800-61 Rev. 2 impact categories without their definitions (Table 3-3: privacy breach and proprietary breach = "accessed or exfiltrated"; integrity loss = "changed or deleted"). Adding these two definitions would make Q8 rest fully on the chapter. For now Q8 relies on the chapter's category names and on what the names plainly mean.
