# QZ-ccna-cyber-42-inspection-taps-netflow — report

Quiz: `content/ccna-cyber/quizzes/42-inspection-taps-netflow.yaml`, 10 questions (`ccnacyber-qz-42-01` to `-10`), English only.
Check: `npx tsx factory/check-quiz.ts ccna-cyber 42-inspection-taps-netflow` → 0 problem(s), 0 warning(s) (run after the candidate reread).

## Layout

| Pos | Objective | Diff. | Type | Decision tested |
| --- | --- | --- | --- | --- |
| 1 | 4.3.1 | 1 | single | Which packet a stateless "ACK or RST" filter drops (the opening SYN) |
| 2 | 4.4.1 | 1 | single | Tap rather than SPAN when the switch is heavily loaded and every packet is needed |
| 3 | 4.4.1 | 2 | single | Effect of the same false positive on an inline IPS and on a passive IDS |
| 4 | 4.3.1 | 2 | single | UDP answer arriving after the state entry's timeout is denied |
| 5 | 4.5.1 | 2 | multi (2 of 5) | Retention design: 180 days of unsampled NetFlow plus 72 hours of full capture |
| 6 | 4.5.1 | 3 | ordering (5 of 7) | Life of a NetFlow v9 record: create, update, expire, export over UDP, decode with template |
| 7 | 4.4.1 | 3 | multi (2 of 5) | Inline IPS at the internet border plus passive SPAN sensor in the core |
| 8 | 4.5.1 | 3 | dragdrop | Outcome of four connections from paired flow records (refused, unanswered, FIN, reset) |
| 9 | 4.5.1 | 3 | single | One long session split into four records by the active timeout (not the inactive timeout) |
| 10 | 4.3.1 | 3 | single | Asymmetric routing through two independent stateful firewalls (ASA 106015 "no connection") |

All 66 mock-exam questions for 4.3.1, 4.4.1 and 4.5.1 in `content/ccna-cyber/questions/intrusion/` were read first. The quiz avoids their decisions where they have the same answer. Two decisions are close to mock questions but have a different answer or trap:
- Q2 (tap) mirrors `ccnacyber-4b-inl-span-no-downtime` (answer SPAN), with the opposite constraints.
- Q3 touches false positives, as `ccnacyber-4b-inl-tuning-alert-first` does, but asks about the effect on each deployment, not why alert-only mode comes first.

## Sources fetched (2026-12-08)

- RFC 3954 (rfc-editor.org): flow definition, export conditions (end of flow, inactivity, regular export of long-lived flows, internal constraints), UDP export, the collector must store templates to decode, TCP_FLAGS "cumulative of all the TCP flags seen in this Flow".
- NIST SP 800-94 (PDF, text extracted locally): inline/passive definitions, inline placement at divisions with external networks, SPAN under heavy load ("might not be able to see all traffic, or spanning might be temporarily disabled"), tap downtime and add-on cost, prevention requires inline, false positives and enabling prevention after tuning.
- NIST SP 800-41 Rev. 1 (PDF, text extracted locally): stateless filters, state table, UDP tracked by addresses and ports, entry removed after a preconfigured timeout, application-level firewalls closing a DNS UDP session after the response.
- Cisco ASA syslog messages 101001–199027: format and meaning of %ASA-6-106015 "Deny TCP (no connection) … flags … on interface …" (used in the Q10 exhibit).

## Doubts and choices

- Q1 describes the stateless rule in words ("ACK or RST flag set"), not as the IOS `established` keyword. The profile puts firewall configuration commands out of scope, and the Cisco page I fetched ("Configure IP Access Lists") gives only the keyword's syntax, not what it matches. The chapter's statement that `established` matches ACK or RST was **not verified** on a Cisco page during this task (it matches my knowledge of the IOS command reference).
- Q6: RFC 3954 does not say whether the collector acknowledges export packets, so the quiz has no distractor about acknowledgments. The decode step says only "with the template that it stored for it", without the FlowSet ID / template ID detail, which I did not re-read.
- Q9 states the exporter's timeouts (15 s inactive, 30 min active) in the stem instead of relying on IOS defaults, which I did not verify.
- Q8 P1 (SYN answered by ACK+RST) is read as a refusal from the destination address; a firewall in front of the host could also send that reset. The item text says only that "the SYN was answered by a reset", so the mapping does not depend on that difference.
- Q10 uses a real ASA message as the log of a generic "stateful firewall". The stem calls the two firewalls "independent" so that state sharing (not taught in the chapter) is excluded.

## Chapter and mock-exam remarks

- No error found in the chapter for these objectives. One small point: the chapter's sentence on `established` ("matches any TCP packet with the ACK or RST bit set") cites no source in this task's fetched pages (see above).
- No mock-exam question found wrong or out of date while reading.
