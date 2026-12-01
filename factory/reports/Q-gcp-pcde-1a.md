# Q-gcp-pcde-1a — questions GCP-PCDE, domain `foundations`, objectives 1.1.1–1.1.6, 1.2.1–1.2.2

40 files `content/gcp-pcde/questions/foundations/gcppcde-1a-*.yaml`, all `draft`, English only (`{ en: … }`).
Checks: `CERT=gcp-pcde npx tsx factory/validate.ts --prefix gcppcde-1a-` → `40 files, 0 problem(s)`; `npm run content:validate -- --cert gcp-pcde --prefix gcppcde-1a-` → 0 problem(s), 0 warning(s).

- 5 questions per objective. Types: single 32, multi 8 (one per objective, all "Choose two.", 5 options, no scoring NOTE because the blueprint scores multi all or nothing).
- Difficulty: 8 easy, 20 medium, 12 hard. Single answers: a 8, b 8, c 8, d 8.
- No existing gcp-pcde questions to compare against (the folder was empty); the course chapter 11-resource-hierarchy was read so the questions agree with it.

## Sources fetched (2026-12-01, docs.cloud.google.com)

Shared VPC; Configure clusters with Shared VPC (GKE); NCC overview; Private Service Connect; aggregated sinks; metrics scopes overview; log views; Regionalize your logs; Logging default settings; Restrict resource locations; security baseline constraints (secure-by-default); Deny policies; Roles overview (custom roles); Test organization policies (dry run); service account best practices; service account impersonation; WIF with deployment pipelines; Assured Workloads overview; Infrastructure Manager overview and service account configuration; Config Connector overview and managing/deleting resources; Config Sync overview; Application Design Center overview; Helm charts in Artifact Registry; Terraform blueprints; Terraform best practices (general style, root modules, operations, security).

## Doubts and points for review

- **Course error found (not my file):** `content/gcp-pcde/course/chapters/11-resource-hierarchy.en.md` shows a `dryRunSpec` example with `compute.vmExternalIpAccess`. The dry-run page says dry run supports only custom constraints, managed constraints and four legacy constraints (restrict service usage, endpoint usage, TLS versions, TLS cipher suites); any other constraint returns an error. The example should use a managed or custom constraint. My dry-run question (gcppcde-1a-org-policy-dry-run) uses a custom constraint.
- Application Design Center overview shows Pre-GA terms (security validation feature): ADC was not used as an answer or distractor.
- App Hub: the folder-level boundary is "recommended", the host project model "Legacy", the single-project boundary Preview. gcppcde-1a-app-hub-app-enabled-folder relies on this.
- Not verified on a fetched page (stable knowledge, check): `cloudresourcemanager.googleapis.com/projects.delete` is in the deny-policy supported permissions list (gcppcde-1a-deny-project-deletion); VPC peering and NCC route exchange fail with overlapping ranges while PSC endpoints don't care (gcppcde-1a-psc-overlapping-consumers); log-based metrics are not retroactive (distractor in gcppcde-1a-metrics-scope-central); a VM's access scopes are a legacy mechanism (distractor in gcppcde-1a-dedicated-runtime-sa); europe-west3 supports Logging CMEK (gcppcde-1a-logging-cmek-location); CMEK in the Logging default settings also covers the new `_Required` bucket.
- The aggregated sinks page says to grant the writer identity "Logs Writer plus a destination-specific role" (Logs Bucket Writer for buckets); the course and gcppcde-1a-aggregated-sink-central-bucket mention only Logs Bucket Writer. Check whether Logs Writer is really needed for a bucket destination.
- Reference title "NCC overview" is what the fetch tool returned as H1; it may be "Network Connectivity Center overview" on the page.
- Deployment Manager end of support (2026-03-31) is taken from the profile, used in two distractor explanations.
