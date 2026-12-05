# QZ-scs-c03-42-authorization — notes

`content/scs-c03/quizzes/42-authorization.yaml`: 10 questions, `draft`, English only. Checker: `0 problem(s), 0 warning(s)`.
Objectives: 4.2.1 (q1, q7), 4.2.2 (q2), 4.2.3 (q4, q5, q10), 4.2.4 (q3, q6, q8), 4.2.5 (q9). Positions 6–10: single ×2, dragdrop, multi ×2.

## Chapter vs current AWS documentation (fix in the chapter, not done here)

- **Same-account resource policies naming an IAM user ARN.** The chapter says such a grant "is not limited by an implicit deny in the boundary or session policy". The IAM page "Permissions boundaries for IAM entities" says a grant to an IAM user ARN is not limited by an implicit deny in an identity-based policy or a permissions boundary. But when a user federates with `GetFederationToken` and the resource policy names that IAM user's ARN, the session's requests **are** limited by an implicit deny in the session policy. Only a grant to the federated user session ARN escapes the session policy. The sentence should be split.
- **Identity Center role paths.** The chapter gives `/aws-reserved/sso.amazonaws.com/` only. The Identity Center page "Referencing permission sets in resource policies…" says the path also contains the Region of the instance (`aws-reserved/sso.amazonaws.com/<region>/`), except for us-east-1. It also says that the `AWSReservedSSO_<set>_<suffix>` suffix changes when all assignments are deleted and recreated, so policies should use a wildcard for the suffix. q7 tests this. Adding it to the chapter's IAM paths paragraph would help.
- **Verified Permissions.** The chapter lists `IsAuthorized`, `IsAuthorizedWithToken` and `BatchIsAuthorized`. The authorization page also lists `BatchIsAuthorizedWithToken`, and says batch calls take up to 30 requests for one principal or one resource.
- **Custom policy checks.** These are charged per API request (Access Analyzer overview page). The chapter doesn't mention this, which is fine for the exam.
- **NotPrincipal.** The boundaries page says a `Deny` with `NotPrincipal` always denies principals that have a permissions boundary, and recommends `ArnNotEquals` on `aws:PrincipalArn`. The mock question `scsc03-4b-deny-except-principalarn` agrees with this.

## Not verified on a fetched page

- q1: the Verified Permissions page fetched doesn't state "deny by default" and "forbid overrides permit". They aren't needed for the answer.
- q2: the ABAC tag-protection pattern (Deny `ec2:CreateTags`/`ec2:DeleteTags` with `aws:TagKeys`) comes from the chapter. The reference is the global condition keys page. I didn't fetch a dedicated ABAC page, to save fetches.
- q4: only the `aws:CalledVia` and `aws:ViaAWSService` facts were read on the condition keys page. The explanations for `aws:PrincipalServiceName` and `aws:SourceAccount` (options c and d) are general knowledge.
- q9: the Access Analyzer overview confirms what internal access analyzers find, which resource types they cover, and that they're billed per monitored resource. That an internal access analyzer can be created with the organization as zone of trust from a delegated administrator comes from the chapter. The create page wasn't fetched.
- q8: the "first fix" for each message follows the troubleshooting page's recommendation for each policy type.

## Design notes

- I avoided the 85 mock questions of 4.2.x. The new decisions are: the token-based Verified Permissions API, protecting the ABAC authorization tag key on resources, a session policy implicit deny (with the role-ARN bucket policy trap), `aws:CalledVia` for one service, `check-no-new-access` in CI, the error that names only one denying policy type, the Identity Center role path with Region and suffix, the message-to-fix matching, internal plus external analyzers at least cost, and a multi-policy evaluation where a same-account role-ARN grant succeeds because the boundary allows the action. That last one is the converse of `scsc03-4c-bucket-role-arn-boundary`.
- No preview, retired or closed service is a correct answer.
