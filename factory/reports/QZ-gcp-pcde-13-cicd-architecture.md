# QZ-gcp-pcde-13-cicd-architecture — report

Quiz: `content/gcp-pcde/quizzes/13-cicd-architecture.yaml` (10 questions, 8 single, 2 multi; objectives 1.3.1–1.3.5). `npx tsx factory/check-quiz.ts gcp-pcde 13-cicd-architecture`: 0 problem(s), 0 warning(s).

## Pages fetched (docs.cloud.google.com, 2026-12-01)
- deploy/docs/deploy-policy, deploy/docs/automation, deploy/docs/cloud-deploy-service-account
- build/docs/automating-builds/github/build-repos-from-github, build/docs/automating-builds/create-manage-triggers
- artifact-registry/docs/repositories/remote-overview, artifact-registry/docs/repositories/update-repo-settings
- binary-authorization/docs/deploy-cloud-build, iam/docs/workload-identity-federation-with-deployment-pipelines

## Chapter issues (not edited)
- Role name: the chapter says "Cloud Deploy Job Runner"; the Cloud Deploy service accounts page names it **Cloud Deploy Runner** (`roles/clouddeploy.jobRunner`). Q9 uses the page's name.
- Comment control: the chapter says `/gcbrun` "by an owner or collaborator" but doesn't name the three settings. The docs list "Required except for owners and collaborators", "Required" and "Not required". Q4 relies on these names.
- Remote repositories: the chapter's exam trap ties remote repositories to Docker Hub rate limits. The remote repositories overview doesn't mention rate limits; it mentions caching, availability when the upstream is offline, latency and cost. Q1 uses only what the page says.
- Binary Authorization: the deploy-cloud-build page says builds that specify a location get an attestation only with `requestedVerifyOption: VERIFIED`. The chapter's sample sets it but doesn't explain why; worth an exam trap line. Q10 tests it.
- Trigger file filters: the docs say Included/Ignored files apply only to push events ("Push to a branch", "Push new tag"). The chapter's table doesn't say so.

## Unverified / doubts
- Launch stages: none of the fetched pages prints a stage for deploy policies, automation, deploy parameters or the `built-by-cloud-build` attestor; they are long-standing features. Assumed GA, not verified.
- The rule name `timedPromoteReleaseRule` (Q8 distractor) isn't spelled out on the automation page, which only uses a "timed promote" heading.
- The gcloud flags `--included-files` / `--require-approval`: the second one is on the triggers page, the first one isn't. Q3 uses the console name "Included files" filter.
