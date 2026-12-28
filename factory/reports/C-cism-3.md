# C-cism-3 — course chapters 32, 33, 34, 35 (2026-12-28)

## Output
- Four chapters, English only: `32-classification-control-selection`, `33-awareness-culture`, `34-third-parties-cloud-ai`, `35-assurance-performance`. 17 objectives covered (3.2.1 to 3.5.4).
- `check-cert.ts`: 0 problem in the four chapters. `content:validate --course`: 0 problem.
- `content/cism/questions/` did not exist when I started: no stem to read, and `dups.py` was not run (no question written by this task).

## References to add to `course.yaml` (not edited: not in my task). All opened on 2026-12-28
- 32: https://csrc.nist.gov/pubs/sp/800/53/b/upd1/final, https://csrc.nist.gov/pubs/sp/800/88/r2/final, https://csrc.nist.gov/pubs/sp/800/207/final, https://csrc.nist.gov/pubs/sp/800/40/r4/final
- 33: https://csrc.nist.gov/pubs/sp/800/50/r1/final, https://www.ncsc.gov.uk/collection/cyber-security-culture-principles, https://www.ncsc.gov.uk/guidance/reducing-data-exfiltration-by-malicious-insiders
- 34: https://csrc.nist.gov/pubs/sp/800/161/r1/upd1/final, https://www.ncsc.gov.uk/collection/cloud/understanding-cloud-services/cloud-security-shared-responsibility-model, https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf
- 35: https://csrc.nist.gov/pubs/sp/800/55/v1/final, https://csrc.nist.gov/pubs/sp/800/55/v2/final, https://csrc.nist.gov/pubs/sp/800/115/final, https://csrc.nist.gov/pubs/sp/800/37/r2/final

## How far the sources were read
- Extracts, by search in the text, not whole documents: FIPS 199, SP 800-60 Vol. 1 Rev. 1, 800-53 Rev. 5, 800-53B, 800-88 Rev. 2, 800-207, 800-40 Rev. 4, 800-128, 800-50 Rev. 1, 800-161 Rev. 1, 800-144, 800-55 v1 and v2, 800-115, 800-37 Rev. 2, CSF 2.0, AI RMF 1.0, AI 600-1.
- SP 800-53A: landing page only. It is linked as further reading; the three assessment methods come from SP 800-115.
- NCSC: culture principles (1, 2, 5), phishing, insiders, supply chain principles, shared responsibility, cloud principles, vulnerability management, penetration testing, 10 Steps (training), AI for managers.

## Professional judgement, not backed by one page (for the human reviewer)
- The "situation, best next step" tables are our reasoning from the sources, not quotations. No claim is made about what the exam's owner says.
- 32: retention suspended by legal counsel (litigation hold); mover as the often forgotten case; role of the owner in approving access (NIST leaves the approver to the organization).
- 33: education as a third level beside awareness and training; mandatory leave and job rotation; the four levels of measurement (activity, learning, behavior, outcome).
- 34: tier table; order "recover and verify the data, then delete"; "limit exposure first" when an unapproved cloud service is leaking data; "many cloud incidents come from settings and access rights" (general statement, no figure given).
- 35: table comparing the approaches (red team, internal audit); correction versus corrective action; reporting table by audience.

## Doubts
- SP 800-144 (2011), 800-115 (2008) and 800-128 (2011, updated 2019) are old. Their pages do not mark them withdrawn; only lasting principles were used.
- SP 800-88 Rev. 2 has a planning note of July 2026 pointing to a FAQ, which I did not read. SP 800-53 has a minor release of August 2025; no control number is quoted in the chapters.
- The NIST AI page presents the draft 2.0 (SI RMF), comments until 8 February 2027. Chapter 34 uses version 1.0 only. To be checked again when version 2.0 is final.
- No EU article, deadline or notification period is written.

## Access
- isaca.org never opened. Hosts listed as refused in the brief not tried. Two NCSC addresses that I guessed answered 404 (phishing simulations, choosing a cloud provider) and are not used.
