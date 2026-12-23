# QZ-sdsi-35-rmf-safe — end-of-chapter quiz (2026-12-23)

`content/sdsi/quizzes/35-rmf-safe.yaml`: 10 questions (6 single, 2 multi, 1 dragdrop, 1 ordering). Objectives: 3.4.2 = 6, 3.4.3 = 4. The right answer is the longest option (ties included) in 2 of 6 `single` questions. Check: 0 problem, 0 warning.

## Sources

NIST SP 800-37 Rev. 2, downloaded with `curl` and searched for the points used, not read in full; Cisco SAFE Overview Guide with one WebFetch, alone in its message (extracts only). No access was refused.

Compared with the mock-exam stems of the same objectives and with the quizzes 11 to 24 present at the time (beginning of their stems). Microsoft Learn pages, where read, carry a pointer to an index for language models: not used. No other text addressed to an AI was noticed.

## Doubts

- 06: SP 800-37 says that the assessment reports of common controls are made available to the owners of the systems that inherit them. Examining the risk of each system is the consequence drawn by the question.
- 07: the match follows the four parts of the attack surface in the guide; the threats are ours. The stem asks which part is concerned first.
- 08: listing the threats before the functions is the wording of the guide (capabilities answer threats, risks and policy), not a numbered list of Cisco. The cost isn't offered as a step, because it belongs to the design phase together with the products.
- 10: the new authorization after a change of hosting is a rule of the stem, because it isn't automatic in SP 800-37.
- No question opposes the RMF to SAFE or asks for the group of a capability.

## Chapter to complete / correct

Chapter `35-rmf-safe`:

- Nothing wrong found.
- Section "Design decisions hidden in the steps", after "a weakness in a common control reaches every system that inherits it.": add that the assessment results of a common control go to the owners of these systems. Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-37r2.pdf (Appendix F and roles of the common control provider).

No error found in the mock-exam questions of these objectives (stems and answers read, not the whole files).
