# QZ-gcp-pcde-21-building-pipelines — report

File: `content/gcp-pcde/quizzes/21-building-pipelines.yaml` (10 questions, 8 single / 2 multi, English only). Check: `npx tsx factory/check-quiz.ts gcp-pcde 21-building-pipelines` → 0 problem(s), 0 warning(s).

Objectives: 2.1.1 (q4, q9), 2.1.2 (q1, q6), 2.1.3 (q5, q10), 2.1.4 (q2, q7), 2.1.5 (q3, q8). The ~60 mock-exam questions of these objectives were read; the bank is dense, so the quiz targets decisions it does not answer: Docker image path, manual trigger with substitution override, postdeploy hook, new release vs re-promotion, Connect gateway from GitHub Actions with WIF, node service account for cross-project GKE pulls, included files for a shared library + ignored Markdown, `advanceRolloutRule`, Releaser + actAs for the build identity, private EKS through Connect Agent.

Pages fetched (2026-12-01): artifact-registry integrate-gke; deploy automation, cloud-deploy-service-account, deploy-app-hooks, terminology, overview; build create-manual-triggers, create-manage-triggers; fleet Connect gateway "Using the Connect gateway"; Connect Agent overview.

## Doubts and unverified points

- q4: the overview page says a release represents "the rendered manifest for each target" at creation; no page fetched states release immutability in those words.
- q8: the automation page says advancement happens when the source phase is IN_PROGRESS subject to `wait`; the stem avoids claiming verification gating.
- q5/q10: the Connect gateway page covers GKE on AWS/Azure and Google Distributed Cloud, not EKS/AKS attached clusters by name; the Connect Agent page says the agent connects outbound for clusters outside Google Cloud. Private EKS endpoint support is inferred from that design.
- q6: the integrate-gke page says to grant Artifact Registry permissions to the node service account for cross-project pulls but does not name the role at that point (Reader named for the same-project case).

## Chapter issues against current docs

- The create-manage-triggers page states included/ignored filters apply only to "Push to a branch" and "Push new tag" events — the chapter doesn't say pull request triggers can't use them.
- Chapter: Cloud Deploy default execution identity is the Compute Engine default service account (cloud-deploy-service-account page), and the release creator needs actAs on the execution service account — not stated in the chapter; worth adding to 2.1.1/2.1.5.
- Chapter's trigger section: builds with a user-specified service account need a supported logging option (already covered by a bank question), not in the chapter text.
- No out-of-date statement found in the chapter against the pages fetched.
