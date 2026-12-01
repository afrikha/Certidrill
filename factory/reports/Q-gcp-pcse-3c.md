# Q-gcp-pcse-3c — report

33 questions in `content/gcp-pcse/questions/data/` (`gcppcse-3c-*`): 3.3.1 = 11, 3.3.2 = 11, 3.3.3 = 11. Types: single 26, multi 7. Difficulty: 7 easy / 16 medium / 10 hard. `CERT=gcp-pcse npx tsx factory/validate.ts --prefix gcppcse-3c-` and `npm run content:validate -- --cert gcp-pcse --prefix gcppcse-3c-`: 0 problem(s). No questions on these objectives existed yet, so there was nothing to deduplicate against; the 2b VPC SC exfiltration question is not repeated.

## Facts checked (WebFetch, 2026-11-30 / 12-01)

Model Armor overview, floor settings, Agent Platform integration and IAM roles; Agent Platform VPC Service Controls, custom service account, IAM access control, CMEK, audit logging, zero data retention, Model Garden access control (`vertexai.allowedModels`), PSC interface for training, PSC interfaces, dedicated PSC private endpoints, custom training containers; SCC AI Protection; Confidential VM supported configurations; SDP discovery and de-identification; Cloud Storage Object Versioning and audit logging; Private Google Access; Workload Identity Federation for GKE.

## Doubts

- **Reference URLs.** The pages I cite use the old `docs.cloud.google.com/vertex-ai/...` paths, which still serve the pages (titles show "Gemini Enterprise Agent Platform"). The sidebar now links some of them under `docs.cloud.google.com/gemini-enterprise-agent-platform/...`. If the old paths stop resolving, the references will need updating.
- **`gcppcse-3c-ai-deploy-export-separate` (hard).** This question is based on the IAM page's warning that `aiplatform.endpoints.deploy` "might allow" exporting other models of the project, and on its advice to use separate projects. The explanation of distractor b (a deny on `aiplatform.models.export` is not enough) follows from that warning. The page does not describe the exact mechanism.
- **`gcppcse-3c-train-image-pull`.** The docs say to grant "the Agent Platform Service Agent" permission to pull from another project but do not name a role. The answer uses Artifact Registry Reader on the repository.
- **`gcppcse-3c-ai-armor-floor-folder`.** Project floor settings can override inherited folder settings. The stem therefore states that only the security team holds the Model Armor Floor Setting Admin role.
- **`gcppcse-3c-agent-armor-documents`.** The Model Armor overview says the API accepts documents (token pricing for text, images and documents). The integration page says file uploads are not screened through Agent Platform.
- **Confidential GPU (`train-confidential-gpu`).** The supported-configurations page gives no launch stage. I treated `a3-highgpu-1g` with Intel TDX and H100 as available, because the page lists it with zones (us-central1-a among them).
- Agents IAM roles (`roles/aiplatform.agents*`) are Beta, and several SCC AI Protection detectors are Preview, so I did not use them as answers.
