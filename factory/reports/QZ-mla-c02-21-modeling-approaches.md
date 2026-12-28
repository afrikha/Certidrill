# QZ-mla-c02-21-modeling-approaches — report (2026-12-28)

`content/mla-c02/quizzes/21-modeling-approaches.yaml`: 10 questions (6 single, 4 multi), difficulty 1, 1, 2, 2, 2, then 3. Objectives: 2.1.1 to 2.1.5 and 2.1.7 once each, 2.1.6 and 2.1.8 twice. `check-quiz.ts`: 0 problem, 0 warning. No decision is shared with the quiz of chapter 13.

## Sources
- Every cited page was read with WebFetch on 2026-12-28. No site refused access.

## Not verified on an AWS page (general ML knowledge)
- Question 6: a long prompt instead of RAG for a small, stable corpus. AWS documents the caching of a reused document, not this comparison. No question depends on a cache lifetime or price.
- Question 7: the accuracy of the custom classifier is unknown, so the stem says "MOST likely". The figures (81%, 92%) are invented.
- Question 8: path of a shallow tree as an explanation; generated reasoning isn't the real rule. The AWS pages only say that simple models are easier to interpret.
- Question 9: the pages read name direct preference optimization without describing its data (chosen and rejected answers). The chapter and `2b-cust-dpo-preferences` say the same.
- Question 10: models, prices and ranks are invented and given in the stem.

## Partial overlaps with the mock exam, accepted
- Question 9 reviews six pairs of data and technique; the bank tests most of these techniques one at a time.
- Question 10 uses the "global profile leaves the EU" fact of `2a-fm-eu-geographic` as one filter among four.

## Not used
- JumpStart solution templates (named by 2.1.3): only in Studio Classic, closed to onboarding.
- Citations with `RetrieveAndGenerate`, global profiles for cost, Bedrock Data Automation, topic algorithms: already in the bank.

## Chapter to complete
- Section `ai-services`, "Comprehend topic modeling and event detection": AWS also closed **prompt safety classification** to new customers, and names Bedrock models (topics, events) and Guardrails (prompt safety) as replacements. https://docs.aws.amazon.com/comprehend/latest/dg/comprehend-availability-change.html
- No sentence was found wrong.
