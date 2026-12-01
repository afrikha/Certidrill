# Q-gcp-pcse-1b — questions report (2026-11-30)

## Result
- 54 standalone questions in `content/gcp-pcse/questions/access/`, prefix `gcppcse-1b-`, English only.
- 6 per objective: 1.2.5, 1.2.6, 1.2.7, 1.3.1, 1.3.2, 1.3.3, 1.4.1, 1.4.2, 1.4.3.
- Types: single 43, multi 11 (5 options, "Choose two.", no scoring NOTE: multi is all or nothing).
- Difficulty: easy 11, medium 27, hard 16 (20 / 50 / 30 %).
- `CERT=gcp-pcse npx tsx factory/validate.ts --prefix gcppcse-1b-` → 54 files, 0 problem(s).
- `npm run content:validate -- --cert gcp-pcse --prefix gcppcse-1b-` → 0 problem(s), 1 warning (see below).

## Sources fetched (docs.cloud.google.com unless stated)
IAM short-lived credentials (direct), Roles for service account authentication, Credential Access Boundaries for Cloud Storage,
Service account impersonation, Use service account impersonation, Example logs for service accounts, Workload Identity
Federation, Best practices for WIF, WIF with deployment pipelines, WIF with AWS or Azure VMs, GKE workload identity (how-to and
concepts), 2-step verification requirement for Google Cloud, Roles overview, Create and manage custom roles, Overview of IAM
Conditions, Resource attributes for IAM Conditions, Deny policies, Deny access to resources, KMS Separation of duties, Resource
Manager access control for organizations, Create organization policies, Cloud Storage access control / UBLA / managed folders,
Compute Engine service accounts (access scopes). Workspace Help (support.google.com/a, redirects to knowledge.workspace.google.com):
password requirements, Google Cloud session control, Deploy 2SV, 2SV with third-party IdPs, Setting up SSO, app access control;
Google Cloud Console Help: Manage App Audience.

## Doubts and points to review
- Reference host warning: `gcppcse-1b-2sv-sso-idp-mfa` cites knowledge.workspace.google.com ("How 2-Step Verification works with
  third-party IdPs"): no support.google.com URL found that redirects to it. All other Workspace Help references use
  support.google.com/a/answer/... URLs that redirect (302) to the pages read on knowledge.workspace.google.com; titles are the
  destination page titles. Consider adding knowledge.workspace.google.com to the Google docsHosts in `lib/vendors.ts`.
- Basic roles: Roles overview now lists Admin / Writer / Reader (roles/admin, roles/writer, roles/reader) as current basic roles,
  with Owner / Editor / Viewer as legacy; only the legacy ones are listed as unusable in IAM Conditions. `gcppcse-1b-cond-reader-basic-role`
  relies on Reader supporting conditions (stated on Roles overview: preferred in test "since they support IAM Conditions").
- Deny policies: the list of deniable permissions was not fetched; compute.googleapis.com/instances.delete,
  storage.googleapis.com/buckets.delete and cloudresourcemanager.googleapis.com/projects.delete are assumed supported
  (`deny-tag-condition`, `deny-evaluation-multi`, `deny-project-deletion`).
- `deny-project-deletion` distractor a assumes Owner includes resourcemanager.projects.updateLiens (not re-fetched).
- `sod-iam-ops-auditors-multi`: Project IAM Admin is the conventional "manage IAM without resource access" answer; any IAM admin
  can still escalate by granting itself roles (not stated in the question).
- `sod-org-policy-admin`: Organization Administrator lists orgpolicy get/list but not orgpolicy.policy.set (Resource Manager page);
  Security Admin's org policy permissions were not checked — the distractor is explained by its IAM setIamPolicy capability only.
- Password policy with SAML SSO: the Workspace page says Google password policies are currently still enforced for SAML-SSO users
  (known issue) and recommends turning enforcement off; `pwd-sso-idp-policy` follows that recommendation.
- `oauth-access-scopes`: changing access scopes requires stopping the VM (not re-fetched); the option does not mention it.
- 1.2.6 GitHub attribute condition: the page says a condition is required; the repository_owner_id variant follows the page's
  advice to prefer numeric IDs (its own example uses repository_owner).
- Overlap to watch with gcppcse-1a (1.1.1 SSO, 1.2.3 Service Account User) and gcppcse-1c (1.4.6 Policy Analyzer appears only as a
  distractor in `imp-audit-delegation-info`).
