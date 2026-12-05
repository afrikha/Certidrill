# QZ-soa-c03-41-security-compliance — report

File: `content/soa-c03/quizzes/41-security-compliance.yaml` (10 questions, 4.1.1–4.1.5 covered; multi at positions 7 and 10). Check: 0 problem(s), 0 warning(s).

## Facts verified (pages fetched)
- Third-party access: role + `sts:ExternalId` (confused deputy).
- Permission sets: Identity Center creates and manages a role per account with the set's policies (the `AWSReservedSSO_` prefix is not on the fetched page; the quiz doesn't use it).
- IAM Access Analyzer: unused access analyzer (roles, keys, passwords, actions; not Regional; org zone), external analyzers Regional.
- RDS: encryption only at creation; encrypted copy of snapshot then restore; no encrypted replica of an unencrypted instance; no restore of unencrypted snapshot to encrypted instance.
- Config remediation with SSM Automation documents.
- `aws:MultiFactorAuthPresent` absent with long-term keys; `BoolIfExists` recommended; `Bool` on missing key = no match.
- KMS cross-account: key policy and IAM policy both required.
- RCPs: limit access to member-account resources by any principal, don't apply to management account or service-linked roles; supported services include S3.
- Trusted Advisor: Basic Support = Service Limits + selected checks, manual refresh of security checks; API and EventBridge only with Business Support+, Enterprise Support, Unified Operations; Developer Support and Business Support discontinued January 1, 2027; Enterprise On-Ramp also discontinued then.
- Config rule `ebs-snapshot-public-restorable-check` (periodic).
- Organization conformance packs: deployed to new accounts, Regional API, recorder required, not modifiable by members.

## Doubts / not verified
- Q41-01: "CloudWatch metrics don't support resource-based policies" (distractor d) is from memory.
- Q41-04: the exact Trusted Advisor check name for unencrypted RDS storage was not verified; the stem describes the finding without naming the check.
- Q41-08: the RCP example with `aws:PrincipalIsAWSService` exception is a standard pattern; the fetched RCP page links to the examples page but doesn't show it.
- Q41-10: aggregator facts (read-only multi-account, multi-Region view) from the chapter, page not fetched.

## Chapter issues (41-security-compliance.en.md)
- Trusted Advisor section: the chapter says Developer Support is discontinued on January 1, 2027; the current page says **Business Support** and **Enterprise On-Ramp** are discontinued on the same date too (Business Support customers move to Business Support+, Enterprise On-Ramp customers to Enterprise Support). Worth adding.
- The chapter says Basic shows "six others, five of them security checks"; the fetched page only says "selected checks in the Security and Fault tolerance categories" without listing them (not contradicted, not confirmed).
- Mock exam: no wrong question found in the objectives' mock questions read (titles/stems only were reviewed).
