# QZ-gcp-psoe-51-containment-investigation — report

File: `content/gcp-psoe/quizzes/51-containment-investigation.yaml` (10 questions, 2 multi in 6–10). Check: 0 problem(s), 0 warning(s).

## Facts verified (fetched 2026-12-01)
- Cloud Audit Logs: Admin Activity always written; Data Access disabled by default except BigQuery.
- IAM example logs: `GenerateAccessToken` (iamcredentials) is a Data Access entry; with impersonation, `principalEmail` is the service account and `serviceAccountDelegationInfo.firstPartyPrincipal` the creator; some services don't log the creator; `serviceAccountKeyName` names the key.
- Triage Agent: doesn't process alerts from the SOAR connector; doesn't queue (alerts past the hourly quota, 100 automatic/100 manual, are skipped); triggered by log type; not FedRAMP compliant.
- GTI Private Scanning: files not shared with third parties, reports never visible outside the org, multi-sandbox detonation, retention usually 24 h, paid offering; no multi-AV partner verdicts.
- DTM alert statuses (Open: New, Read, In Progress, Escalated; Closed: Resolved, No Action Required, Duplicate, Not Relevant, Tracked Externally) and meanings.
- Cloud Run rollback: `gcloud run services update-traffic SERVICE --to-revisions REVISION=100`; only revisions at 0% traffic can be deleted.
- Public access prevention: org policy `storage.publicAccessPrevention` at org/folder/project, inherited; existing grants kept but overridden; adding `allUsers` fails with 412.
- SCC toxic combinations: Critical at attack exposure score >= 10, High below; chokepoints converge attack paths, score >= 10, no cases; case priority change doesn't change finding severity; muted finding stays active. AWS/Azure support is Preview / Enterprise (deprecated) only (not used).

## Doubts / not verified
- Q1 distractor explanations for System Event and Policy Denied logs come from general knowledge, not from the fetched excerpt.
- Q9: "revoke sessions" and checking for MFA bypass rest on the chapter; the DTM pages fetched define statuses only (no compromised-credentials playbook).
- Q3: "refine the monitor" (explanation) rests on the chapter; the Alerts page links to monitor-building guides that were not fetched.

## Chapter / bank issues
- None found wrong against the pages fetched. The chapter's Triage Agent table could add that investigations are not queued (alerts past the hourly quota are skipped).
