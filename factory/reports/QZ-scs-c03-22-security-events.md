# QZ-scs-c03-22-security-events — report

File: `content/scs-c03/quizzes/22-security-events.yaml` (10 questions; 2.2.1 ×2, 2.2.2 ×2, 2.2.3 ×2, 2.2.4 ×3, 2.2.5 ×1). `check-quiz` → 0 problem(s), 0 warning(s).

## Verified (WebFetch, 2026-12-05)
- S3 Object Lock: governance bypass (`s3:BypassGovernanceRetention` + header), compliance mode, legal hold, delete markers still allowed (simple DELETE → 200 + marker; versioned DELETE → 403).
- GuardDuty Extended Threat Detection: 24-hour rolling window, always Critical, on by default at no extra cost; suppression-rule archives are excluded, **manual archives are still used as signals**.
- Role session revocation (`AWSRevokeOlderSessions`, `aws:TokenIssueTime` absent for long-term keys; Identity Center roles revoked in Identity Center).
- Security group connection tracking (untracked flows interrupted immediately; tracked ones continue; NACL to cut).
- CloudTrail event history (90 days, per Region), userIdentity fields, record contents (errorCode, userAgent, readOnly).

## Doubts / not verified
- Q6: the IMDS page doesn't itself describe SSRF; the SSRF/IMDSv2 link is from the AWS Security Blog it points to and from the chapter.
- Q9: `sts:GetCallerIdentity` needing no permission (so it succeeds for any valid key) is general knowledge, not re-fetched.

## Chapter issues (not edited)
- **Contradiction with the bank**: the exam trap says "The forensic order is isolate, capture memory, snapshot", but mock `scsc03-2a-memory-before-isolation` (and the forensics orchestrator described in ch. 21) capture memory **before** isolation. Align the chapter.
- "Snapshots encrypted with the default AWS managed key cannot be shared: copy them with a customer managed key first": the EBS page now also allows associating a customer managed key with the snapshot (see the ch. 21 report).
- ETD: worth adding that manually archived findings remain signals, unlike suppression-rule archives.
