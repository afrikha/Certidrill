# QZ-gcp-pmle-33-training-hardware — report

File: `content/gcp-pmle/quizzes/33-training-hardware.yaml` (10 questions, 8 single / 2 multi, positions 7 and 10). Check: 0 problem(s), 0 warning(s).

Pages fetched (2026-12-01): distributed-training, configure-compute, schedule-jobs-dws, tpu/intro-to-tpu, tpu/bfloat16.

## Chapter vs. current docs
- Chapter `33-training-hardware`: the Dynamic Workload Scheduler page states that a `FLEX_START` job's timeout must be 7 days or less, that `maxWaitDuration` defaults to 1 day (0 = wait indefinitely), that running resources are not preemptible, and that supported GPUs are L4, A100, H100, H200 and B200. The chapter does not mention the 7-day limit; worth adding (quiz Q9 relies on it).
- configure-compute: TPU jobs on serverless training use a single worker pool with one replica (TPU v5e `ct5lp-hightpu-*`, v6e `ct6e-standard-*`, TPU7x `tpu7x-standard-4t`). The chapter does not say so; worth adding (Q10 relies on it).
- configure-compute: P100 GPUs reach end of support on 2026-09-15 (already past); the page text says GPU jobs must use A2, N1 or G2 machine types, while its table also lists A3, A4, A4X and G4: an inconsistency in the source, not in the chapter.
- Reduction Server requirements (NCCL 2.7+, `google-reduction-server` in custom containers, prebuilt TF 2.3+ / PyTorch 1.4+, reducers without GPUs) match the chapter.

## Doubts / unverified
- The launch stage of `FLEX_START` for serverless training was not stated on the fetched page (no Preview label seen). Q3 makes it the correct answer; re-check the stage if a Preview banner appears.
- Q7: the explanation's link between unsupported ops and "failed ports" is a reasonable inference, not a quoted doc statement.
- Q6: the claim "no loss of accuracy" paraphrases the bfloat16 page ("decreases time to convergence without losing accuracy").
- Q9 shares the correct answer (reservation) with bank question `gcppmle-3c-hw-reservation-fixed-date`, but the deciding fact differs (FLEX_START 7-day timeout vs fixed start date).
