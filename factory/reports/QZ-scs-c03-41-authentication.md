# QZ-scs-c03-41-authentication — report

File: `content/scs-c03/quizzes/41-authentication.yaml` (10 questions; `check-quiz` 0 problem(s), 0 warning(s)).

## Coverage

| # | Objective | Type | Difficulty | Decision tested |
| --- | --- | --- | --- | --- |
| 1 | 4.1.2 | single | 1 | Role chaining caps the session at 1 hour |
| 2 | 4.1.1 | single | 1 | Cognito federated users get MFA from their IdP |
| 3 | 4.1.1 | single | 2 | M2M: confidential app client, client credentials grant, custom scope |
| 4 | 4.1.3 | single | 2 | Cognito PKCE: only S256 (`plain` gives invalid_request) |
| 5 | 4.1.3 | single | 2 | Cognito redirect_uri must be a registered callback URL |
| 6 | 4.1.3 | multi | 3 | Identity Center: re-created SCIM group (reassign) + encrypted assertions (unsupported) |
| 7 | 4.1.2 | dragdrop | 3 | STS operations: GetSessionToken, AssumeRoleWithSAML, AssumeRoleWithWebIdentity, AssumeRole |
| 8 | 4.1.1 | single | 3 | Identity Center MFA: always-on + register at sign in |
| 9 | 4.1.2 | ordering | 3 | OIDC federation for a third-party CI (provider, trust, jobs, delete keys) |
| 10 | 4.1.1 | multi | 3 | Cognito adaptive authentication: MFA Optional + full-function threat protection |

Mock-exam decisions avoided (bank read for 4.1.x): NameID mismatch, customer managed policy missing, protected role, Domain Users, failed MFA events, AD Connector ports/RADIUS, AssumeRoot endpoint, presigned URL limits (Lambda, leak, KMS, VPCE, POST, signatureAge), identity pools, SPA PKCE without secret, email MFA plan, passkeys, context-aware to always-on, GetSessionToken for CLI MFA (4.2.4), etc.

## Verified (pages fetched 2026-12-05)

IAM roles (role chaining 1 hour, DurationSeconds above 1 hour fails); Compare AWS STS credentials (callers, durations, MFA support, GetFederationToken/GetSessionToken restrictions); Request temporary security credentials (AssumeRoleWithWebIdentity for CI such as GitHub Actions, unsigned calls); Cognito MFA (federated users, Optional required for adaptive responses in full-function mode, email MFA with Essentials or Plus and SES); Cognito scopes/M2M (confidential client, client credentials or GetClientToken, access token with custom scopes, Cognito authorizer); Cognito authorization endpoint (registered HTTPS redirect_uri, S256 only, invalid_request/invalid_scope); Identity Center troubleshooting (re-created users/groups get new IDs, remove and reassign; encrypted assertions unsupported; NameID email matching username; no JIT); Identity Center MFA device enforcement (four options, default, email OTP not industry standard, context-aware trusted device bypass).

## Not fetched / doubts

- Q1: that instance profile credentials followed by AssumeRole count as role chaining is well-established, but the fetched page gives a user-to-RoleA-to-RoleB example only.
- Q10: the name "audit-only" mode of threat protection is not on the fetched MFA page (it names full-function mode). Adaptive MFA for users without a registered factor relies on their verified email; the stem states every customer has one.
- Q5: the fetched page does not name the `redirect_mismatch` error; the question avoids the error name and relies on "must be pre-registered".
- Q6: the troubleshooting page says reassigning "updates the permission set with the new identifier"; that reprovisioning alone does not fix it is an inference from the documented fix.

## Chapter remarks (not edited)

- Troubleshooting table: "Cognito `redirect_mismatch`" is not documented on the current authorization endpoint page (it documents invalid_request, unauthorized_client, invalid_scope, server_error, login_required); consider wording it as "redirect URI not registered".
- Troubleshooting table: the Identity Center fix for a re-created group says "remove and re-add the assignment" — matches the page. The page also requires NameID format `email`; the chapter says "align NameID" only.
- STS table: the comparison page now lists `GetScopedCredentials` (scopes down an existing session, cannot outlive it); not in the chapter. Check whether it belongs to the exam scope before adding it.
- Presigned URLs: the chapter's `s3:authType` (`REST-QUERY-STRING`) could not be confirmed on the S3 pages fetched (the presigned URL page documents only `s3:signatureAge` and network keys); the S3 Service Authorization Reference was not fetched.
