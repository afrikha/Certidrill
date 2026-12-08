# QZ-ccna-cyber-54-forensics-sp800-86 — report

File: `content/ccna-cyber/quizzes/54-forensics-sp800-86.yaml`, 10 questions (`ccnacyber-qz-54-01` to `-10`), English only.
Check: `npx tsx factory/check-quiz.ts ccna-cyber 54-forensics-sp800-86` → 0 problem(s), 0 warning(s).

## Layout

| # | Objective | Type | Diff. | Decision tested |
|---|---|---|---|---|
| 1 | 5.6.1 | single | 1 | First of the three acquisition steps (plan → acquire → verify) |
| 2 | 5.6.3 | single | 1 | Purpose of the evidence custodian's documentation (refute mishandling claims later) |
| 3 | 5.6.4 | single | 2 | A restart destroys the volatile data of the event; disk files, logs and proxy records survive |
| 4 | 5.6.2 | single | 2 | Software write-blocker loaded before the media is connected |
| 5 | 5.6.3 | single | 2 | Unrelated sensitive data (medical) in an image: restrict access, never edit the evidence |
| 6 | 5.6.2 | multi (2 of 5) | 3 | Exhibit: logical backup record — no deleted/slack data; digest = identity at hashing time only, not timestamps, not since the intrusion |
| 7 | 5.6.4 | dragdrop | 3 | Investigation question → volatile data type (login sessions, open files, processes, memory, OS time) |
| 8 | 5.6.1 | ordering | 3 | Full RFC 3227 order (memory → tmpfs → disk → remote logs → archival media), traps: tar (access times), reboot |
| 9 | 5.6.2 | single | 3 | Exhibit: three different digests of a live whole-disk image — cannot be validated |
| 10 | 5.6.4 | single | 3 | Exhibit: toolkit netstat misses a session the firewall proves was open — kernel-level rootkit |

Mock-exam questions of 5.6.1–5.6.4 (`ccnacyber-5b-*`) were read first; none of their decisions is reused (no "which comes first in RFC 3227", no SP 800-86 volatile order, no digest storage, no hash sequence, no write-blocker purpose, no default-preserve, no master copy, no scene photos, no login-session reason, no power-cord trap, no utility matching, no toolkit static/output). Chain-of-custody records are left to quiz 33, which already uses them.

## Sources (fetched once each, 2026-12-08)

- NIST SP 800-86 PDF, `https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-86.pdf` (sections 3.1.2, 3.1.2 note on sensitive data, 4.2–4.2.3, 5.2.1–5.2.2).
- RFC 3227, `https://www.rfc-editor.org/rfc/rfc3227.txt` (sections 2, 2.1, 2.2, 2.3).

## Doubts and notes

- Q10: another real-world cause of a connection missing from a host's `netstat` is a connection held in a different network namespace (container). None of the options proposes it and the stem says nothing of containers, so the rootkit answer (SP 800-86 5.2.1.1) remains the only defensible one among the four; a reviewer may want to add "no containers run on WEB-4" if this seems too subtle.
- Q10 exhibit: the `netstat -ant` header and columns follow the net-tools format; the FW1 line is a generic, vendor-neutral log format (no real product syntax claimed). Duration checked: 13:12:05 + 4,787 s = 14:31:52.
- Q8 relies on RFC 3227's example order putting remote logging data after the disk; the RFC calls it "an example order ... for a typical system". The stem names RFC 3227 explicitly.
- Q6 option c: a file digest covers contents, not file system timestamps (stated from general hashing knowledge, consistent with SP 800-86 4.2.3 on creation times changed by some logical backup tools).
- SP 800-86 (2006) says MD5 and SHA-1 "produce as output 128-bit message digests", which is wrong for SHA-1 (160 bits). Neither the chapter nor the quiz repeats it.
- Chapter: no error found. Not re-verified here: its statements that NIST announced the retirement of SHA-1 and that SP 800-61 says most malware incidents don't merit evidence acquisition (neither is used in the quiz).
