# QZ-cbrcor-13-risk-analysis: 10 questions, objective 1.6.1

Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `npx tsx factory/check-quiz.ts cbrcor 13-risk-analysis`: 0 problem(s), 0 warning(s). The correct answer is the longest option in 0 of 6 single questions.

## Checks

- Sources: NIST SP 800-30 Rev. 1, IR 8286 Rev. 1 and IR 8286A Rev. 1, all three requested with WebFetch on 2026-12-22 and read as text extracted from the PDF files. No Cisco page was needed: the topic rests on NIST.
- Exhibits of question 8: extracts of SP 800-30 Tables G-5 and I-2 (column and row "very low" omitted), compared with the source. The four levels of risk, the five ALE amounts (question 7) and the pairs of weaknesses (question 9) were calculated by hand.

## Doubts

- Question 6: an adversary who learns that a control exists can give up (deterrence, SP 800-30, Task 2-4), so a control could also change the initiation. The stem excludes this case: the group knows nothing about the internal systems.
- Question 10: IR 8286 Rev. 1, Table 2, presents transfer as a way to reduce a risk to an acceptable level. The question doesn't depend on it: the stem says that the insurance pays part of the publisher's costs, while the damage concerns the customers.
- Question 5: "accept in writing" and "keep monitoring" follow the chapter. IR 8286 Rev. 1 supports the role of the owner and the monitoring of accepted risks, not the written form, which the stem gives as a fact.

## Chapter to complete / correct

- No error found in `13-risk-analysis`: definitions, both matrices and the three orientations agree with SP 800-30 Rev. 1 (https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30r1.pdf).
- `13-risk-analysis`, section `risk-response`, sentence "The risk is within tolerance and the owner agrees in writing": "in writing" is good practice, not a statement of IR 8286 Rev. 1 (https://nvlpubs.nist.gov/nistpubs/ir/2025/NIST.IR.8286r1.pdf). Suggested wording: "The risk is within tolerance and the owner agrees; the register keeps the decision".
- Threat shifting and aggregation remain untaught, as reported in Q-cbrcor-1c. This quiz doesn't test them.
