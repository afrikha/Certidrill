# QZ-ccst-cyber-53-incident-response: end-of-chapter quiz, chapter 53-incident-response (EN + FR)

File: `content/ccst-cyber/quizzes/53-incident-response.yaml`, 10 questions, ids `ccstcyber-qz-53-01` to `-10`.
Check: `npx tsx factory/check-quiz.ts ccst-cyber 53-incident-response` gives 1 quiz file, 0 problem(s), 0 warning(s). I ran it before and after rereading the quiz as a candidate.

| # | Objective | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 5.4.2 | 1 | single | Phase after Detection and Analysis (Recovery alone is not a phase) |
| 2 | 5.3.1 | 1 | single | Hospital gift shop card skimming: PCI DSS. The framework follows the data, not the industry |
| 3 | 5.4.1 | 2 | single | Reporter calls the help desk: refer to the designated media point of contact |
| 4 | 5.3.2 | 2 | single | Employee misuses a colleague's mailbox: human resources is the party typically notified (SP 800-61 3.2.7) |
| 5 | 5.3.2 | 2 | single | FERPA sets no breach-notification deadline (distractors: the HIPAA, GDPR and FISMA deadlines) |
| 6 | 5.4.2 | 3 | dragdrop (reuse) | Phase of six activities: hashes stored (prep), hash comparison after an alert (D&A), disabling breached accounts and hardening a rebuilt server (both CER), damage estimate (post), anonymous reporting form (prep) |
| 7 | 5.4.1 | 3 | multi (2 of 5) | Draft policy: "senior management approval" and "how the program fits into the organization" belong in the plan, while "statement of management commitment" stays in the policy |
| 8 | 5.4.2 | 3 | single + exhibit | A hacktivist threat with no sign of attack is a precursor: change the security posture and monitor; do not contain |
| 9 | 5.4.2 | 3 | ordering (5 of 7) | Isolate, eradicate, rebuild/patch/passwords, verify and monitor, lessons learned. Distractors: trace the attacker first, reconnect for antivirus updates |
| 10 | 5.3.2 | 3 | single + exhibit | System run by a contractor for a federal agency: the agency must notify CISA within one hour of identification by its top-level SOC (11:15), not counted from the contractor's discovery |

Each objective is tested at least once: 5.3.1 (Q2), 5.3.2 (Q4, Q5, Q10), 5.4.1 (Q3, Q7), 5.4.2 (Q1, Q6, Q8, Q9). Positions 6–10 use dragdrop, multi and ordering. There is no scoring NOTE. Before writing, I read all 40 mock-exam questions for 5.3.1–5.4.2. None of their decisions is reused with the same answer.

## Sources fetched (2026-12-08)

- NIST SP 800-61 Rev. 2 PDF (nvlpubs.nist.gov), downloaded and read with pdftotext:
  - 2.3.1 to 2.3.3: policy, plan and procedure elements;
  - 2.3.4.1: media point of contact and backup, do not reveal countermeasure details, remind all staff of the media procedures;
  - 3.1: anonymous reporting mechanism, hashes of critical files;
  - 3.2.2: precursor examples include "a threat from a group", and a detected precursor is a chance to change the security posture and monitor the target;
  - 3.2.7: HR is notified for cases involving employees, public affairs for publicity;
  - 3.3.3: stay focused on containment, eradication and recovery;
  - 3.3.4: eradication (delete malware, disable breached accounts) and recovery (clean images, patches, passwords, firewall rules, more logging);
  - 3.4.1: follow-up report with a damage estimate.
- CISA, "Federal Incident Notification Guidelines" (Q10):
  - the one-hour clock starts at identification by the agency's top-level CSIRT, SOC or IT department;
  - reporting covers agency information and systems "whether managed by a federal agency, contractor, or other source";
  - reporting by entities other than federal civilian agencies is voluntary;
  - agencies send their best estimate and then updates.
- PCI SSC, "PCI Data Security Standard (PCI DSS)" page (Q2): PCI DSS applies to entities that store, process or transmit cardholder data.
- PTAC (studentprivacy.ed.gov), "Data Breach Response Checklist" PDF (Q5): "FERPA itself does not contain specific breach notification requirements", and institutions must check federal, state and local breach-notification laws.

## Doubts and points for the orchestrator

- **HIPAA and GDPR deadlines are not tested in this quiz.** `www.hhs.gov` returned 403 to WebFetch, and `eur-lex.europa.eu` returned an empty page. No accepted source could be fetched for the HIPAA 60-day / 500-resident / HHS-Secretary rules or for GDPR Articles 33–34. Q5 uses these deadlines only as distractors, and their explanations rest on the chapter. The mock-exam questions on these rules have the same sourcing gap, already noted for Q-ccst-cyber-5b.
- **Q4 and the legal department.** SP 800-61 also lists the legal department "for incidents with potential legal ramifications", and a case of an employee reading a colleague's mail could involve it. Legal is therefore not among the options, so the answer does not depend on that judgement.
- **Q9, eradication before a rebuild.** SP 800-61 3.3.4 says that for some incidents eradication "is either not necessary or is performed during recovery". The quiz still puts "delete the malware and disable the stolen account" before the rebuild. The stolen account has to be disabled whatever happens, and the order matches the chapter. A reviewer could flag this as a subtle point.
- **Q10 builds on the CISA page as well as the chapter.** It applies the chapter's FISMA rows (systems "operated on their behalf"; one hour after identification by the top-level SOC). The page states the contractor case explicitly. The page also says the 2017 guidelines are being revised and renamed "Federal Incident Reporting Requirements". The one-hour rule is still the current text.
- **No errors found in the chapter.** One possible addition for FIX-ccst-cyber-course: FERPA has no breach-notification provision but requires institutions to record each disclosure (34 CFR 99.32, quoted in the PTAC checklist). The chapter's FERPA row could mention it.
- **French wording.** Terms follow the chapter: « confinement, éradication et récupération », « activité post-incident », « précurseur », « interlocuteur désigné », « relations publiques », « retour d'expérience ». Times stay in the 10:15 format, to match the exhibits.
