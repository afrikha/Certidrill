# Q-gcp-pcd-1c — report

56 questions in `content/gcp-pcd/questions/design/`, prefix `gcppcd-1c-`, 7 per objective 1.2.2–1.2.9.
Types: single 45, multi 11 ("Choose two.", 5 options, no scoring NOTE because multi is all_or_nothing).
Difficulty: 11 easy / 28 medium / 17 hard. Validator: `CERT=gcp-pcd npx tsx factory/validate.ts --prefix gcppcd-1c-` → 0 problem(s); `npm run content:validate -- --cert gcp-pcd --prefix gcppcd-1c-` → 0 problem(s), 0 warning(s).
No course chapter for 1.2 (13-secure-applications) existed when the batch was written: check consistency once it is written.

## Verification

Facts checked with WebFetch on docs.cloud.google.com on 2026-11-30/12-01 (IAP on Cloud Run, IAP signed headers, IAP TCP forwarding, IAP programmatic auth, Web Security Scanner overview and custom scans, Artifact Analysis scanning/enablement/On-Demand Scanning in Cloud Build, SCC mute rules and finding states, Cloud Run secrets, Secret Manager rotation and IAM roles, Cloud KMS rotation and envelope encryption, CMEK for Cloud Storage, WIF for deployment pipelines, ADC, Cloud Run service-to-service, Cloud SQL Auth Proxy, AlloyDB Auth Proxy, Identity Platform multi-tenancy, service account best practices, IAM Conditions, role recommendations, PAM, WIF for GKE, GKE hardening, network policies, Cloud Service Mesh mTLS, Direct VPC egress, Cloud Run ingress, Private Service Connect, Scheduler OIDC, Pub/Sub push auth, Binary Authorization overview/Cloud Run/Cloud Build/policy YAML/digest/breakglass).
The session's shared WebFetch budget ran out once mid-task (HTTP 403 from the proxy); fetching resumed after a pause.

## Doubts / points to review

- `iap-access-level-contractors`: adding an Access Context Manager access level to an IAP role binding is from knowledge; neither reference page details the procedure (IAP signed headers page mentions access levels in the JWT; IAP for Cloud Run page lists Access Context Manager roles). A dedicated IAP access-levels page would be a better reference.
- `cloudsql-proxy-iam-authn`: the `--auto-iam-authn` behaviour is described without the flag name; the fetched pages confirm IAM database authentication is integrated with the proxy and the Cloud SQL Instance User role, not the flag itself.
- `gke-node-sa-new-node-pool`: "a node pool's service account is set at creation (new node pool needed)" is from knowledge, not on the fetched hardening page.
- `kms-cmek-bucket-service-agent` option c: "Cloud KMS Admin doesn't include encrypt/decrypt" is from knowledge.
- `sa-actas-deploy-permission`: "Service Account Token Creator doesn't include actAs" and "Cloud Run Admin doesn't include actAs" are from knowledge (the Cloud Run secrets page confirms the deployer needs both Cloud Run Admin and Service Account User).
- `run-internal-ingress-caller`: the ingress page says Cloud Run-to-Cloud Run traffic must route through an internal VPC network; that `--vpc-egress=all-traffic` achieves it comes from the private networking guidance (not fetched).
- `pam-just-in-time-admin`: the PAM overview page doesn't print an overall launch stage; core entitlements (duration, justification, single-level approval) aren't marked Preview, only multi-level approvals and other add-ons are. The option avoids the Preview features.
- `iap-batch-job-programmatic`: IAP also accepts OAuth access tokens with openid/userinfo.email scopes; the question avoids access tokens as a distractor for that reason.
- Web Security Scanner: IAP authentication for custom scans is alpha and no question relies on it; Cloud Run isn't listed as a supported target, so scanner questions use App Engine and GKE.
- Binary Authorization continuous validation is Preview: not used.
- Reference titles are built as "<page H1> | <product> | Google Cloud Documentation" where the fetch returned only the H1 (Cloud Run secrets, Secret Manager rotation, Scheduler, Pub/Sub push auth, Binary Authorization Cloud Run page): check exact titles.
