# QZ-gcp-cdl-42-infrastructure — report

File: `content/gcp-cdl/quizzes/42-infrastructure.yaml` (10 questions, en + fr). `npx tsx factory/check-quiz.ts gcp-cdl 42-infrastructure` → 0 problem(s), 0 warning(s).

Objectives: 4.2.1 (q1, q6), 4.2.2 (q3, q8), 4.2.3 (q2, q7), 4.2.4 (q5, q10), 4.2.5 (q4, q9). Multi at 6, 8, 9, 10.

## Facts checked (docs fetched 2026-12-01)
- Machine families: accelerator-optimized = GPU/TPU for ML training and inference (Machine families resource and comparison guide).
- Cloud Run worker pools: GA on 2026-04-14 (Cloud Run release notes); no public endpoint, non-request work (Deployment options and resource model).
- GKE pricing: Autopilot general-purpose Pods billed on their resource requests; Standard billed for the nodes until deleted.
- GKE attached clusters: EKS, AKS and other CNCF-conformant clusters, including clusters already in production; Config Sync and Policy Controller.
- AlloyDB Omni: self-managed; private data centers, any public cloud, laptop, Kubernetes. BigQuery Omni: S3 and Azure Blob Storage, processing in the AWS/Azure region.

## Chapter issues (42-infrastructure.en/.fr)
- The machine family table omits the **network-optimized** family, now listed by Compute Engine (high network bandwidth workloads).
- Cloud Run table lists "Cloud Run functions" as a Cloud Run resource; the resource model page says a function is not a separate resource type: it is a source deployment that creates a Cloud Run service.
- GKE table: "Autopilot: you pay for the resources your Pods request" is true for general-purpose Pods only; Pods that select specific hardware (machine series, accelerators, compute classes) use node-based billing plus a management premium. Fine at CDL level, but could get a one-line nuance.
- Worker pools: chapter says "always-on"; CPU autoscaling for worker pools is in Preview since 2026-11-18 (not GA, no change needed).

## Doubts
- q2 (portability of GKE): the GKE overview states that GKE is a managed implementation of open-source Kubernetes; it doesn't use the word "portable". The portability claim follows from that and from the chapter.
- q8 is tagged 4.2.2 (operational efficiency: what stays with the customer on managed services); it borders on 5.1.2 shared responsibility.
