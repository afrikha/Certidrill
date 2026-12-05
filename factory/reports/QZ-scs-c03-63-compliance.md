# QZ-scs-c03-63-compliance — report

File: `content/scs-c03/quizzes/63-compliance.yaml` (10 questions, English only). Check: `npx tsx factory/check-quiz.ts scs-c03 63-compliance` → 0 problem(s), 0 warning(s).

Coverage: 6.3.1 (q2, q4, q6, q8, q10), 6.3.2 (q1, q5, q9), 6.3.3 (q3, q7). Positions 6–10: multi, dragdrop, single, multi, single. None of the 24 mock-exam questions of 6.3.x is repeated (new decisions: proactive mode does not block, Config.1 / WARNING from missing recording, Artifact organization agreement, organization pack per Region + config-multiaccountsetup, custom lens, Artifact reports-only policy + notifications, new Security Hub automation rule in the home Region creating Jira tickets).

## Verified (pages fetched 2026-12-05)
- Proactive rules neither remediate nor prevent deployment (Components of an AWS Config Rule).
- Organization conformance packs: Regional API call; ExcludedAccounts; delegated admin for `config-multiaccountsetup.amazonaws.com`; delivery bucket prefix `awsconfigconforms`; members cannot modify (PutOrganizationConformancePack, organization APIs page).
- Artifact: free reports; organization agreements accepted only from the management account, all features required, cover existing and future accounts; managed policies AWSArtifactReportsReadOnlyAccess / AWSArtifactAgreementsFullAccess; email notifications sent through AWS User Notifications (notification hubs must be selected first).
- Security Hub CSPM: Config.1 FAILED + WARNING findings without recording; CSPM automation rules only update ASFF fields, per Region.
- New Security Hub automation rules: OCSF criteria, Comment/SeverityId/StatusId, tickets for Jira Cloud and ServiceNow ITSM; with Region aggregation, created only in the home Region and applied to linked Regions.
- Custom lenses (own pillars, questions, best practices, shareable); WA Security Pillar sample conformance pack exists.

## Unverified / doubts
- q8 names the `StartResourceEvaluation` API (from the chapter; not on the fetched page). AWS Config proactive evaluation API names were not re-fetched.
- q2: "hybrid" is described as a trigger type, not an evaluation mode (the fetched page lists change, periodic and hybrid triggers) — consistent.
- Statement in q6 that `config.amazonaws.com` delegation serves aggregators comes from the chapter (not re-fetched).

## Chapter remarks (`63-compliance.en.md`)
- Artifact notifications row ("filter by category and series, up to 20 verified addresses") could not be verified; the current page says notifications are delivered **through AWS User Notifications** and require selecting notification hubs first — the chapter does not mention this dependency. Worth adding.
- The auditor IAM policy uses condition keys `artifact:ReportSeries` / `artifact:ReportCategory`: not verified (the Service Authorization Reference page did not render, and the Artifact managed-policies page does not mention them). Please check.
- Security Hub CSPM automation rules: the page says "maximum of 100 automation rules for each administrator account" and rules are Region-specific; the chapter's "up to 100 per administrator account, per Region" is plausible but the "per Region" part is not stated as a quota on that page (the new Security Hub page does say 100 per account per Region).
- No error found otherwise.
