# QZ-kcna-31-application-delivery — report

File: `content/kcna/quizzes/31-application-delivery.yaml` (10 `single`, ids kcna-qz-31-01..10). Check: `npx tsx factory/check-quiz.ts kcna 31-application-delivery` → 0 problem(s), 0 warning(s).

Coverage: 3.1.1 (q1, q6), 3.1.2 (q3, q7), 3.1.3 (q2, q8), 3.1.4 (q4, q10), 3.1.5 (q5, q9). Decisions differ from the bank: the native strategy values, `Chart.yaml`, rollback keeping the replica count, where the image scan runs, the "versioned and immutable" principle, a rolling update without a readiness probe, `ProgressDeadlineExceeded` (no automatic rollback), `helm rollback` creating a new revision, Argo CD automated sync without `selfHeal`, and a GitOps redesign of a push pipeline.

## Pages fetched
Deployments; Configure Liveness, Readiness and Startup Probes; Charts (helm.sh); Using Helm; helm rollback; Automated Sync Policy (Argo CD); GitOps Principles (github.com/open-gitops/documents); Continuous integration (CI) (CNCF glossary).

## Doubts
- q4: no fetched page says where to put the vulnerability scan. The answer rests on the CNCF glossary (CI ends with a tested artifact that CD consumes) and on the chapter's CI stage table.
- q7: the explanation says that `kubectl rollout status` fails on the condition. The Deployments page describes this, but the fetched excerpt did not quote it.
- q10 cites the GitOps Principles document on GitHub, whose rendered title includes a template placeholder (`GitOps Principles {{version}}`). The reference title is "GitOps Principles".

## Chapter / mock exam
- The chapter says Helm's current major version is Helm 4. Not checked in this task, because no question depends on it.
- No error found in the chapter or in the mock questions read against the pages fetched. The bank question `kcna-3a-argocd-prune` is consistent with the Argo CD page (prune is off by default).
