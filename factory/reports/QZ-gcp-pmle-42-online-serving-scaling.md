# QZ-gcp-pmle-42-online-serving-scaling — report

Quiz: `content/gcp-pmle/quizzes/42-online-serving-scaling.yaml` (10 questions, 8 single + 2 multi, objectives 4.2.1–4.2.5). Check: 0 problem(s), 0 warning(s).

The mock bank already has 60 questions on 4.2.x. The quiz tests other decisions: Bigtable online store node autoscaling, G2 fixed GPU count, the 30,000 QPM shared-endpoint quota, vLLM `max_model_len` / KV cache, the GPU + CPU "higher of the two" rule capped by `maxReplicaCount`, shared public + PSC as the two endpoints with VPC-SC + traffic split + request-response logging, HA with at least two VMs, vLLM continuous batching + tensor parallelism.

## Pages fetched (2026-12-01)
- Configure compute resources for inference (one GPU type per deployed model; A2/G2 have a fixed GPU count; GPUs only with TF SavedModel or custom GPU container, not for scikit-learn/XGBoost; at least two nodes recommended for HA; coscheduling/MIG samples are labeled Preview).
- Scale inference nodes by using autoscaling (60% CPU and GPU targets; the higher of CPU/GPU is used; 15 s / 5 min; ceil formula; quota reserved on `maxReplicaCount`; scale to zero and DCGM / vLLM / Pub/Sub metrics are Preview).
- Choose an endpoint type (comparison table, including request-response logging: not on PSA endpoints).
- Create an online store instance (Bigtable autoscaling min/max node count + CPU target; Optimized online serving deprecated, sunset 2027-02-17; the serving type can't be changed after creation).
- Serve historical feature values; vLLM serving for text-only and multimodal language models on Cloud GPUs (continuous batching, PagedAttention, tensor parallel size = GPUs per VM; for KV cache errors, raise `gpu_memory_utilization` or lower `max_model_len`).

## Doubts / unverified
- G2 machine-to-GPU counts (`g2-standard-8` = 1 L4, `g2-standard-24` = 2 L4) and "L4 is G2-only" (Q3) come from Compute Engine knowledge, not from a page fetched in this run. `c3-standard-22` exists (Q9), also not re-fetched.
- Q5: the page gives `max_model_len` default 4096 and the fix advice; the "32,768 tokens fails on one L4 for an 8B model" premise is a plausible scenario, not a documented figure.

## Chapter vs current docs
- The chapter (section serving-hardware) lists coscheduling and MIG as rules without a stage; on the compute page the coscheduling/MIG samples are labeled **Preview** (MIG not in gcloud; the SDK sample supports only `a3-highgpu-8g`). The chapter should flag it as Preview. Also coscheduled replicas don't support deployment resource pools.
- The endpoint table in the chapter has no "request-response logging" row; the docs say PSA private endpoints don't support it (the bank question `gcppmle-4b-ep-private-logging` relies on it). Worth adding.
- The docs table says AutoML models (not only "AutoML models with explanations") are supported only on shared public endpoints; the chapter's wording is narrower.
- The docs mention A4X needs a minimum of 18 replicas and has no SLA; not in the chapter (minor).
