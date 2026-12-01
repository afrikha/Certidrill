# QZ-gcp-pcse-33-ai-workloads — report

File: `content/gcp-pcse/quizzes/33-ai-workloads.yaml` (10 questions, 8 single / 2 multi; objectives 3.3.1, 3.3.2, 3.3.3 all tested). Check: `npx tsx factory/check-quiz.ts gcp-pcse 33-ai-workloads` → 0 problem(s), 0 warning(s).

Facts verified on docs.cloud.google.com (2026-12-01): Model Armor overview (stateless unless logging, confidence levels, PSC endpoint required for regional endpoints from a VPC to avoid certificate errors with Private Google Access or VPC SC); Agent Platform IAM roles (Viewer/User/Administrator titles and descriptions); VPC Service Controls with Agent Platform (models cannot leave the perimeter, public access blocked, endpoints created after joining the perimeter, request-response logging unavailable, Model Garden one-click public dedicated endpoints unsupported → private endpoint); Security controls for Generative AI ("not supported for preview models"); zero data retention (durable cache not CMEK, Grounding with Google Search logs 3 days, cannot be disabled); VM Manager Patch; trusted image policies; Shielded VM and `compute.requireShieldedVm`.

Doubts / chapter issues:
- The Agent Platform Viewer role includes `aiplatform.endpoints.explain` (per the IAM page), so it is not strictly "read-only" for endpoints as the chapter's role table says; Q2 avoids claiming viewers cannot run any inference.
- `compute.trustedImageProjects` does not restrict custom images created in the local project (documented limitation); Q6's stem rules out public images, which the constraint does cover. The chapter could mention this limitation.
- Q6 assumes the golden images support Shielded VM (UEFI); not stated in the stem, but `requireShieldedVm` would otherwise block VM creation rather than weaken the answer.
- Q8: the VPC SC page says to "use a private endpoint instead" for Model Garden; it does not detail which private endpoint type one-click deployment offers, so the option stays generic.
- Chapter lists Model Armor integrations "Agent Gateway" and "Google Cloud networking services"; the Model Armor overview fetched did not show launch stages for integrations; not used in the quiz.
- The security controls page fetch did not expose per-model checkmarks; the chapter claim "RAG Engine supports VPC Service Controls only" was not verified and not used.
