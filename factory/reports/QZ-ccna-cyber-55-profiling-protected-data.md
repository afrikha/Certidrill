# QZ-ccna-cyber-55-profiling-protected-data — report

File: `content/ccna-cyber/quizzes/55-profiling-protected-data.yaml`, 10 questions (`ccnacyber-qz-55-01` to `-10`), English only.
Check: `npx tsx factory/check-quiz.ts ccna-cyber 55-profiling-protected-data` → 0 problem(s), 0 warning(s). Re-run after the candidate reread: same result.

## Objective coverage

The chapter has 13 objectives and `check-quiz.ts` requires 10 distinct `objective` codes (one per question), so three objectives are covered through the content of questions filed under another code:

| Pos. | Type | Diff. | `objective` | Also tests |
|---|---|---|---|---|
| 1 | single | 1 | 5.9.1 PII (biometric vs aggregates) | |
| 2 | single | 1 | 5.7.2 session duration (beaconing pattern) | |
| 3 | single | 2 | 5.8.1 listening ports (127.0.0.1 → 0.0.0.0 bind) | |
| 4 | single | 2 | 5.9.3 PHI (business associate holds claims) | |
| 5 | single | 2 | 5.7.1 total throughput (low-and-slow, per host/destination) | |
| 6 | dragdrop | 3 | 5.9.2 PSI (MFA seeds) | 5.9.1, 5.9.3, **5.9.4** (unfiled patent application) |
| 7 | multi | 3 | 5.7.3 ports used (reply records, server-side port) | |
| 8 | single | 3 | 5.7.4 critical asset address space (/22 boundaries, scoping) | 5.7.1 (direction and volume) |
| 9 | ordering | 3 | 5.8.3 running processes | 5.8.1, **5.8.2** (account of the process), **5.8.4** (scheduled task) |
| 10 | multi | 3 | 5.8.5 applications | 5.8.1, **5.8.2** (service-account logon), **5.8.4** (crontab) |

Mock-exam questions of 5.7.x, 5.8.x and 5.9.x were read; none of their decisions is reused (no ephemeral-port, IANA-range, active-timeout, netcat-inventory, card-code, recovery-answer, shadow-hash, employer-record or observation→element matching decision).

## Sources fetched

learn.microsoft.com (netstat, tasklist, schtasks query), man7.org (ip(7), ss(8), crontab(1), last(1)), csrc.nist.gov glossary (PII, PHI, business associate, covered entity, intellectual property, authenticator), NIST SP 800-61 Rev. 2 PDF (profiling text), RFC 3954 ("a flow is defined as a unidirectional sequence of packets").

## Doubts and unverified points

- **`tasklist /v` user name (Q9).** The Microsoft Learn page only says `/v` "displays verbose task information"; it does not list the columns. That the verbose output includes a User Name column comes from third-party pages found by a web search (and the chapter). The page also shows `{/m | /svc | /v}` as alternatives in the syntax while saying "use /v and /svc together"; the question does not depend on this.
- **HHS pages blocked.** www.hhs.gov returned 403 (curl and WebFetch), so the HIPAA facts in Q4 and Q6 rest on the NIST CSRC glossary entries quoting the HIPAA rules (business associate: claims processing and billing are named functions; PHI in any form or medium).
- **MFA seeds as PSI (Q6).** No fetched page calls them PSI; the classification follows the chapter's PSI table (data that protects access). The question does not depend on the expansion of PSI.
- **Q10 output details** (`last` session line, crontab job, `systemctl list-timers` times) are described in prose, not shown as invented raw output.
- Nothing found wrong or out of date in the chapter or the mock-exam questions read.
