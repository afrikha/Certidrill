# QZ-ccna-cyber-14-defense-access-control — report

File: `content/ccna-cyber/quizzes/14-defense-access-control.yaml` (10 questions, English only).
Check: `npx tsx factory/check-quiz.ts ccna-cyber 14-defense-access-control` → 0 problem(s), 0 warning(s) (run before and after the reread).

## Plan

| # | Obj. | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 1.5.1 | 1 | single | Fail secure (firewall drops traffic when its engine fails) |
| 2 | 1.6.1 | 1 | single | Factor category of an authenticator-app code (have, not know) |
| 3 | 1.6.1 | 2 | single | Firewall log exhibit: UDP 1812 then 1813 twice = RADIUS authentication + accounting Start/Stop |
| 4 | 1.5.1 | 2 | single | Vishing of the help desk: the layer to add is an operations procedure |
| 5 | 1.6.1 | 2 | multi (2 of 5) | Role group + weekday window = RBAC + time-based |
| 6 | 1.5.1 | 3 | multi (2 of 5) | SQL injection: parameterized queries and least privilege on the DB account; segmentation, TLS, immutable copies are traps |
| 7 | 1.5.1 | 3 | single (exhibit) | Diverse layers that share one administrative identity (Domain Admins, password only) |
| 8 | 1.6.1 | 3 | ordering (5 of 7) | TACACS+ session: START/GETPASS, CONTINUE/PASS, authorization REQUEST with cmd, PASS_ADD, accounting STOP; RADIUS-style distractors |
| 9 | 1.6.1 | 3 | dragdrop (4 targets, 6 items) | SIEM events → model that decided (owner in ACL but label above clearance = MAC; role accepted but device non-compliant = ABAC) |
| 10 | 1.6.1 | 3 | multi (3 of 6, exhibit) | One stolen account across a DAC share, an RBAC HR system and a MAC archive: what the attacker can and cannot do |

All 38 mock-exam questions of 1.5.1 and 1.6.1 were read first; the quiz avoids their decisions (e.g. no TACACS+-for-device-admin choice, no ABAC policy evaluation, no owner-grant-vs-clearance single question, no immutable-backup answer).

## Sources fetched (2026-12-08)

RFC 8907, RFC 2865, RFC 2866 (rfc-editor.org); CSRC glossary: defense-in-depth, fail secure, multi-factor authentication, RBAC, MAC, DAC; OWASP SQL Injection Prevention Cheat Sheet; CISA "Avoiding Social Engineering and Phishing Attacks". A CSRC glossary page for the Bell-LaPadula star property does not exist (404), so no question tests "no read up, no write down".

## Doubts and choices

- Q8 assumes the ASCII authentication type (stated in the stem): RFC 8907 also allows a PAP inbound login where the password travels in the START packet with no CONTINUE. The stem names the ASCII type to remove that ambiguity. The accounting STOP after the command rests on RFC 8907 ("the task has terminated"); I did not check a Cisco command reference for the exact timing of IOS XE command accounting records (configuration commands are out of the exam's scope anyway).
- Q5 leaves ABAC out of the options on purpose: role and time could both be read as attributes, which would make ABAC defensible.
- Q9 describes the events in plain words, not in the log format of a real product, so that no output is invented.
- Q7's reference is the NIST defense-in-depth glossary (its ISA/IEC 62443 definition stresses heterogeneous layers); no NIST page states "separate admin accounts per security control" in those words, the answer follows from layering plus least privilege as the chapter teaches them.

## Chapter and mock exam

- No error found in the chapter for these points. One nuance worth adding to the chapter later: NIST SP 800-53 Rev. 5 (CSRC glossary, MAC entry) classifies MAC itself as a type of nondiscretionary access control; the chapter says NIST "files the term under MAC", which is consistent but could be stated more directly.
- The chapter's Bell-LaPadula sentence ("no read up, no write down") has no fetched NIST source in this task; I did not test it.
