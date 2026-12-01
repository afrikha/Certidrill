# QZ-gcp-pcde-12-infrastructure-as-code — report

File: `content/gcp-pcde/quizzes/12-infrastructure-as-code.yaml` (10 questions, 8 single + 2 multi, English only). Check: `npx tsx factory/check-quiz.ts gcp-pcde 12-infrastructure-as-code` → 0 problem(s), 0 warning(s).

Objectives: 1.2.1 (q1, q5, q10), 1.2.2 (q3, q6, q9), 1.2.3 (q4, q8), 1.2.4 (q2, q7). None reuses a decision of the 20 mock-exam questions of 1.2.x (bank already covers Infrastructure Manager, Config Connector + GitOps/abandon, Helm in Artifact Registry, CFT project factory, provider pinning, remote state, env directories, terraform vet, ADC, local impersonation, retries/pagination, Cloud Run job, Workflows, PT reserve/dedicated/shared/increase/role).

## Facts verified (pages fetched 2026-12-01)

- Config Connector overview (CRDs + controllers, install options).
- Use Provisioned Throughput (Gemini Enterprise Agent Platform): default spillover as on-demand; `dedicated` → 429 above the order; `shared` bypasses; `request_type` dedicated/spillover/shared; alerts at limit, 80 %, 90 %; orders are "for a specific project, Google model, and region".
- terraform-provider-google docs: `_policy` authoritative, `_binding` authoritative per role, `_member` non-authoritative.
- Eventarc Standard: Cloud Audit Logs events to Cloud Run / Cloud Run functions / Workflows; Eventarc GA.
- Application Design Center overview: spaces, templates, catalogs (default and shared), application drafts.
- Import into Terraform state: `import` blocks (Terraform ≥ 1.5) previewed in plan, executed in apply; `gcloud beta resource-config bulk-export` is Pre-GA.
- Compute Engine API requests and responses: request complete only when the operation is DONE; `wait`/`get`; check `error`.
- Cloud Storage retry strategy: idempotency, exponential backoff with jitter.
- Best practices for root modules: ≤ 100 resources per state, directory per application/shared service, default workspace only, share outputs through remote state.
- Config Sync: Git, OCI or Helm as source; Sync Helm charts from Artifact Registry: `sourceType: helm`, `oci://REGION-docker.pkg.dev/...`, `auth: k8sserviceaccount`, Artifact Registry Reader to the reconciler KSA via a `principal://` member.

## Doubts and unverified points

- Deployment Manager end of support (2026-03-31), used in q5's explanation, is taken from the exam profile, not re-fetched.
- The Provisioned Throughput overview page body could not be read by the fetch tool (only navigation); terms, GSU naming and the "no mid-term cancellation" rule were not re-verified, and no question depends on them.
- The Application Design Center overview doesn't print a launch stage for the product (only design validation against security policies is marked Preview). The chapter says GA since December 2025; q5 uses only the core template/catalog flow.
- The Config Sync overview doesn't describe RootSync vs RepoSync; the fetched Helm page shows only `auth: k8sserviceaccount` (the chapter's RootSync example uses `gcpserviceaccount` with a Git source, which the fetched pages didn't cover).

## Chapter issues (content/gcp-pcde/course/chapters/12-infrastructure-as-code.en.md)

- Provisioned Throughput section: add that an order applies to one **project**, model and region (the chapter says only "one model in one region per order"); moving calls to another region or project needs a new order.
- Recommended-changes section: mention `import` blocks (Terraform ≥ 1.5, previewed in plan, applied by the pipeline) as the reviewed way to adopt existing resources; the chapter says only "import existing resources into state".
- Scripting section: the code sample uses `op.result(timeout=300)`; consider citing that Compute Engine requests are complete only when the operation is DONE (the Compute "Creating API requests and handling responses" page).
- Config Sync: the chapter doesn't show a Helm-source RootSync (`sourceType: helm`, `oci://` repo, `k8sserviceaccount`); worth a line, since Helm and GitOps are both in 1.2.1.
- Config Connector: the overview says reconciliation is asynchronous/eventual; "keeps correcting drift" is fine but not phrased that way on the page.
