# QZ-cism-21-risk-context-threats (2026-12-28)

- 10 `single` questions, difficulty 1,1,2,2,2,3,3,3,3,3. Objectives: 2.1.1 (04, 06, 10), 2.1.2 (02, 05), 2.1.3 (01, 07, 09), 2.1.4 (03, 08). Keys b a c d c b a d b a. `check-quiz.ts`: 0 problem, 0 warning.
- No question on "the condition is met, so act" or on "read the delegation and name the decider". 09 uses a rule (second independent source), but the decision is about the origin of the information. 03 asks whose consent is missing.
- Compared by TF-IDF with the bank and the quizzes already written: highest similarity 0.25 (03 with `cism-3c-move-to-online-hr-service`, a different decision).
- No blind review was run: only the author reread the options without the stems. Most likely to be guessed: 03 and 07.
- Stems over 70 words: 06, 08, 09, 10 (lists of facts, like some mock-exam questions).

## Sources
Opened on csrc.nist.gov / nvlpubs.nist.gov: SP 800-30 Rev. 1, SP 800-115, SP 800-150, FIPS 199, IR 8286A Rev. 1, IR 8286C Rev. 1, CSF 2.0 (extracts, by search). WebFetch was used for the pages of SP 800-30, 800-115, 800-150 and IR 8286C; the others and the PDF files were read with curl. No access refused. isaca.org not opened.

## Doubts for the human reviewer
- 05: grouping assets that have the same rating is our reasoning; IR 8286A only supports the point that the types of data weigh on value.
- 07: capability, intent and targeting come from SP 800-30; the port's rating is an invented case.
- 08: "look first where the same installer worked" is our reasoning from root cause analysis (SP 800-115).
- 09: a commercial source counts as independent because it reports its own observations. SP 800-150 supports confirmation by independent sources, not this case.
- 04 uses risk capacity as in the chapter and IR 8286C.

No error found in the chapter or in the mock-exam questions of these objectives.
