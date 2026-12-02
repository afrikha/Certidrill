# QZ-gcp-pcd-13-secure-applications — report

Quiz: `content/gcp-pcd/quizzes/13-secure-applications.yaml` (10 questions, en only; 8 single, 2+1 multi in positions 7, 9, 10). Check: 0 problem(s), 0 warning(s).

## Verified on docs.cloud.google.com (fetched 2026-12-01)
- KMS roles: Cloud KMS Admin excludes cryptographic operations; Encrypter/Decrypter, Encrypter, Decrypter, Viewer scopes.
- Bucket Lock: locked period can be increased, not reduced or removed; no unlock.
- WIF with AWS: impersonation needs Workload Identity User on the service account for the principal(set); direct resource access preferred.
- Direct VPC egress: `--vpc-egress=all-traffic|private-ranges-only`; subnet /26 or larger.
- Cloud Run: a tag is resolved to a digest at deployment; revisions are immutable.
- IAM Conditions require uniform bucket-level access; objectCreator can't view, delete or overwrite.
- `run.allowedBinaryAuthorizationPolicies` = `default` (org, folder or project); can affect running services.
- IAP for Cloud Run: incompatible with Cloud CDN; can't be on both the load balancer and the Cloud Run service; LB method recommended for multi-region services on one backend service; IAP service agent needs Cloud Run Invoker.
- Cloud Run ingress `internal-and-cloud-load-balancing` blocks direct run.app internet requests.
- Cloud SQL from Cloud Run with private IP: Direct VPC egress or connector to the instance's VPC; Cloud SQL Client role.

## Doubts / not verified on a fetched page
- Q10: "a Serverless VPC Access connector is instances billed while idle" comes from the chapter, not from a page fetched in this task.
- Q4: the Identity Platform docs landing page fetched lists email sign-in, SAML, OIDC, MFA, multi-tenancy; the quiz only relies on those.
- `--no-default-url` (disable run.app URL): the ingress page gives no launch stage for services (Terraform example marked Preview), so the quiz uses ingress instead.

## Chapter issues
- None wrong found. The chapter says IAP-secured Web App User is needed; the IAP page says it is granted on the project (chapter is silent on scope; fine).
- Chapter, section 1.2.7: Direct VPC egress has a documented limitation (Cloud NAT can add 30 s+ cold starts; Google suggests a connector with Cloud NAT for better startup). Worth a sentence.

## Mock-exam overlap
Bank decisions avoided: IAP direct on Cloud Run, Bucket Lock WORM, token creator scoping, actAs, Memorystore private-ranges-only, ODS gate, 30-day rescans, BinAuthz cluster/breakglass/dry-run/digest/system images/`--binary-authorization`.
