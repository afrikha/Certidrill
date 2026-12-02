# QZ-gcp-pcse-51-compliance — report

File: `content/gcp-pcse/quizzes/51-compliance.yaml` (10 questions, English only). Check: `npx tsx factory/check-quiz.ts gcp-pcse 51-compliance` → 0 problem(s), 0 warning(s).

Objectives: 5.1.1 (q3), 5.1.2 (q1), 5.1.3 (q2, q4, q7, q8), 5.1.4 (q5, q6), 5.1.5 (q9, q10). Multi: q7 (choose two), q10 (choose three).

## Overlap with the bank
The 69 mock-exam questions of 5.1.x cover most decisions of the chapter. Candidates dropped because another bank question already tests the same decision: restricted VIP with no default route (2c), PAM just-in-time with approval (1c), public access prevention (1c), `compute.restrictNonConfidentialComputing` deny list (3b). q6 (separate Shared VPC network for the CDE) is close in theme to `gcppcse-2b-ntier-pci-isolation`, but it tests a different decision (a second network in the same host project; a service project attaches to one host project only).

## Facts checked (docs.cloud.google.com, 2026-12-01)
- Access Transparency is "a default security control for every Google Cloud organization" (Enabling Access Transparency). This conflicts with Access Approval overview, which still says you must enable Access Transparency before enabling Access Approval. q4 and q9 use the "on by default" wording.
- `_Required` bucket: 400 days, not configurable (Quotas and limits). The `_Required` sink routes Access Transparency logs (Route log entries).
- SCC data residency: enabled when SCC is activated for an organization; without it, SCC "doesn't restrict your data to any particular location". The page also says the configuration "can be changed" for Standard and Premium without saying what changes. So q8 does not claim that residency can't be enabled later.
- Access Approval: requests can be auto-approved for time-sensitive outages, except for some boundaries. q9 says Google personnel "must obtain the approval" and gives no absolute guarantee.
- `gcp.resourceLocations`: new resources only, no detection of existing violations, global resources not covered, "not a data storage commitment", `in:eu-locations` includes `EU` (Restrict resource locations).
- Shared VPC: a host project can hold several Shared VPC networks, and a service project attaches to one host project only.

## Doubts / chapter issues
- Chapter 51, compliance-controls table: "Access Approval — Requires Access Transparency" is still correct, but Access Transparency is now on by default. A note "on by default; verify in IAM > Settings" would help.
- Chapter 51, compliance-controls, "Regionalization": it says "Security Command Center data residency (`eu`, `us`, `sa` locations)" without saying that it is set when SCC is activated. Suggest adding that.
- Chapter 51, control-mapping: the chapter is correct that Data Access logs are off by default except BigQuery. The doc now says "except some BigQuery services".
- The domain-restricted-sharing page now lists `iam.managed.allowedPolicyMembers` (managed constraint) next to the legacy `iam.allowedPolicyMemberDomains`. The chapter table names only the legacy constraint. Not used in the quiz.
- The first fetch of `organization-policy/restricting-domains` failed. The page was read at `organization-policy/restrict-domains`.
- The web fetch hourly limit was hit once. Fetches resumed after the hour.
