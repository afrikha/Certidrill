# QZ-ccna-cyber-41-event-sources-outcomes — report

File: `content/ccna-cyber/quizzes/41-event-sources-outcomes.yaml`, 10 questions (`ccnacyber-qz-41-01` to `-10`), English only.
Check: `npx tsx factory/check-quiz.ts ccna-cyber 41-event-sources-outcomes` → 0 problem(s), 0 warning(s) (run after writing and again after rereading).

## Coverage

| # | Objective | Type | Difficulty | Decision tested |
|---|---|---|---|---|
| 1 | 4.1.1 | single | 1 | Passive (SPAN) IDS: alerts, cannot stop the matching packet |
| 2 | 4.2.2 | single | 1 | Most dangerous outcome: false negative |
| 3 | 4.1.5 | single | 2 | Pivot on the SHA-256, not on a random name or a generic detection name |
| 4 | 4.2.1 | single | 2 | Risk of a high false-positive rate: alert fatigue, real alerts missed |
| 5 | 4.2.5 | single | 2 | Antivirus detection of an authorized password-auditing tool: benign |
| 6 | 4.1.6 | ordering | 3 | Pivot AV → proxy → NetFlow → AV, with NetFlow/firewall distractors |
| 7 | 4.1.4 | multi (two) | 3 | Proxy log: who received the file (407 retry, HEAD, folder URL, 403 after recategorization) |
| 8 | 4.1.2 | single | 3 | ASA 302013 with PAT: match the mapped port, not the real port or the time |
| 9 | 4.1.3 | single | 3 | NGFW application control lets the first packets pass before identifying the application |
| 10 | 4.2.3 | dragdrop (reuse) | 3 | Six findings: TP (blocked attempt), FP (miscategorized site), TN (contracted backup), FN (web-shell commands after an alerted exploit), benign (phishing simulation), TP (failed quarantine) |

The chapter has 11 objectives for 10 questions, so each question carries a different objective (the checker's rule). **4.2.4 (true negative)** has no question of its own: it is tested in question 10 (finding t3) and in the options of question 2.

All 44 mock-exam questions of 4.1.x/4.2.x (and the 4.3.1 ones in the same folder) were read; the quiz tests other decisions. Closest neighbours: `ccnacyber-4a-proxy-public-ip-to-user` (there the proxy is the answer and the firewall a distractor; question 8 is the reverse, with non-web traffic and a PAT port to match), `ccnacyber-4a-outcome-classify-cases` (same format as question 10, but other cases and traps), `ccnacyber-4a-av-find-download-url` (question 6 continues past the proxy step).

## Sources fetched (2026-12-08)

- ASA syslog 302003–342008 page: 302013 format, real socket then mapped socket in parentheses; outbound = initiated from the inside.
- Secure Firewall Management Center Device Configuration Guide 7.6, Access Control Rules: application identified in 3 to 5 packets; early packets allowed to pass while identification is incomplete.
- NIST SP 800-94: FP/FN definitions and trade-off, passive vs inline sensors (passive can only try to end a session; dropping and content alteration are inline-only), benign alerts that are "not truly false positives" (§5.3.3.2).
- NIST SP 800-83 Rev. 1: quarantine/disinfection; attacker tools (password crackers) detected by antivirus.
- RFC 9110: HEAD (no content), 403, 407, CONNECT. RFC 3954: flow fields, no payload or URL. CSRC glossary "hash value".

## Doubts and unverified points

- **Question 9.** The 7.6 guide states the early-packet behaviour in general ("allows the packet to pass and the connection to be established") and explicitly for monitor rules; it does not describe a block rule on an application condition in so many words. The explanation says "lets these early packets pass while identification is incomplete, then applies the rule", which is what the page says. The fact is not in the chapter; the question relies on deduction (identification needs application data, hence the handshake must pass). Consider adding one sentence to the chapter's application-control section.
- **Question 3.** No Cisco page was found that describes an endpoint console search by SHA-256 (Secure Endpoint docs found were about file trajectory in the Firewall Management Center); the question names no product and the references are the CSRC hash definition and SP 800-83r1, which do not discuss pivoting by hash explicitly. The reasoning (a hash identifies content, names are random) is general.
- **Questions 5 and 10, benign vs false positive.** SP 800-94's general definition calls an alert on "benign activity" a false positive, while its §5.3.3.2 and the exam's 4.2.5 treat an accurate detection of harmless/authorized activity as not a true false positive. The quiz follows the chapter (benign = accurate detection, authorized activity). A reviewer might want the chapter to note this terminology difference with NIST.
- Log formats in exhibits other than ASA syslog (antivirus, proxy table, NetFlow table, application control line) are generic illustrations, as in the chapter and the mock bank, not the output of a named product.
- A wasted fetch: `learn.microsoft.com/en-us/defender-endpoint/manage-alerts` now redirects to "Take response actions on a device"; not used.

## Chapter / mock bank

No error found in the chapter or the mock questions read. The chapter's proxy example uses a Squid-style native log line (`TCP_MISS/200`), which I did not verify (Squid documentation is not an accepted host); the quiz does not use that format.
