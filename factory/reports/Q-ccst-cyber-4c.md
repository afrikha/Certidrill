# Q-ccst-cyber-4c — questions, CCST Cybersecurity (100-160), domain `risk`, objectives 4.3.6, 4.3.7, 4.4.1–4.4.4

## Result

- 42 files in `content/ccst-cyber/questions/risk/`, prefix `ccstcyber-4c-`, all `status: draft`, EN + FR.
- Per objective: 4.3.6 = 5, 4.3.7 = 5, 4.4.1 = 8, 4.4.2 = 8, 4.4.3 = 8, 4.4.4 = 8.
- Types: single 31, multi 7, dragdrop 3, ordering 1. No scoring NOTE sentence (all or nothing).
- Difficulty: 15 easy, 21 medium, 6 hard (36 / 50 / 14 %).
- Exhibits (```` ```text ````): 14 of 42 (FIPS 199 table, firewall change log, facilities log, ticket, BIA extracts, backup schedules, reports and job history, classification policy, draft DRP, DR control inventory).
- Correct positions: single a 7 / b 8 / c 7 / d 9; multi pairs varied.
- Checks: `CERT=ccst-cyber npx tsx factory/validate.ts --prefix ccstcyber-4c-` → 42 files, 0 problem(s); `npm run -s content:validate -- --cert ccst-cyber --prefix ccstcyber-4c-` → 0 problem(s), 0 warning(s).

## Overlap avoided

Grepped the existing ccst-cyber stems first. The endpoint batch (3b/3c) already tests backup-type definitions (dragdrop), the incremental restore set, offline copies plus test restores against ransomware, sync folders, 3-2-1, the restore point before an infection, and regulation-to-data matching. This batch tests other decisions: the differential restore set, a backup window and restore-set constraint, inferring incremental from job sizes, the RPO gap of a nightly job, retention shorter than detection time, encryption of media in transit, off-site facility criteria, and what else to keep off site (device configs, documentation). Nothing here repeats 4a/4b (vulnerability management, threat intel, risk ranking and levels).

## Sources

Fetched or checked this session:
- csrc.nist.gov glossary pages fetched: "information assurance (IA) - Glossary | CSRC" (CNSSI 4009 definition: availability, integrity, authentication, confidentiality, non-repudiation, restoration) and "security control assessment - Glossary | CSRC".
- NIST PDF URLs used as references: checked live with a ranged request (HTTP 206, application/pdf) for SP 800-34 Rev. 1, SP 800-122, SP 800-128, FIPS 199 and SP 800-30 Rev. 1.
- To spend less of the shared fetch budget, I read the full text of these official PDFs from copies other agents had already downloaded this session (same nvlpubs files): SP 800-34 Rev. 1, FIPS 199, SP 800-122, SP 800-128, SP 800-30 Rev. 1 and SP 800-61 Rev. 2. Facts used: plan types and Table 2-2 (the OEP runs first, before COOP/DRP), MTD/RTO/RPO and "RTO shorter than MTD" with the reprocessing example, cold/warm/hot/mobile/mirrored sites, alternate site away from the same hazard, full/incremental/differential backups, off-site storage criteria (geographic area, accessibility, security, environment, cost), the preventive controls list (UPS, generators, off-site storage of media and documentation…), tabletop vs functional exercises, the contingency planning steps, notification with advance warning (hurricane), redundant links that must not share a path or facilities, and pandemic planning (absenteeism, telework). Also FIPS 199 impact levels, NOT APPLICABLE only for the confidentiality of an information type, and the high water mark for systems; SP 800-122 PII factors (identifiability, quantity, data field sensitivity, context of use with the newsletter vs undercover lists example, de-identification, access enforcement, off-site backup risk); SP 800-128 configuration change control, the CCB, and security impact analysis that also covers emergency/unscheduled changes; SP 800-30 Table D-2 threat-source taxonomy (adversarial, accidental, structural, environmental: natural or man-made disasters); SP 800-61 Rev. 2 SIEM and file integrity checking as sources of indicators.

## Doubts for review

- **4.4.4 smoke and water detectors.** SP 800-34 §3.3 lists fire and smoke detectors and water sensors among "preventive controls" (measures that "deter, detect, and/or reduce impacts"). As chapter 43 does, the batch classifies anything that only alerts as **detective** (dd-ctrl-types: temperature sensor; ctrl-flood-preventive: water sensors as the detective distractor; ctrl-corrective-example: smoke detectors as a non-corrective distractor). No answer depends on calling a detector "preventive" or "detective" against NIST's wording, except the temperature sensor in `ccstcyber-4c-dd-ctrl-types`, which follows the course.
- **Generator as a preventive control** (`ccstcyber-4c-ctrl-generator-preventive`, hard): based on SP 800-34's preventive list. Some prep material calls generators "recovery" or "corrective". The stem says the servers never stop, which makes "preventive" defensible.
- **4.3.7 areas.** No Cisco or NIST page defines the four assessment areas (information security, change management, computer operations, information assurance) as a set. The questions follow chapter 42's table. `ccstcyber-4c-m-assess-operations-review` and `ccstcyber-4c-assess-ia-scope` depend on sorting items into these areas; the distractors are kept clearly in another area (change approvals, password/MFA settings, licences, a privacy notice).
- **Commercial classification labels** (Restricted / Confidential / Internal / Public) are company-defined. `ccstcyber-4c-dd-class-labels` therefore gives the policy in the exhibit, so the answer does not depend on one vendor's scheme.
- **FIPS 199 exhibit and options** stay in English in the French version (the standard's notation `{(confidentiality, MODERATE), …}`). Another option would be translated column headers.
- **Cold-site telecommunications.** SP 800-34's text says cold sites have telecommunications connections, but its Table 3-3 says "None". No question depends on this.
- **French wording to check**: « site tiède » (warm site, as in chapter 43), « fourreau » (cable conduit), « parafoudre » (surge protector), « niveau des plus hautes eaux » (high water mark), « comité de contrôle des changements » (configuration/change control board), « prestataire de services de paiement ».
- Written from general knowledge, not from a fetched page: RDP uses TCP 3389 (one explanation sentence, not decisive); thousands of files renamed within minutes as a sign of ransomware (the SIEM rule example); "page file" and "print queue" as items not worth backing up.
