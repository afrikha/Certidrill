# QZ-ccna-cyber-24-endpoint-attacks-evasion — report

File: `content/ccna-cyber/quizzes/24-endpoint-attacks-evasion.yaml` (10 questions, English only).
Check: `npx tsx factory/check-quiz.ts ccna-cyber 24-endpoint-attacks-evasion` → 0 problem(s), 0 warning(s), run again after the candidate reread.

## Layout

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 2.8.1 | 1 | single | Bot (remote-controlled host used to attack others) |
| 2 | 2.8.1 | 1 | single | A crash from over-long input is already a buffer overflow with an availability (DoS) impact |
| 3 | 2.9.1 | 2 | single | A Tor exit relay address identifies the last relay, not the attacker |
| 4 | 2.8.1 | 2 | single | Fast flux DNS (one name, rotating addresses, short TTL) vs DGA, DNS tunneling, domain fronting |
| 5 | 2.8.1 | 2 | single | Integer overflow in a size calculation leading to a heap overflow (arithmetic checked: 67,108,865 × 64 = 2^32 + 64 → 64) |
| 6 | 2.8.1 | 3 | dragdrop | Outcome → ASLR, CFG, stack canary, patched bounds check (DEP as distractor) |
| 7 | 2.9.1 | 3 | ordering | DNS tunneling through the internal recursive resolver despite egress restriction |
| 8 | 2.8.1 | 3 | multi (2 of 5) | Beaconing with jitter in flow records; flows carry no process; bytes received ≠ exfiltration |
| 9 | 2.9.1 | 3 | single | ICMP tunnel identified by echo replies whose length differs from their request |
| 10 | 2.9.1 | 3 | single | IDS evasion by TTL: a segment that expires at R2 is kept by the IDS, not received by the server |

All mock-exam questions of 2.8.1 and 2.9.1 (50 files) were read; none of their decisions is reused. Also avoided: TLS 1.3 visible metadata, sandbox evasion, fileless/encoded PowerShell and RaaS actor type, which other mock questions (2.3.1, 2.10.1, 1.x, 3.3.2) already test.

## Sources fetched

attack.mitre.org T1090, T1090.003, T1568.001, T1071, T1071.004; rfc-editor.org RFC 791, 792, 1034; man7.org malloc(3); community.owasp.org Buffer Overflow (owasp.org/www-community now redirects there with 308; host accepted by the checker); csrc.nist.gov glossary "buffer overflow"; learn.microsoft.com exploit-protection-reference; nvlpubs NIST SP 800-83r1 (PDF, text extracted locally: "zombies (better known as bots), which are installed on a host to cause it to attack other hosts"); cisco.com "What Is Ransomware?" and "What Is Malware?" (checked, not cited: neither defines RaaS or bots).

## Doubts and points to review

- Q9 relies on RFC 792's rule that the echo reply returns the request's data. The chapter only says that ICMP tunnels show "large or variable payloads"; the reply-length check combines that with ping fundamentals. Real stacks do not return different-sized replies; a truncated reply from a broken middlebox is the only benign exception I know of, hence "best supported".
- Q10: the exhibit is a summary table, not raw tcpdump output. The IDS's "keep first copy" overlap policy is stated in the stem so that the answer is deterministic. No source fetched describes TTL-based insertion itself (the chapter does); the reference is RFC 791 for the TTL behaviour only.
- Q6: no allowed-host page describes stack canaries in detail; the OWASP page only names compiler canary mechanisms (StackGuard, ProPolice, Visual Studio /GS). The Microsoft /GS page (`/en-us/cpp/...`) is outside the Cisco entry's allowed paths in `lib/vendors.ts`.
- Ransomware-as-a-service and residential proxy networks (both taught by the chapter) could not be supported by a fetched page on an allowed host (the Cisco ransomware page and ATT&CK T1090 do not mention them), so no question uses them.
- Chapter: no error found. Minor remark: the chapter's beaconing example uses an exact 60 s interval; jitter is mentioned in the table only. Q8 relies on that table line.
