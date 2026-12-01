# QZ-gcp-pcse-12-service-accounts — notes

`content/gcp-pcse/quizzes/12-service-accounts.yaml`: 10 questions, English only, `draft`. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 1.2.1 (q5, q9), 1.2.2 (q1), 1.2.3 (q3, q6), 1.2.4 (q2, q8), 1.2.5 (q4), 1.2.6 (q10), 1.2.7 (q7). Types: 8 single, 2 multi (q7, q10, choose two), both in positions 6–10.
Decisions not used by the 42 mock-exam questions of 1.2.x: no service account for humans, lost key can't be downloaded again, Service Account User on the one account to deploy, enabling `iamcredentials.googleapis.com`, keeping service agent roles, cross-project role grant vs attach constraint, actAs + resource creation as escalation, expiry constraint not retroactive, GKE node service account, Azure direct resource access + credential configuration file.

## Chapter vs current Google docs (fix in the chapter, not done here)

- **`iam.disableCrossProjectServiceAccountUsage`** (section protect-service-accounts). "Attach service accounts to resources" says the constraint is **enforced by default** and **can only be configured at the project level**, and that not enforcing it adds a project lien. The chapter only says it "keeps service accounts attachable only in their own project unless you relax it". It should add the default and the project-only scope. The mock question `gcppcse-1a-cross-project-attach-multi` is consistent with this.
- **Deleting a key** (section service-account-keys). "Create and delete service account keys" says deleting a key **doesn't revoke short-lived credentials already issued** from it. To revoke those, disable or delete the service account. The chapter's exam trap ("disabling or deleting that key now") should add this (the mock question `gcppcse-1a-leaked-key-revoke` already relies on it).
- **Service agent roles** (section protect-service-accounts). "Types of service accounts" says not to revoke service agent roles unless a role recommendation suggests it. "Service agents" adds "Do not grant service agent roles to any principals except service agents". The chapter could add this second rule.
- **GKE node service account**. "Best practices for hardening your cluster's security" requires `roles/container.defaultNodeServiceAccount` for custom node service accounts and says GKE uses the Compute Engine default account by default. The chapter doesn't mention node service accounts (q9 relies on the hardening page and the chapter's "GKE nodes otherwise fall back to the Compute Engine default account").
- Confirmed: Service Account User only attaches, and Token Creator creates tokens. Don't manage service account access at project or folder level. `actAs` plus running code on a resource gives the account's permissions indirectly. Access tokens last 1 hour by default and up to 12 hours with `constraints/iam.allowServiceAccountCredentialLifetimeExtension`. The key expiry constraint (allowed value `2160h`) applies to newly created keys only. A key file can't be downloaded again. Exposure response is `DISABLE_KEY`/`WAIT_FOR_ABUSE`, and `DISABLE_KEY` is the default since June 16, 2024. For Azure WIF, the issuer is `https://sts.windows.net/TENANT_ID`, the allowed audience is the Application ID URI, the cred config uses `--azure`, and the file contains no private key.

## Not verified on a fetched page

- q4: the fetched page maps only `generateAccessToken` to the Service Account Credentials API, so the quiz names only that method. The STS role in option b comes from the chapter.
- q6: the fetched pages say the cross-project constraint governs **attaching**. None says in so many words that granting a role on another project's resource stays allowed (standard IAM behaviour).
- q10: Cloud Storage support for direct resource access by federated principals was taken from the generic step "grant a role on the target resource". The supported-products list was not fetched.
- The WebFetch hourly limit was hit once; the work waited and resumed.
