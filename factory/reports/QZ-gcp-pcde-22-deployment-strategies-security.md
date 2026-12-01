# QZ-gcp-pcde-22-deployment-strategies-security — end-of-chapter quiz

## Output
`content/gcp-pcde/quizzes/22-deployment-strategies-security.yaml`: 10 questions `gcppcde-qz-22-01` to `-10`, English only, `status: draft`.
- Objectives: 2.2.1 ×1, 2.2.2 ×2, 2.4.1 ×2, 2.4.2 ×3, 2.4.3 ×2: Q1 2.2.2, Q2 2.4.1, Q3 2.2.1, Q4 2.4.3, Q5 2.4.2, Q6 2.2.2, Q7 2.4.1, Q8 2.4.2, Q9 2.4.3, Q10 2.4.2.
- Types: 8 single, 2 multi (Q6, Q9; "Choose two.", 5 options, no scoring NOTE because the blueprint scores multi all or nothing).
- Difficulty: 1, 1, 2, 2, 2, then 3 ×5.
- Check: `npx tsx factory/check-quiz.ts gcp-pcde 22-deployment-strategies-security` → 0 problem(s), 0 warning(s).

## Overlap with the mock exam
Besides the questions of the chapter's objectives, the bank already tests many of the chapter's decisions under other objectives (1.1.5, 1.4.4, 1.1.3, 2.1.4, 2.1.5). A first draft repeated some of them; I replaced those questions: Cloud Run `--no-traffic --tag` (1c-run-canary-tag), a pinned Cloud Run split fixed with `--to-latest` (1c-run-split-persists), Service Account User on the runtime account (1a-actas-on-runtime-sa), `requireApproval` + Approver (2b-cd-prod-approval-gate, 2b-cd-separation-duties), Pub/Sub `gcr` trigger on base image pushes (2a-trig-pubsub-base-image), aggregated sink to a central bucket (1a-aggregated-sink-central-bucket), verify + repairRolloutRule (2a-trig-deploy-repair). The final quiz tests decisions absent from the bank: HTTPRoute header match, per-repository scanning enablement and disablement, `cloud-builds` topic, Cloud Run Developer/Viewer split, GKE `PROJECT_SINGLETON_POLICY_ENFORCE`, ML canary criteria with delayed labels, org policy for Binary Authorization on Cloud Run, Workload Identity Federation for GKE identity sameness, cluster-rule precedence over the default rule.

## Facts verified (WebFetch, docs.cloud.google.com, 2026-12-01)
- GKE Gateway HTTPRoute header matching (`env: canary` → `store-v2`): Deploying Gateways.
- Artifact Analysis: Container Scanning API; Docker repos scanned by default, Maven/npm/Python off by default; `--allow-vulnerability-scanning` / `--disable-vulnerability-scanning` per repository "to manage costs"; disabling the API stops all repositories; scans on push, continuous for images pulled in the last 30 days; digest-based.
- Cloud Build: default `cloud-builds` topic, must be created; message = Build resource, `buildId` and `status` attributes; Pub/Sub triggers on `gcr` (loop warning).
- Cloud Run IAM roles: Developer = read/write without `setIamPolicy`; Viewer = get/list; Invoker = invoke only; Source Developer without `setIamPolicy`.
- Binary Authorization: `--binauthz-evaluation-mode=PROJECT_SINGLETON_POLICY_ENFORCE` (POLICY_BINDINGS = CV monitoring only); cluster-specific rule → default rule not considered; global evaluation mode exempts system images; Cloud Run: `--binary-authorization=default`, jobs supported, organization policy recommended to require it.
- Cloud Deploy: automation rules (promote, timed promote, advance, repair with rollback); IAM roles (only Admin, Editor, Approver approve; Operator and Releaser create rollouts); `requireApproval`.
- Workload Identity Federation for GKE: identity sameness across clusters of one project; recommendation to place clusters of different trust levels in separate projects.
- MLOps Architecture Center page: online model validation in canary/A-B; monitoring data distributions when full online performance is hard to assess.

## Doubts / not verified
- Q3 distractor d: that Cloud Build Admin Activity audit logs record API calls (build creation) but not each build state change is my reading of how audit logs work; no page states it outright.
- Q8: the organization policy constraint name (`run.allowedBinaryAuthorizationPolicies`) isn't on the fetched page, so the option describes the policy without naming it. The page recommends the organization policy but doesn't print the constraint.
- Q6 relies on the chapter's "ML pipelines" success criteria and the MLOps page; Google doesn't have a page specific to delayed labels.
- Cloud Run automatic base image updates: the fetched page prints no launch stage, so I didn't use it as a correct answer.

## Chapter issues (content/gcp-pcde/course/chapters/22-deployment-strategies-security.en.md)
- Vulnerability scanning table: "Enable the Container Scanning API; images are scanned when pushed" is true for Docker repositories only. Current docs: Maven, npm and Python repositories support scanning but have it disabled by default and need `--allow-vulnerability-scanning` per repository; scanning can also be disabled per repository (cost control). Worth one line.
- Binary Authorization section: it doesn't say that Cloud Run enforcement is per service/job (`--binary-authorization=default`) and that Google recommends requiring it with an organization policy; jobs are supported too.
- IAM by environment: no mention of identity sameness (same namespace/KSA in two clusters of one project = same principal), which argues for one project per environment.
- `globalPolicyEvaluationMode: ENABLE` and `--binauthz-evaluation-mode` values: correct against the current pages.
