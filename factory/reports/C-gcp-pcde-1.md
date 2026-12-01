# C-gcp-pcde-1 — course chapters 00, 11, 12, 13 (GCP-PCDE, English only)

## Files
- content/gcp-pcde/course/chapters/00-getting-started.en.md
- content/gcp-pcde/course/chapters/11-resource-hierarchy.en.md (1.1.1–1.1.6)
- content/gcp-pcde/course/chapters/12-infrastructure-as-code.en.md (1.2.1–1.2.4)
- content/gcp-pcde/course/chapters/13-cicd-architecture.en.md (1.3.1–1.3.5)

Check: `npx tsx factory/check-cert.ts gcp-pcde 00-getting-started 11-resource-hierarchy 12-infrastructure-as-code 13-cicd-architecture` → 0 problems for these chapters; `npm run content:validate -- --cert gcp-pcde --course --chapters ...` → 0 problem(s).

## Sources
Fetched on 2026-11-30/12-01 (docs.cloud.google.com): Provisioned Throughput overview, Use Provisioned Throughput, Purchase Provisioned Throughput (Gemini Enterprise Agent Platform); Use Skaffold with Cloud Deploy; Cloud Deploy canary strategy; Cloud Build service account updates; Terraform best practices for root modules; App Hub overview. gcloud flags and command groups checked with `--help` on the local SDK 570.0.0 (Cloud Deploy, Artifact Registry, Cloud Build triggers and worker pools, WIF providers, Infrastructure Manager, Logging sinks/buckets/settings, Shared VPC, resource-manager capabilities). Other facts reused from earlier verified GCP chapters and reports (ACE 12/25/42, PCD 22, PCA 41, PCSE compliance): metrics scope 375 projects and roles, `_Required`/`_Default` retention, secure-by-default baseline (orgs created on or after 2024-05-03), Application Design Center GA 2025-12-05, Deployment Manager end of support, Config Connector behavior, Assured Workloads, `gcp.resourceLocations`.

## Doubts and decisions
1. **Skaffold removal notice.** The "Use Skaffold with Cloud Deploy" page carries a caution: Skaffold will be removed from gcloud CLI releases after 2027-01-15 and the Skaffold GitHub repository archived on 2027-01-29. The same page says Skaffold is included in Cloud Deploy. Chapter 13 states both facts without inferring the future of Cloud Deploy rendering. Worth watching: questions built on `skaffold.yaml` may age quickly.
2. **Provisioned Throughput (1.2.4).** Terms, renewal, change and cancellation rules, header values (`dedicated`, `shared`, default spillover), monitoring dimensions and the 80 %/90 % alerts are from the docs. Not stated on the fetched pages, so left out: minimum GSUs and increments (on the supported models page), estimation tool inputs.
3. **Basic roles.** The profile says basic roles are Admin/Writer/Reader; chapters 00 and 11 present them as "Owner, Editor, Viewer, also presented as Admin, Writer, Reader" without role IDs. Not re-fetched.
4. **App Hub.** Single-project boundary is Preview and host-project setup is Legacy (App Hub overview). Whether enabling app management on a folder creates a management project automatically isn't stated on the page; the chapter doesn't claim it.
5. **Left out as unverified:** Infrastructure Manager agent role name (`roles/config.agent`), canary phases skipped on a first rollout, Application Design Center import of Terraform modules (Preview per earlier reports), the project-factory module's current major version (shown as `PINNED_VERSION`).
6. **Unverified but kept (well-established, not re-fetched):** folder limits (10 levels, 300 per parent), Shared VPC role names and one-host rule, peering non-transitivity, NCC mesh/star topologies, intercepting aggregated sinks (flag exists in gcloud), Terraform IAM resource semantics (`_policy`/`_binding`/`_member`), Cloud Deploy role names (`releaser`, `approver`, `jobRunner`), Cloud Build Approver and comment control, Argo CD/Flux/kpt object names, Artifact Registry cleanup-policy JSON (Keep wins over Delete).
7. Exam facts in 00 (200 USD, 2 years validity, guide live since November 23, weights 18/30/18/22/12, multiple select trained by Certidrill though the page says only "multiple choice") come from the profile and the architect report A-gcp-pcde.
8. Python code appears in a `text` fence (no `python` fence allowed); Terraform likewise in `text`.
