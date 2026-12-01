# Q-gcp-pcde-2c — questions gcp-pcde, domain cicd (2.3.2, 2.3.3, 2.3.4, 2.4.1)

## Output
52 files `content/gcp-pcde/questions/cicd/gcppcde-2c-*.yaml`, English only, `status: draft`.
- 2.3.2: 13, 2.3.3: 13, 2.3.4: 13, 2.4.1: 13.
- Types: single 43, multi 9 ("Choose two.", 5 options, no scoring NOTE: the blueprint scores multi all or nothing). One multi short of the approximate target of 10.
- Difficulty: 10 easy / 27 medium / 15 hard (19 / 52 / 29 %).
- Correct positions of single questions: a 10, b 11, c 11, d 11.
- Check: `CERT=gcp-pcde npx tsx factory/validate.ts --prefix gcppcde-2c-` → 52 files, 0 problem(s); `npm run content:validate -- --cert gcp-pcde --prefix gcppcde-2c-` → 0 problem(s), 0 warning(s).

## Overlap avoided
Stems already in the bank that I did not repeat: GitHub Actions WIF with a repository condition (2a, 1a, 1b), substitution → availableSecrets for an npm token (1b), Parameter Manager for per-environment config with the same image (1b), key in a container image → attached service account (1b), impersonation for engineers and local debugging (1a, 1b), on-demand scan before push (2a), Cloud Run automatic base image updates (1c), remote repository upstream credentials (2a). Where a topic is close (on-demand scanning in `aa-gate-and-continuous`), the decision tested is different (combined with automatic scanning for later CVEs).

## Facts verified (WebFetch, 2026-12-01)
- Cloud Run secrets: env vars resolved at instance startup (instance doesn't start if retrieval fails), volumes read at each access with no startup check; pin versions for env vars; cross-project reference by `projects/NUMBER/secrets/NAME`; runtime identity needs Secret Accessor; **regional secrets not supported**; no mount at /dev, /proc, /sys; one secret per mount path; mounting over a directory hides its contents.
- Cloud Build secrets: `availableSecrets` + per-step `secretEnv`, `$$VAR`, `entrypoint: bash`; secrets referenced only in a step's args; warning about granting Secret Accessor to the legacy Cloud Build service account.
- Secret Manager rotation: `SECRET_ROTATE` to Pub/Sub, Secret Manager never changes the value; min period 1 h.
- Secret Manager best practices: secret-level bindings, automatic replication unless location requirements, pin versions, disable before destroy, avoid expiration on production secrets, Data Access logs for AccessSecretVersion, avoid env vars and files, regional secrets for residency.
- Parameter Manager: versions up to 1 MiB; `__REF__()` references; the parameter's own principal needs Secret Accessor; max 15 references; referenced secret must not be YAML/JSON.
- Secret Manager add-on for GKE: provider `gke`, rotation flag `--enable-secret-manager-rotation` (≥ 1.32.2-gke.1059000), no sync to Kubernetes Secrets, regional secrets supported only in the cluster's region, no Windows nodes, principal:// binding for the KSA.
- Certificate Manager overview: Google-managed (public, CA Service), self-managed; DNS vs load balancer authorization; certificate maps on global ALB / proxy NLB; advance provisioning.
- Short-lived credentials: Token Creator for access tokens, OpenID Token Creator for ID tokens; default 1 h, up to 12 h with `allowServiceAccountCredentialLifetimeExtension` (REST API only, not gcloud); impersonated tokens have no refresh token.
- Org policy constraints: key expiry values 1h…2160h (720h exists), new keys only; key exposure response `DISABLE_KEY` / `WAIT_FOR_ABUSE` (default DISABLE_KEY when unset); key creation constraint also blocks HMAC keys.
- WIF: AWS provider with `attribute.aws_role`; Azure through OIDC issuer `https://sts.windows.net/TENANT_ID` and application ID URI; credential configuration file contains no secret; GitLab.com issuer `https://gitlab.com`, condition on `namespace_id` (+ `environment`); **HCP Terraform requires impersonation**.
- Artifact Analysis: continuous analysis only for images **pulled** within 30 days; digest-based scanning; malicious packages reported as CRITICAL; only publicly monitored packages; Windows Server containers not supported; Pub/Sub topics `container-analysis-occurrences-v1` / `-notes-v1`, payload = name, kind, notificationTime (no severity).
- Privileged Access Manager: entitlements with max duration, justification, approvers; bindings removed at grant end (multi-level approvals are Preview, not used).

## Doubts
1. **Course discrepancy (chapter 23, short-lived credentials table):** the course says a last-resort key should be "stored in Secret Manager". The IAM page "Best practices for managing service account keys" says *not* to store keys in Secret Manager (the app already needs an identity to reach it). The course should be corrected; no question relies on it.
2. **Course discrepancy (chapter 22, 2.4.1 table):** the course says images "pushed or pulled in the last 30 days" are re-analyzed; the current overview says "pulled within the last 30 days". `aa-not-pulled-stale` follows the docs.
3. The container scanning overview says "scanning is disabled by default for packages pushed to Artifact Registry repositories" while enabling the API starts scanning new images; the wording is unclear (it may concern non-container packages), so no question tests the default per-repository state.
4. Not verified on a fetched page, used only from general knowledge and kept to well-established facts: Compute Engine Google-managed SSL certificates don't support wildcards; mTLS via trust config + server TLS policy on the target proxy (`cm-mtls-partner-ca`); `options.secretEnv` exists in Cloud Build build options (`bt-step-scoped-secret`, as a distractor); BuildKit `--secret` / `RUN --mount=type=secret` (`bt-buildkit-secret-mount`); the "not a valid built-in substitution" error wording (`bt-double-dollar`); `gcloud artifacts docker images describe --show-package-vulnerability`; the Container Analysis Occurrences Viewer role; `vulnerability.fixAvailable` field; signBlob with Token Creator on itself for V4 signed URLs; GitLab `environment` claim accepted in the condition (taken from the WIF pipelines page example).
5. The GKE Secret Manager add-on page was fetched via its docs.cloud.google.com URL; I added "| Secret Manager |" to its title by analogy with the other pages (the tool returned the title without the product segment). Same for "Create rotation schedules in Secret Manager | Google Cloud Documentation", kept as returned.
6. `cm-certificate-map-tenants`: the explanation says a target proxy accepts "a small number" of directly attached certificates without quoting the limit, which I did not verify.
