# Q-gcp-pcd-3b — report

64 questions in `content/gcp-pcd/questions/deploy/` (prefix `gcppcd-3b-`): 3.1.4 = 22, 3.2.1 = 21, 3.2.2 = 21; single 51, multi 13; difficulty 13 easy / 32 medium / 19 hard. English only. `CERT=gcp-pcd npx tsx factory/validate.ts --prefix gcppcd-3b-` and `npm run content:validate -- --cert gcp-pcd --prefix gcppcd-3b-`: 0 problem(s), 0 warning(s).

## Overlap with other batches

Stems of the bank were grepped. Removed from this batch because 1b/1c/1a/2c/3a already test the same decision: Apigee SpikeArrest for bursts, Quota per API product tier, SpikeArrest Identifier, Cloud Run tag + --no-traffic, Cloud Run rollback with --to-revisions, X-Apigateway-Api-Userinfo, API Gateway backend service account, Cloud Run service-to-service invoker + ID token, WIF direct principal grant, StatefulSet, deploy by digest. Remaining near-neighbours, kept because the decision differs: `api-gateway-auth-methods` (multi, which methods the gateway validates) vs 1b-apigw-jwt-third-party-idp / 1b-apigw-api-key-partner-usage; `api-gateway-consumer-project` (enable the managed service in the consumer project) vs 1b-apigw-api-key-partner-usage; `cloud-run-ingress-lb-only` vs 3a-internal-ingress-sources.

## Doubts

- Reference titles not read from the HTML title element: `Deployment overview | Apigee | Google Cloud Documentation` (page body says "Deployment overview"; suffix assumed from the other Apigee pages) and `OAuthV2 policy | Apigee | Google Cloud Documentation` (suffix assumed). kubernetes.io titles follow the "X | Kubernetes" pattern seen on fetched pages (Jobs, CronJob, Disruptions assumed).
- `api-version-breaking-change` and `api-backward-compatible-changes` cite the Cloud Run traffic-migration page; the Google API design guide on versioning now redirects to google.aip.dev (AIP-185), which is not an allowed docs host. A better Google Cloud reference may exist.
- Apigee: the SpikeArrest page says `UseEffectiveCount=false` isn't supported for Apigee organizations; no question relies on the token-bucket smoothing behaviour.
- Facts taken from Kubernetes knowledge where fetched pages were truncated: startup probe disables liveness and readiness until success; readiness `successThreshold` > 1 allowed; liveness/startup `successThreshold` must be 1; probe default `timeoutSeconds` 1 s; `terminationGracePeriodSeconds` default 30 s, preStop counted inside it; native `grpc` probe GA.
- `readiness-gates-neg`: the GKE Ingress page confirms readiness gates judge Pod health from the load balancer's view; the exact condition name and rollout interaction come from the course and Kubernetes knowledge, not a fetched page.
- WebFetch budget ran out once mid-task (shared 800/hour); later fetches succeeded.
