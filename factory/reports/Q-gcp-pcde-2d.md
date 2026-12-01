# Q-gcp-pcde-2d — questions gcp-pcde, domain cicd (2.4.2, 2.4.3)

## Output
26 files `content/gcp-pcde/questions/cicd/gcppcde-2d-*.yaml`, English only, `status: draft`.
- 2.4.2: 13 (Binary Authorization, SLSA provenance). 2.4.3: 13 (IAM per environment).
- Types: single 21, multi 5 ("Choose two.", 5 options, no scoring NOTE because the blueprint scores multi all or nothing).
- Difficulty: 6 easy / 12 medium / 8 hard (23 / 46 / 31 %).
- Check: `CERT=gcp-pcde npx tsx factory/validate.ts --prefix gcppcde-2d-` → 26 files, 0 problem(s); `npm run content:validate -- --cert gcp-pcde --prefix gcppcde-2d-` → 0 problem(s), 0 warning(s).

## Overlap avoided
Before writing, I checked the stems already in the bank (1a, 1b, 1c, 2a, 2b). These decisions were already tested, so I didn't reuse them:
- Provenance needs the `images` field rather than `docker push` (2a-provenance-images-field, 2b-audit-verify-provenance).
- Finding a commit from provenance (2b-audit-provenance-commit).
- On-Demand Scanning that blocks a push (2a-ar-ondemand-scan-gate).
- WIF for GitHub with an org or repository condition (1a-wif-github-deployer, 1b-gha-wif-condition, 2a-github-actions-wif).
- actAs on the runtime service account (1a-actas-on-runtime-sa).
- Folders per environment, project per environment, and an org policy on the prod folder (1a/1b).
- Splitting the CI service account (1b-cicd-sa-separation).
- Approver vs Releaser and separation of duties (2b-cd-approver-least-priv, 2b-cd-separation-duties).
- Token Creator for impersonation (1a-impersonation-token-creator).
- Deny on project deletion (1a-deny-project-deletion).

The new decisions are:
- Binary Authorization: the built-by-cloud-build attestor, dry run, breakglass on GKE, Cloud Run opt-in (`--binary-authorization=default`), `requestedVerifyOption` for private pools, `globalPolicyEvaluationMode`, `*` vs `**` exempt patterns, a custom scan attestor, the cross-project attestorsVerifier grant, and the `location.name` cluster rule key.
- Provenance and SLSA: provenance facts, slsa-verifier for a consumer, and SLSA L3 through a hosted build.
- IAM per environment: Cloud Deploy `rolloutTarget` and day-of-week conditions, an expiring condition, tag-based conditions, a deny policy with `exceptionPrincipals`, the GitLab `environment` attribute, repository-level Artifact Registry Reader, secret-level Secret Accessor, execution service accounts per target, role recommendations, a namespace RoleBinding, WIF direct resource access, and PAM.

## Facts verified (WebFetch, 2026-12-01)
- Binary Authorization policy YAML reference: `globalPolicyEvaluationMode` ENABLE is the default and exempts Google-maintained system images; the cluster rule key is `location.name` and it replaces the default rule; `*` vs `**`; wildcards only at the end; the warning about `**` after a project ID; the evaluation and enforcement modes.
- Breakglass:
  - GKE: the `image-policy.k8s.io/break-glass: "true"` label (the annotation is legacy); the event is logged to Cloud Audit Logs whatever the result.
  - Cloud Run: `--breakglass=JUSTIFICATION`.
- Enabling Binary Authorization on Cloud Run: `gcloud run services update --binary-authorization=default`.
- The Cloud Build "Securing image deployments" page:
  - The `built-by-cloud-build` attestor is created on the first build in the project.
  - A `docker push` step produces no attestation.
  - Private pools produce no attestation unless `requestedVerifyOption: VERIFIED` is set.
- Attestor creation (CLI): `roles/binaryauthorization.attestorsVerifier` for the deployer project's service agent on the attestor; `roles/containeranalysis.notes.occurrences.viewer` for the attestor project's service agent on the note; Cloud KMS `ec-sign-p256-sha256` key.
- Binary Authorization overview: continuous validation is Preview.
- Provenance: SLSA level 3; signed; Go, Maven, Python and npm packages; only for artifacts in Artifact Registry; deleted together with the image; `slsa-verifier verify-image --source-uri --builder-id`.
- Cloud Deploy IAM roles: Releaser has no approve permission; creating a rollout needs actAs on the deploy service account.
- Use IAM to restrict Cloud Deploy access: the `clouddeploy.googleapis.com/rolloutTarget` attribute (Operator role example); a Mon–Fri condition with `getDayOfWeek(tz) > 0 && < 6`; such bindings don't revoke other bindings.
- PAM overview: entitlements (roles, maximum duration, approvers, justification); a time-conditioned binding that is removed at the end; audit logs; legacy basic roles are not supported (PAM supports the basic roles under their names Admin, Writer and Reader).
- Tags and conditional access: `resource.matchTag('<org-id>/env','prod')`; tags are inherited; conditions can't use labels (inferred: the page describes only tag functions).
- Deny policies: checked before allow policies; `exceptionPrincipals`; the permission format `iam.googleapis.com/serviceAccountKeys.create`; denial conditions accept only tag functions.
- IAM Conditions overview: a `request.time < timestamp(...)` example; conditions can't be used on the legacy basic roles Owner, Editor and Viewer.
- WIF with deployment pipelines: direct resource access is recommended and impersonation is the fallback; numeric `*_id` claims are preferred; GitLab claims include `environment`, and `namespace_id` is used in the condition.
- Role recommendations: 90 days of usage; remove or replace; never increase access; applied manually.
- Google Groups for RBAC: `gke-security-groups`, nested groups, `--security-group`.
- Secret Manager access control: Secret Accessor on a single secret; Viewer and Secret Version Manager have no payload access.
- Artifact Registry access control: grants per repository; the Reader, Writer and repoAdmin roles.

## Doubts / not printed on a fetched page
- Main doubt: in `iam-cd-target-condition`, the claim that a condition on `resource.name` of the target doesn't control rollout creation. Rollouts are children of the release, so their resource names don't contain the target name. This comes from knowledge of Cloud Deploy resource names, not from a fetched page. The Cloud Deploy page also mentions granting Operator on one target with `targets set-iam-policy`. I didn't offer that option, to avoid a second valid answer.
- `iam-cd-exec-sa-per-target`: I assume that the `rolloutTarget` attribute only applies to Cloud Deploy API requests and not to GKE API calls. This was not printed explicitly.
- `iam-gke-namespace-rbac`: Kubernetes Engine Cluster Viewer (`container.clusterViewer`) as the IAM role for getting credentials was not printed on the RBAC page that I fetched. IAM and RBAC being additive, and RBAC having no deny rules, come from established knowledge.
- `binauthz-attestor-verifier`: the display names "Binary Authorization Attestor Verifier" and "Container Analysis Occurrences Viewer" were not printed. Only the role IDs were.
- Reference title "Use IAM to restrict Cloud Deploy access | Google Cloud Documentation": the fetch returned only "Use IAM to restrict Cloud Deploy access". The suffix is assumed.
- Course chapter 22 says that Cloud Build attests images through the `images` field. It doesn't mention the exception for private pools (`requestedVerifyOption`) or that `globalPolicyEvaluationMode: ENABLE` is the default. These would be worth adding in a FIX pass.
