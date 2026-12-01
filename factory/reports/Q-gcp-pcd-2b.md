# Q-gcp-pcd-2b — GCP-PCD questions, domain build (2026-12-01)

62 questions in `content/gcp-pcd/questions/build/`, prefix `gcppcd-2b-`: 2.2.1 = 21, 2.2.2 = 21, 2.3.1 = 20. Single 50, multi 12 (all-or-nothing scoring, no NOTE sentence). Difficulty 12 easy / 31 medium / 19 hard. `CERT=gcp-pcd npx tsx factory/validate.ts --prefix gcppcd-2b-` → 0 problem(s). No existing gcp-pcd questions to deduplicate against (folder was empty).

## Pages fetched (all references point to these)
build-config-file-schema, building/build-containers, optimize-builds/speeding-up-builds, securing-builds/generate-validate-build-provenance, securing-builds/configure-user-specified-service-accounts, cloud-build-service-account-updates, automating-builds/create-manage-triggers, private-pools/private-pools-overview (Cloud Build); artifact-registry access-control, repositories/remote-overview, repositories/cleanup-policy; artifact-analysis container-scanning-overview; binary-authorization deploy-cloud-build, cloud-build, run/enabling-binauthz-cloud-run; gemini/docs/codeassist/write-code-gemini.

## Doubts
- The shared WebFetch budget ran out several times, so some facts rest on the course chapter 22-build-test and my own knowledge rather than on a page I fetched:
  - `gcloud container clusters update --binauthz-evaluation-mode=PROJECT_SINGLETON_POLICY_ENFORCE` (q `ba-gke-cluster-enforcement`); the referenced page doesn't show the flag.
  - `admissionWhitelistPatterns` as the exempt-image field, and `clusterAdmissionRules` keyed per cluster (q `ba-exempt-image-pattern`, `ba-cluster-specific-rule`). The fetched page names `clusterAdmissionRules` only; the policy YAML reference was not fetched.
  - The immutable tags behavior ("an existing tag can't be moved") in q `ar-immutable-tags-release`. The fetched cleanup page only says that tagged artifacts can't be deleted when immutable tags are on.
  - `ALWAYS_ALLOW` / `REQUIRE_ATTESTATION` evaluation modes, and that a rejected Cloud Run deployment leaves the last healthy revision serving. The second one is on the fetched page.
  - `$$VAR` escaping for `secretEnv` in bash args (q `cb-secretenv-double-dollar`). The schema page uses it in its examples but doesn't explain it.
- 2.3.1 (AI unit tests): the only Google page available is the Gemini Code Assist Standard/Enterprise page (end of sale 2026-10-09; Antigravity is the successor). The questions are tool-neutral ("an AI coding assistant"), no Gemini Code Assist feature is a correct answer, and `.aiexclude` (documented on that page) is the only product-specific mechanism. The reference supports `.aiexclude` and context-giving, while the general testing practices (mocks, determinism, regression tests) are standard engineering and have no Google source. A reviewer may want a better reference (Antigravity docs, not on the allowed hosts).
- `ar-cross-project-cloud-run-pull`: follows the access-control page (grant to the Cloud Run service agent of the consuming project). Recent Cloud Run docs also mention pulling with the service's runtime identity in some setups. The stem forbids rights for the runtime SA, so the answer stays defensible.
- Stem `ai-review-generated-test` uses a ```python fence (accepted by the validator; the course whitelist doesn't apply to questions).
