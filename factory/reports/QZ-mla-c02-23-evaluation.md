# QZ-mla-c02-23-evaluation (2026-12-28)

10 questions: 7 single, 3 multi (positions 5, 8, 10). One question for each objective from 2.3.1 to 2.3.10. `check-quiz.ts`: 0 problems, 0 warnings. References read with WebFetch on docs.aws.amazon.com; no site refused access. No decision is shared with the quiz of chapter 22.

## Not verified on an AWS page (general ML knowledge)
- 01: behavior of BERTScore and cosine similarity on numbers that differ by one digit.
- 03: effect of an unscaled feature on convergence. The AWS page covers only scaling and leakage.
- 05: blind and randomized comparison, agreement between raters. The AWS page covers the work team and the instructions.
- 07: the decision not to retrain when labeled quality is stable (chapter 23). The AWS page covers PSI, delayed labels and quality metrics.
- 08: preference of judge models for long answers, calibration on human ratings (chapter 23).
- 09: cost calculation on invented figures given in the stem.
- 10: cause deduced from the scores and from the maximum of 3 chunks.

## Doubts
- 01: the only AWS page found that defines exact match is the FMEval page of SageMaker Clarify, a feature closed to new customers. It is cited for the definition only.
- 04: SageMaker Clarify is a wrong option because the company is a new customer. The question must change if AWS reopens it.
- 05: Amazon Bedrock human evaluation has no closure notice, but its work teams depend on Ground Truth. The question names no service.
- 06: the data capture page carries the Model Monitor closure notice and states that data capture works without Model Monitor. The shadow test page documents capture for both variants.

## Closest mock-exam questions (different decision)
- 06 / `2c-shadow-no-user-impact` (latency and errors only) and `2b-drift-delayed-labels`; 08 / `2c-judge-model-bias` (order and family) and `2c-custom-judge-metric`; 10 / `2c-retrieve-only-metrics` (choice of the metrics).

## Errors found in the chapter or the mock exam
- None.
