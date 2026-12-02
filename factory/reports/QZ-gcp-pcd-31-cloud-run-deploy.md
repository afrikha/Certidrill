# QZ-gcp-pcd-31-cloud-run-deploy — report

Quiz: `content/gcp-pcd/quizzes/31-cloud-run-deploy.yaml` (10 questions, 8 single, 2 multi; objectives 3.1.1 ×3, 3.1.2 ×2, 3.1.3 ×2, 3.1.4 ×3). Check: 0 problem(s), 0 warning(s).

## Verified on the official docs (fetched 2026-12-01)
- Dockerfile present → built with it on Cloud Build, image in Artifact Registry `cloud-run-source-deploy` (Deploy services from source code).
- Cloud Scheduler → authenticated Cloud Run: OIDC only, `--oidc-service-account-email`, `--oidc-token-audience`, `roles/run.invoker` (Running services on a schedule).
- Eventarc Pub/Sub events: body is a Pub/Sub push message, `data` base64 (CloudEvents format - HTTP protocol binding).
- API Gateway backend SA (`--backend-auth-service-account`) needs `run.invoker` (Getting started with API Gateway and Cloud Run).
- `update-traffic --to-tags TAG=PERCENT`, `--to-latest` (Rollbacks, gradual rollouts, and traffic migration).
- `.gcloudignore` replaces `.gitignore` rules; `#!include:.gitignore`, top-level only (gcloud topic gcloudignore).
- Firestore triggers: trigger in the database location, `--event-filters-path-pattern`, `*` one segment, `**` zero or more (Route Cloud Firestore events to Cloud Run).
- Push + ordering: one outstanding message per ordering key; redelivery of later messages, even acked; dead-letter order not preserved (Order messages).
- JSONThreatProtection elements (ContainerDepth...) and fault on excess (policy reference).
- Automatic base image updates: `--base-image` + `--automatic-updates` on source deploys, no rebuild/redeploy/new revision; single-stage Dockerfile images not eligible (only multi-stage onto `scratch`).

## Doubts / unverified
- Launch stage of automatic base image updates: the page shows no Preview notice, but GA was not stated explicitly. Q10 relies on it being GA.
- Base image id `python314` taken from the chapter (`nodejs24` confirmed on the page).
- `--no-build` Preview status (Q1 explanation) taken from the chapter, not re-checked.
- SpikeArrest without Identifier counting all proxy traffic (Q9): from the chapter and general Apigee knowledge; SpikeArrest page not fetched this time (fetch budget).

## Chapter issues (not edited)
- Q7 (Firestore trigger location, path patterns), Q8 (push + ordering) and Q10 (automatic base image updates) test facts in scope of the study guide but absent from the chapter. Suggest adding: Firestore/other direct-event location rule and `--event-filters-path-pattern`; one line on ordering with push (one in-flight message per key); automatic base image updates for source deploys/functions (enabled by default for `gcloud run deploy --function` with `--base-image`).
- Upload filtering bullet: worth adding that once a `.gcloudignore` exists, `.gitignore` is ignored unless `#!include:.gitignore` is present.
