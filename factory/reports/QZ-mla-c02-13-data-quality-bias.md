# QZ-mla-c02-13-data-quality-bias — report (2026-12-28)

`content/mla-c02/quizzes/13-data-quality-bias.yaml`: 10 questions (7 single, 3 multi), difficulty 1, 1, 2, 2, 2, then 3. Objectives: 1.3.1 ×2, 1.3.2, 1.3.3 ×2, 1.3.4, 1.3.5, 1.3.6, 1.3.7 ×2. `check-quiz.ts`: 0 problem, 0 warning.

## Sources
- Every cited page was read with WebFetch on 2026-12-28. No site refused access.
- The CI and DPL pages carry the closure notice of SageMaker Clarify, and the private workforce page belongs to Ground Truth (closed to new customers). They are cited for the formula or the principle; neither service is an answer.

## Not verified on an AWS page (general ML knowledge)
- Question 5: the bounds Q1 - 1.5 × IQR and Q3 + 1.5 × IQR. The DataBrew page names the IQR strategy and shows a threshold of 1.5, without the formula.
- Question 7: contradictory pairs as the cause of varying answers. The Bedrock page covers the format only.
- Question 8: clustering of embeddings to find dense and sparse situations. The Titan page documents similarity search, not this use.
- Question 10: split by customer, resampling of the training set only, median from the training set, missing indicator. The Machine Learning Lens page confirms only the removal of duplicates before the split.
- Question 4: the Data Wrangler page describes the splits; the effect on a rare branch is a deduction.

## Partial overlaps with the mock exam, accepted
- Question 10 combines points that the bank tests one at a time (`1d-bias-split-by-patient`, `1d-imbalance-smote-after-split`, `1d-clean-missing-indicator`). The decision here is the order of a whole preparation.
- Question 9 uses CI and DPL like `1d-metric-ci-value` and `1d-metric-dpl-parity`, but asks what an addition of records changes.

## Chapter
- Section `class-imbalance`, "SMOTE | Numeric tables": the Data Wrangler page says that its SMOTE also accepts non-numeric columns (it copies their value from one of the two real rows; distances use numeric features only). To complete. https://docs.aws.amazon.com/sagemaker/latest/dg/canvas-transform.html
- No sentence was found wrong. The doubt on Glue dynamic rules (report Q-mla-c02-1c) isn't used by any question.

## Incident: shared temporary folder
- Before creating its own folder, this task wrote `show.py`, `l13` and `l21` at the root of the session scratchpad. **`show.py` already existed there (created 2026-12-22 by another task) and was overwritten; its original content is lost.** The three files were then moved to this task's folder, so `show.py` is no longer at the root. `l13` and `l21` were new.
