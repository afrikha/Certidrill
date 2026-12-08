# QZ-ccst-cyber-43-disaster-recovery — report

File: `content/ccst-cyber/quizzes/43-disaster-recovery.yaml`, 10 questions (en + fr), `npx tsx factory/check-quiz.ts ccst-cyber 43-disaster-recovery` → 0 problem(s), 0 warning(s), checked again after the candidate reread.

## Plan

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 4.4.1 | 1 | single | Ransomware that stops the business is an intentional human-caused disaster (chapter's exam trap) |
| 2 | 4.4.2 | 1 | single | DRP = restore information systems at the alternate site (vs BCP, OEP, cyber IR plan) |
| 3 | 4.4.3 | 2 | single | 3-2-1 rule applied (cloud copy added; RAID, more frequent jobs, a second disk on site do not meet it) |
| 4 | 4.4.2 | 2 | single | Functional exercise (the mock bank only asks for the tabletop exercise) |
| 5 | 4.4.4 | 2 | multi (2 of 5) | Corrective controls after a flood (spare servers at HQ, rebuild + restore) |
| 6 | 4.4.1 | 3 | multi (2 of 5), exhibit | Spot misclassified events: arson is not natural, theft is not a technical failure |
| 7 | 4.4.2 | 3 | ordering (5 of 7) | OEP first, activate DRP, recover by BIA priority (RTO 4 h before 72 h), return to permanent site last |
| 8 | 4.4.2 | 3 | dragdrop (reuse) | Least-cost site per requirement: cold / warm / hot / mirrored |
| 9 | 4.4.4 | 3 | dragdrop (reuse) | Classify by moment, not device: redundant disks keep serving = preventive, alert = detective, disk replacement / restore = corrective |
| 10 | 4.4.3 | 3 | multi (3 of 6), exhibit | Backup design vs BIA: RPO met by hourly jobs, RTO missed (9 h 30 > 6 h, the MTD is not the target), backups on a mapped NAS in the same room exposed to fire and ransomware |

Positions 6–10 use multi, ordering and dragdrop. All four objectives are covered (4.4.1 ×2, 4.4.2 ×4, 4.4.3 ×2, 4.4.4 ×2). I read all 31 mock-exam questions on 4.4.1–4.4.4 first. The quiz avoids their decisions with the same answer: it does not reuse the differential restore, the incremental job sizes, the RPO-vs-nightly calculation, the RTO = MTD − reprocessing calculation, the hot-site choice, the tabletop exercise, the OEP-first single question or the generator classification. Q8 has one hot-site target among four; its wording differs from `ccstcyber-4c-plan-hot-site-choice`. Q9 uses different controls from `ccstcyber-4c-dd-ctrl-types`.

## Sources fetched (2026-12-08)

- NIST SP 800-34 Rev. 1, *Contingency Planning Guide for Federal Information Systems* (nvlpubs PDF, text extracted locally). It confirms: the plan types (§2.2.1 BCP, §2.2.5 cyber IR plan, §2.2.6 DRP, §2.2.7 ISCP, §2.2.8 OEP, "executed separately and as a first response"); the cold, warm, hot and mirrored site definitions and their cost order (§3.4.2, Table 3-3); the alternate site being away from the same hazard; the full, incremental and differential definitions (§5.1.2); tabletop and functional exercises (§3.5.3); the Activation and Notification, Recovery and Reconstitution phases, with recovery sequenced by BIA priorities and MTD (§4.3.1); MTD, RTO and RPO, with "the RTO must normally be shorter than the MTD" (§3.2.2).
- NIST SP 800-30 Rev. 1, *Guide for Conducting Risk Assessments*, Table D-2: adversarial, accidental, structural and environmental threat sources.
- CISA, *Data Backup Options* (PDF): the 3-2-1 rule (3 copies, 1 primary + 2 backups; 2 media types; 1 copy off site).

## Doubts, and remarks on the chapter

1. **DRP scope (chapter 43, exam trap of section `disaster-types`).** The chapter says that in a ransomware case "the DRP and the incident response plan both run". SP 800-34 §2.2.6 says the DRP "only addresses information system disruptions that require relocation". Restoring systems in place is the ISCP's job. Q1 avoids this: its correct option says only that the company's plans must cover the attack, and the explanation speaks of "recovery plans". → FIX-ccst-cyber-course: soften that sentence (e.g., "the recovery plans (DRP or ISCP) and the incident response plan both run").
2. **Preventive vs detective.** SP 800-34 §3.3 calls its whole list "preventive controls" (measures that "deter, detect, and/or reduce impacts"), smoke detectors and water sensors included. Q5 and Q9 classify a monitoring or paging alert as detective, as the chapter and the mock bank do (the exam objective names the three types). No question classifies a smoke or water detector (settled rule respected). The question remains open whether this rule should also cover monitoring alerts.
3. **Redundant disks as a preventive control (Q9).** No source labels RAID "preventive" by name. The classification follows the chapter's rule (classify by the moment the control acts) and its generator example. SP 800-34 §3.4 lists RAID with UPS among the technologies that support availability.
4. **Media types in the 3-2-1 rule (Q3).** The CISA paper counts cloud storage and external hard drives as separate backup options, which is why the cloud copy is treated as a second media type. The paper is from 2012 and is still hosted on cisa.gov.
5. **Q7 order.** SP 800-34 places the outage assessment inside Activation and Notification. It is not among the offered actions, so the five-step order has a single answer.

No retired product is used, and no command or API appears.
