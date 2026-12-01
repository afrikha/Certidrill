# QZ-gcp-pcd-22-build-test — end-of-chapter quiz

## Output
`content/gcp-pcd/quizzes/22-build-test.yaml`: 10 questions `gcppcd-qz-22-01`..`10`, English only, status draft.
- Objectives: 2.2.1 (Q1, Q3, Q6), 2.2.2 (Q2, Q8), 2.3.1 (Q4, Q9), 2.3.2 (Q5, Q7, Q10).
- Types: 8 single, 2 multi (Q6, Q9; "Choose two.", 5 options, no scoring NOTE).
- Difficulty: 1, 1, 2, 2, 2, 3, 3, 3, 3, 3.
- Check: `npx tsx factory/check-quiz.ts gcp-pcd 22-build-test` → 0 problem(s), 0 warning(s).
- The mock-exam questions of 2.2.1, 2.2.2, 2.3.1, 2.3.2 (`gcppcd-2b-*`, `gcppcd-2c-*`) were read first. New decisions: substitution naming, Security insights panel, Container Scanning API (automatic) vs on-demand scan, mocking the code under test, `allowFailure` (bank tests `allowExitCodes`), trigger approval + Cloud Build Approver, comment control "Required except for owners and collaborators", `globalPolicyEvaluationMode: ENABLE` (bank tests `admissionWhitelistPatterns` for a vendor image), test isolation for parallel/random order. Q10 combines three traps the bank tests separately (`cloudbuild` network, push after tests, provenance only through `images`).

## Pages fetched (2026-12-01)
Substituting variable values; Generate and validate build provenance; Build configuration file schema; Create and manage build triggers; Gate builds on approval; Building repositories from GitHub; Enable or disable automatic scanning (Artifact Analysis); Policy YAML reference (Binary Authorization); Code with Gemini Code Assist Standard and Enterprise.

## Doubts / facts not fully confirmed on a fetched page
- Q6: the approval page names the role "Cloud Build Approver" but no role ID and doesn't say Cloud Build Viewer can't approve (from knowledge: approve permission is not in Viewer).
- Q3: `gcloud artifacts docker images scan` (On-Demand Scanning) checked with the local gcloud help, not a fetched page.
- Q8: enum `DRYRUN_AUDIT_LOG_ONLY` and `ALWAYS_ALLOW` from knowledge of the policy schema; the fetched page summary confirmed `globalPolicyEvaluationMode` and the advice against allowlisting Google system images with `admissionWhitelistPatterns`.
- Q4, Q9 (2.3.1): testing practice; the reference page only documents unit-test generation (smart action "Generate unit tests"). No Google page states these practices; they follow the chapter.
- Not used: whether GKE Binary Authorization requires images referenced by digest (not on the fetched policy page).

## Chapter issues (not edited)
- "Writing unit tests with AI coding assistants" presents the Gemini Code Assist "Generate unit tests" smart action as current. The fetched Gemini Code Assist page (2026-12-01) carries a banner: starting 2026-06-18 Gemini Code Assist IDE extensions and Gemini CLI stopped serving requests for affected users, who must migrate to Antigravity. Check which tiers are affected and reword (the quiz doesn't make Gemini Code Assist a correct answer).
- Substitutions: the chapter's built-in list is incomplete for triggers (`$TRIGGER_NAME`, `$REF_NAME`, `$SERVICE_ACCOUNT_EMAIL`, PR-only `$_PR_NUMBER`, `$_HEAD_BRANCH`, `$_BASE_BRANCH`...) and doesn't mention `ALLOW_LOOSE` (automatic for triggers) or `dynamicSubstitutions` (automatic for triggers, needed for manual builds). Worth one line.
- Artifact Registry scanning: the chapter says images are scanned "automatically when pushed"; the page adds that scanning is off by default for Maven, npm and Python repositories and that continuous analysis stops 30 days after the last push or pull.
- Approval and comment control are mentioned only briefly ("require approval", "after a maintainer comment"); Q6 and Q7 test them at exam depth; consider naming the Cloud Build Approver role and the three comment control options.
- Build provenance page: provenance is generated for standalone Go, Maven, Python and npm packages uploaded to Artifact Registry — consistent with the chapter.
