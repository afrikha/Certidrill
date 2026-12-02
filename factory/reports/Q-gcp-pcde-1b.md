# Q-gcp-pcde-1b — questions, GCP-PCDE, domain foundations (2026-12-01)

## Output
41 standalone questions in `content/gcp-pcde/questions/foundations/gcppcde-1b-*.yaml`, English only, `status: draft`.
- Per objective: 1.2.3 ×5, 1.2.4 ×5, 1.3.1 ×5, 1.3.2 ×5, 1.3.3 ×5, 1.3.4 ×4, 1.3.5 ×4, 1.4.1 ×4, 1.4.2 ×4.
- Types: single 33, multi 8 ("Choose two.", 5 options; no scoring NOTE because the blueprint scores multi all-or-nothing).
- Difficulty: 8 easy / 21 medium / 12 hard. Single answers spread a/b/c/d = 8/8/9/8.
- Checks: `CERT=gcp-pcde npx tsx factory/validate.ts --prefix gcppcde-1b-` → 41 files, 0 problem(s). `npm run content:validate -- --cert gcp-pcde --prefix gcppcde-1b-` → 0 problem(s), 1 warning (see below).
- No existing gcp-pcde question stems existed when the batch was written; overlap risk remains with the 2.1.x batches (Artifact Registry, Cloud Build, Cloud Deploy). This batch avoided the decisions that chapter 21 assigns to 2.1.x (trigger filters, approvals, remote repositories for rate limits, immutable tags, attached-cluster targets).

## Pages fetched (all references come from these)
Provisioned Throughput overview, Use Provisioned Throughput, Purchase Provisioned Throughput; Cloud Build config schema, user-managed service accounts, step order, secrets, private pools; Cloud Deploy using Skaffold, config schema reference, roll back a target; Artifact Registry virtual repositories, CMEK, Helm quickstart, cleanup policies, access control; ADC; Cloud Run jobs on a schedule, rollouts/traffic migration; Workflows overview; Cloud Storage retry strategy; WIF with deployment pipelines; GKE cluster multi-tenancy; Parameter Manager overview; Organization Policy overview; Config Sync overview; Migrate from Policy Controller; Argo CD automated sync; Flux core concepts; DORA trunk-based development.

## Doubts
- **Reference warning**: `gcppcde-1b-trunk-based-development` cites `dora.dev` (the old cloud.google.com/architecture/devops page now redirects to a generic index). Not on the allowed-host list → `content:validate` warning. Add `dora.dev` to the allowed hosts or replace the reference.
- **Purchase Provisioned Throughput title**: the fetched part of the page showed "Purchase Provisioned Throughput"; I used the full form "… | Gemini Enterprise Agent Platform | Google Cloud Documentation" like its sibling pages. Check.
- **Provisioned Throughput monitoring**: the Use page labels the `aiplatform.googleapis.com/PublisherModel` monitoring resource as public Preview, so no question uses the PT metrics or recommended alerts as a correct answer (chapter 12 presents them without that caveat).
- **Private pools (cb-private-pool-egress)**: the fetched comparison table didn't render its check marks; the claims "private pools support VPC Service Controls and can disable public egress, the default pool can't" are from my knowledge of Cloud Build docs, consistent with chapter 13.
- **Facts not confirmed on a fetched page but used in explanations**: Cloud Run functions' maximum request timeout being far below two days (script-workflows-orchestration); impersonation requiring Service Account Token Creator (script-local-impersonation); `gcloud config set auth/impersonate_service_account` not affecting ADC; `waitFor` + `/workspace` behaviour of `/tmp` between steps; RepoSync reconciler limited by a RoleBinding (Config Sync overview page only states delegated namespace management); `constraints/compute.vmExternalIpAccess`; `roles/billing.admin` not containing PT order permissions; Cloud Deploy `releases abandon` semantics; PodSecurityPolicy removed in Kubernetes 1.25.
- **Role names**: options cite role IDs only for Agent Platform roles (`roles/aiplatform.*`) to avoid display names that may have changed with the Gemini Enterprise Agent Platform rename.
- **Skaffold notice**: the Cloud Deploy docs say Skaffold leaves gcloud CLI releases after January 15, 2027; questions don't depend on it but 1.3.2 questions may need review then.
