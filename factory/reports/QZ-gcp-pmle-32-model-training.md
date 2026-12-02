# QZ-gcp-pmle-32-model-training — report

File: `content/gcp-pmle/quizzes/32-model-training.yaml` (10 questions, 8 single / 2 multi, objectives 3.2.1, 3.2.2, 3.2.3 ×2, 3.2.4 ×2, 3.2.5 ×2, 3.2.6 ×2). Check: 0 problem(s), 0 warning(s).

## Verified (pages fetched 2026-12-01)
- Best practices for creating tabular training data: data leakage definition, chronological split with most recent data as test.
- Managed Service for Apache Spark on clusters overview: new name of Dataproc on Compute Engine; existing projects move without redevelopment.
- Numerical data: Normalization (ML Crash Course): normalization avoids the NaN trap and speeds convergence.
- Create a custom container image for training: `local-run` builds and tests the image locally; images in another project must be pullable by the Agent Platform Service Agent of the job's project.
- Prepare supervised fine-tuning data for Gemini models: JSON Lines, `contents` with `user`/`model` roles, optional `systemInstruction`, uploaded to Cloud Storage; start with about 100 examples; no BigQuery source listed (multimodal dataset format is Preview).
- Overview of hyperparameter tuning: metrics through `cloudml-hypertune`, default Bayesian optimization, GRID_SEARCH needs INTEGER/CATEGORICAL/DISCRETE, UNIT_REVERSE_LOG_SCALE spreads values near the top of the range.
- Distributed training: pool 0 primary (replicaCount 1), pool 1 workers, pool 2 parameter servers or Reduction Server, pool 3 evaluators; Reduction Server needs GPU workers with NCCL all-reduce.
- Introduction to tuning: PEFT vs full fine-tuning, SFT for formatting/classification/domain style, preference tuning on chosen/rejected pairs building on SFT, "100 examples or more".

## Doubts and chapter gaps
- Possible error in the mock bank (not edited): the 3.2.3 multi about custom containers for hyperparameter tuning has a correct option "Push the image to an Artifact Registry repository that the training job's identity can read". The doc says the image is pulled by the Agent Platform Service Agent (same project: no setup; other project: grant that service agent). Worth reviewing that option's wording.
- Chapter gap: the troubleshooting table says "grant Artifact Registry Reader" for images that cannot be pulled but does not say which identity; q8 tests the service agent rule from the doc. Suggest naming the Agent Platform Service Agent in the chapter.
- q5 says BigQuery is not a direct source for Gemini supervised tuning: the fetched page lists only JSONL in Cloud Storage (and a Preview multimodal dataset format); I found no BigQuery source, but did not check the tuning API reference.
- Reference title for the tuning overview: H1 "Overview of hyperparameter tuning"; for distributed training the H1 returned was a summary, title used is "Distributed training" as in the bank.
- No chapter or bank file was edited.
