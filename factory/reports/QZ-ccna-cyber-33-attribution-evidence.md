# QZ-ccna-cyber-33-attribution-evidence — report

File: `content/ccna-cyber/quizzes/33-attribution-evidence.yaml`. It has 10 questions, `ccnacyber-qz-33-01` to `-10`, in English only. `npx tsx factory/check-quiz.ts ccna-cyber 33-attribution-evidence` returns 0 problems and 0 warnings, both before and after the reread.

## Layout

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 3.3.2 | 1 | single | Hacktivist: a protest defacement, a public claim and a DDoS, with no money involved. No mock question has hacktivist as the correct answer. |
| 2 | 3.4.1 | 1 | single | Why the original stays sealed when analysts work on a verified image: it is the best evidence, and it is what the image's hash is checked against. |
| 3 | 3.3.3 | 2 | single | A retrospective search matches an IOC published today: the host may have been compromised since that date. Distractor: precursor. |
| 4 | 3.3.5 | 2 | single | Storage that anyone can open with no access log leaves the custody unaccounted for. |
| 5 | 3.3.4 | 2 | dragdrop | Five detection and response needs matched to IOC or IOA. |
| 6 | 3.3.1 | 3 | ordering | Attribute an external report about a public address and port: convert the time zone, then the PAT log, then the DHCP lease, then the CMDB. Distractors: WHOIS and a reverse DNS lookup done today. |
| 7 | 3.3.5 | 3 | multi | A custody record exhibit. Correct: [5] a handover with no recipient and [6] a seal number that does not match. Distractor: [4] a documented opening and resealing. |
| 8 | 3.4.2 | 3 | single | The same NetFlow records are indirect evidence on day 1 and corroborative evidence on day 3, once the original Sysmon events are recovered. |
| 9 | 3.4.3 | 3 | single | A badge exit record as indirect evidence that points away from the account owner (exculpatory). |
| 10 | 3.4.1 | 3 | dragdrop | One firewall entry, four facts: best, corroborative, indirect, indirect. |

Positions 6 to 10 use three formats other than single: ordering, multi and dragdrop. All eight objectives are covered. I read the 75 mock questions for these objectives first. The quiz avoids their scenarios and decisions: the mocks cover VPN pools, stale leases, badge records used as indirect evidence against a person, NetFlow volume, the overnight custody gap and time zones in custody records.

## Sources fetched

- NIST SP 800-61 Rev. 2 (PDF, text extracted). Sources for: the precursor and indicator definitions, the evidence log contents (time zone included), and each party's signature on a transfer.
- NIST SP 800-86 (PDF, text extracted). Sources for: the chain of custody practices (log every person who held the evidence, secure storage when it is not in use, analysis on a copy, digest comparison), NAT port mapping, and DHCP assignment logs.
- CSRC glossary pages for chain of custody, indicator and asset.
- Cisco, "What Is a Cyberattack?". Source for hacktivists as digital protest, and for the motivations of the other actor types.

## Doubts and notes

- The SP 800-61 Rev. 2 PDF carries a withdrawal notice: it was withdrawn on 2025-04-03 and superseded by Rev. 3. As settled, it is cited as the exam's model. Q3's explanation names "Rev. 2". No answer depends on a difference between revisions.
- The log formats in the exhibits of Q7 (custody record) and Q10 (firewall entry) are generic and invented for the scenario. They do not claim to be the output of any real product.
- Best, corroborative and indirect evidence are not defined in the NIST pages I fetched. The classifications follow the chapter's definitions, as the mock questions do (they cite SP 800-86 the same way).
- Q9 accepts that a person can re-enter without badging, which is why the exit record is indirect. This is reasoning, not a sourced fact.
- In Q5 the dragdrop has only 2 items (IOC and IOA), reused across 5 targets. The checker accepts it, but the guide's usual range is 4 to 6 items.
- I found no error or outdated statement in the chapter or in the mock questions I read.
