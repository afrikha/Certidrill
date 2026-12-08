# QZ-ccst-cyber-42-risk-management — report

File: `content/ccst-cyber/quizzes/42-risk-management.yaml`, 10 questions, English and French. `npx tsx factory/check-quiz.ts ccst-cyber 42-risk-management` gives 0 problems and 0 warnings, both before and after the candidate reread.

| # | Objective | Difficulty | Type | Decision tested |
|---|---|---|---|---|
| 1 | 4.3.1 | 1 | single | Which element of a ticket is the vulnerability (vs threat, asset, risk) |
| 2 | 4.3.6 | 1 | single | Stored card numbers fall under PCI DSS (vs HIPAA, FERPA, FIPS 199) |
| 3 | 4.3.3 | 2 | single | Choosing mitigate, transfer or accept for each risk is the Respond component |
| 4 | 4.3.2 | 2 | single | No loss figures and a quick, explainable result call for a qualitative assessment |
| 5 | 4.3.4 | 2 | single | The mitigation that lowers impact rather than likelihood: offline backups |
| 6 | 4.3.4 | 3 | multi | End-of-life analyzer that must stay in service: segmentation and a new password, not insurance or a "cannot be protected" acceptance |
| 7 | 4.3.7 | 3 | dragdrop | Five audit findings matched to the four assessment areas (information security used twice) |
| 8 | 4.3.6 | 3 | multi | Context of use (named addiction-service patients) and secrets in a configuration backup are Restricted; aggregated counts are not |
| 9 | 4.3.5 | 3 | single | Full-disk encryption lowers impact, not likelihood: High × Low gives Medium, then who may accept it |
| 10 | 4.3.2 | 3 | ordering | Derive likelihood and impact from stated rules, use the matrix, drop the Low risks, then order the rest (CVSS and KEV traps) |

Every risk-scale question (9, 10) states its own matrix and rating rules in the exhibit. No question depends on a CVSS version, the SP 800-61 revision, the password length, ATT&CK details or how detectors are classed. None of the questions uses SLE, ARO or ALE.

## Sources fetched
- CSRC glossary: vulnerability; information assurance (IA).
- PCI SSC: "PCI Data Security Standard (PCI DSS)" page (applies to entities that store, process or transmit cardholder data).
- NIST SP 800-30 r1 (assessment approaches, section 2.3.2; risk as likelihood and impact, Table I-2), SP 800-39 (frame, assess, respond, monitor; the risk responses), SP 800-40 r4 (section 2.1: segmentation as mitigation for end-of-life software; insurance as transfer; decommissioning as avoidance), SP 800-122 (section 3.2.4 context of use; de-identified, aggregated data), SP 800-128 (change testing and rollback requirements).
- CISA: #StopRansomware Guide (offline, encrypted, tested backups; training and email filtering as prevention); Known Exploited Vulnerabilities Catalog.

## Doubts and unverified points
- The HHS HIPAA Privacy Rule page returned 403, the same as for Q-ccst-cyber-5b. In Q8 the health-information argument therefore rests on SP 800-122 (context of use, and sensitive topics that include addictive products) and on the policy in the exhibit, not on the text of HIPAA.
- Q7 depends on the chapter's split between the four areas: account reviews and patch levels or scan results under information security, and non-repudiation of archived records under information assurance. The CSRC definition of information assurance also covers confidentiality and restoration, so the areas overlap. The findings were chosen to stay away from that overlap, but a reviewer should confirm that t5 (unreviewed scans, missing patches) cannot reasonably be read as computer operations.
- Q2 calls PCI DSS, HIPAA, FERPA and FIPS 199 together "the following" because the stem no longer says "standard" (HIPAA and FERPA are laws). FERPA is not in chapter 42; it is used only as a distractor and its explanation says what it covers.
- The CVSS base scores in the Q10 exhibit are illustrative values with no vector; no answer depends on them.

## Chapter remarks (for FIX-ccst-cyber-course)
- The chapter's risk-response table gives "outsource card processing to a payment provider" as transfer, but also gives "stop storing card numbers" as avoid. A scenario that combines the two would be ambiguous. SP 800-40 r4 gives SaaS or outsourcing as transfer, and decommissioning or uninstalling as avoid. The chapter could say which one applies when outsourcing also removes the stored data.
- SLE, ARO and ALE are still taught without a source (already noted by Q-ccst-cyber-4b). This quiz does not test them.
- The chapter could say, as SP 800-40 r4 section 2.1 does, that compensating controls such as segmentation mitigate the risk of software that will never be patched. Question 6 relies on that point, and the chapter only lists segmentation among the general mitigation strategies.
