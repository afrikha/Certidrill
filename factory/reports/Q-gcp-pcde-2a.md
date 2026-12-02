# Q-gcp-pcde-2a — GCP-PCDE, domain cicd, objectives 2.1.1–2.1.4

## Output
- 56 standalone questions in `content/gcp-pcde/questions/cicd/`, prefix `gcppcde-2a-`, 14 per objective (2.1.1, 2.1.2, 2.1.3, 2.1.4).
- Types: single 45, multi 11 (one "Choose three", others "Choose two"; no scoring NOTE since the blueprint scores multi all_or_nothing).
- Difficulty: 11 easy / 28 medium / 17 hard. Correct positions of single questions: a 12, b 10, c 11, d 12.
- English only, `status: draft`. No prior questions existed in `content/gcp-pcde/questions/`, so there was nothing to de-duplicate against.
- Checks: `CERT=gcp-pcde npx tsx factory/validate.ts --prefix gcppcde-2a-` → 56 files, 0 problem(s); `npm run content:validate -- --cert gcp-pcde --prefix gcppcde-2a-` → 0 problem(s), 0 warning(s).

## Pages fetched (all references point to these)
Cloud Build: create-manage-triggers, GitHub repos (comment control), Pub/Sub triggers, webhook triggers, private pools overview, build step order, provenance. Artifact Registry: cleanup policies, remote repos, virtual repos, Pub/Sub notifications, access control, CMEK. Artifact Analysis container scanning overview. Cloud Deploy: attached cluster targets (anthos-targets), parallel deployment quickstart, automation, custom targets, execution environments, configuration schema reference. Infrastructure Manager overview, Terraform state in Cloud Storage, WIF with deployment pipelines, Cloud Run deploying (cross-project pulls), Config Sync overview.

## Doubts and points not fully verified
1. **Scheduled builds** (`gcppcde-2a-trig-scheduled-nightly`): the URL `build/docs/automating-builds/create-scheduled-triggers` returned the page "Manually build code in source repositories", which only links to "Scheduling builds". The Cloud Scheduler + manual trigger mechanism is consistent with the course chapter but was not read on a dedicated page. The reference is that URL with the title the server returned; replace it with the canonical scheduling page if it differs.
2. **Terraform `gcs` backend locking** (`gcppcde-2a-terraform-remote-state`): the Google page fetched recommends versioning but does not mention locking. Locking support comes from Terraform's own backend documentation, which was not fetched.
3. **Release by digest** (`gcppcde-2a-release-by-digest`): relies on Cloud Run resolving a tag to a digest at deployment (verified on the Cloud Run page). Whether Cloud Deploy/Skaffold itself resolves tags at release render time was not verified; the stem states that the rendered release references `:latest`, to avoid depending on that.
4. **Cloud Deploy verify** (`gcppcde-2a-deploy-verify-tests`): the schema page describes `strategy.standard.verify` as listing verify tasks; the question says "enable verification on the stage and define the test container in the `verify` section of `skaffold.yaml`", which is the Skaffold-based form. Recheck if Cloud Deploy now prefers verify tasks over the Skaffold section.
5. **Automatic scanning**: the scanning page names the "Artifact Analysis API" (and says scanning may need enabling per repository), whereas the course chapter says "Container Scanning API". The questions avoid naming the API. Ask the course owner of chapter 21 to check this.
6. **Connect gateway roles**: the anthos-targets page does not name the IAM roles. `gcppcde-2a-hybrid-gateway-exec-sa` therefore says "the IAM roles needed to use Connect gateway" and "Kubernetes RBAC", without role IDs.
7. **WIF**: the IAM page recommends direct resource access over impersonation and the immutable `repository_id` claim over `repository`. `gcppcde-2a-github-actions-wif` follows that wording.
8. Some references only partly cover their question: the immutable-tags question cites the cleanup policy page, and the Config Connector question cites the Config Sync overview. No dedicated page was fetched because of the fetch budget.
