# QZ-mla-c02-22-training-customization (2026-12-28)

10 questions: 7 single, 3 multi (positions 5, 7, 10). Objectives 2.2.1 to 2.2.9 covered, 2.2.3 twice (3 and 8). `check-quiz.ts`: 0 problems, 0 warnings. References read with WebFetch on docs.aws.amazon.com; no site refused access.

## Not verified on an AWS page (general ML knowledge)
- 04: bagging of shallow trees keeps the bias. AWS only describes boosting.
- 05: which direction of each XGBoost hyperparameter overfits is documented; the effect on this dataset is an inference.
- 07: LoRA lowers the risk of forgetting because the base weights stay frozen (chapter 22). The FFT page only says that small datasets risk catastrophic forgetting with full fine-tuning.
- 09: the 512-token limit and the silent cut (`truncate` = `END` by default) are documented for Cohere Embed v3. The stem names no model. The gap left by a 20% overlap (tokens 512 to 800) is a calculation.
- 10: reading of the loss curves, effect of a higher rank and a lower dropout (chapter 22). The JumpStart page describes `lora_r` with the same words as `lora_alpha` ("scaling factor"), which is inaccurate for the rank.

## Doubts
- 01: AWS pages show `ModelTrainer` without naming "version 3" of the SDK; the version comes from the chapter.
- 06: the question rests on documented HyperPod functions with Slurm. The four-month duration and the need for node access exclude training jobs.
- 08: `TRANSFER_LEARNING` would also run technically. The requirement to read the best job across both tuning jobs (`OverallBestTrainingJob`) excludes it.

## Closest mock-exam questions (different decision)
- 08 / `2b-amt-warm-start-new-data` (there: new data, `TRANSFER_LEARNING`); 07 / `2b-fit-forgetting-data-mixing` and `2b-fit-forgetting-model-merge`; 03 / the other `2b-amt-*` questions, none of which has grid search as the answer.

## Errors found in the chapter or the mock exam
- None. `AGENTS.md`, imported by `CLAUDE.md`, was not found at the repository root.
