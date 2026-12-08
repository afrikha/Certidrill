# QZ-ccna-cyber-52-incident-response-plan — report

Quiz: `content/ccna-cyber/quizzes/52-incident-response-plan.yaml`, 10 questions (`ccnacyber-qz-52-01` to `-10`), English only.
Check: `npx tsx factory/check-quiz.ts ccna-cyber 52-incident-response-plan` → 0 problem(s), 0 warning(s) (run before and after the candidate reread).

## Layout

| # | Obj. | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 5.2.1 | 1 | single | Definition of a computer security incident (vs event, adverse event) |
| 2 | 5.3.1 | 1 | multi (2 of 5) | The two backward loops of the life cycle |
| 3 | 5.2.1 | 2 | single | Coordinating team model (advice without authority) |
| 4 | 5.3.1 | 2 | single | Vendor bulletin on spreading malware = imminent threat, so an incident |
| 5 | 5.3.1 | 2 | single | Documentation and evidence gathering start as soon as an incident is believed (step 1.4) |
| 6 | 5.2.1 | 3 | single + exhibit | Draft plan missing the maturity roadmap; policy elements as distractors |
| 7 | 5.2.1 | 3 | dragdrop | Outside parties: software vendor, owners of attacking addresses, affected external parties, other IR teams |
| 8 | 5.2.1 | 3 | ordering (5 of 7) | Policy → plan (approval) → SOPs → test/distribute/train → annual review |
| 9 | 5.3.1 | 3 | dragdrop + exhibit | Prioritization categories: Low / Proprietary breach / Supplemented |
| 10 | 5.3.1 | 3 | multi (2 of 5) + exhibit | Restore from a backup taken after the compromise; lessons learned skipped for a major incident |

Mock-exam questions of 5.2.1 and 5.3.1 (and the 5.4.x ones nearby) were read first; none of the quiz decisions repeats one (the mocks test distributed teams, incident lead, ISP for DDoS, Medium/Extended/Privacy breach categories, evidence before cleanup, the eradication loop, lessons learned timing, recovery actions).

## Sources

All facts come from NIST SP 800-61 Rev. 2, *Computer Security Incident Handling Guide* (https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf), fetched this session; the text extracted from the fetched PDF is identical to the copy already in the shared scratchpad. Sections used: 2.1 (definitions and footnote 1 on imminent threat), 2.3.1–2.3.3 (policy, plan, procedures), 2.3.4.4 (other outside parties), 2.4.1 (team models), 3 (life cycle), 3.2.5, 3.2.6 (Tables 3-2 to 3-4), 3.3.4, 3.4.1, 3.5 (Table 3-5). The PDF carries NIST's "withdrawn, superseded by Rev. 3" cover page; the questions all name Rev. 2, and no answer depends on a difference with Rev. 3.

## Doubts

- Q4: classifying a vendor bulletin as an incident relies on the guide's own footnote example for "imminent threat of violation". Some candidates may think of it as a precursor; precursor is not an option, and the chapter teaches this example.
- Q8: "review" is placed last on the assumption that the first annual review of the plan comes after the procedures are written, tested and taught. The guide says the plan is reviewed at least annually after approval, without dating the SOP work; the option says "first annual review" to make the order clear.
- Q9: Table 3-3 says that information impact categories other than None are not mutually exclusive; the exhibit rules out Integrity loss (hashes unchanged) and Privacy breach (no personal data) explicitly, so only Proprietary breach applies.
- Q10: Rev. 2 does not define "major incident"; the stem states that the incident was rated major.

## Chapter remarks (not edited)

- Section "Applying the process to an event": the functional impact of one nurse's workstation is rated Low. By Table 3-2, Low means efficiency lost while all critical services are still provided; with one workstation down this is defensible, but None is also arguable. No quiz question depends on it.
- No error found elsewhere in the chapter against Rev. 2; no mock-exam question found wrong.
