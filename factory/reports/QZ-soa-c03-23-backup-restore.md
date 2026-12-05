# QZ-soa-c03-23-backup-restore — report

File: `content/soa-c03/quizzes/23-backup-restore.yaml` (10 questions; 2.3.1 ×4, 2.3.2 ×1, 2.3.3 ×2, 2.3.4 ×3; multi at positions 9 and 10). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
- S3 Versioning, Deleting object versions, AWS Backup Vault Lock, Aurora backtracking, EBS Recycle Bin, EBS Snapshots Archive, DR options in the cloud (whitepaper), Aurora Global Database switchover/failover.

## Doubts / unverified
- Q6: "an overwrite makes the previous object noncurrent" is standard S3 behavior but the fetched pages state it only indirectly; the null version ID part is verified.
- Q4/Q9: the Recycle Bin page doesn't say explicitly that the rule must exist before deletion (implied); the stems state that the rule exists and matches.
- Q9: archive restore time and the 90-day minimum charge were not fetched; the question uses only "up to 75 % cheaper for 90+ days" and "restore to standard before use".
- A question on "the previous version becomes current after deleting the current version ID" was dropped: the fetched page doesn't confirm it.

## Chapter remarks
- Aurora Global Database: the chapter's "switchover typically under 30 seconds on recent versions" matches (Aurora MySQL 3.09+, Aurora PostgreSQL 16.8/15.12/14.17/13.20+).
- DR whitepaper classes Global Accelerator traffic-dial changes as control plane operations; the mock question `soac03-2c-dr-ga-traffic-dial` uses the traffic dial for planned maintenance (fine for a planned move, but not a data-plane failover; worth keeping in mind if that question is revised).
- Backtrack: also Aurora MySQL 8.4 (versions 2, 3, 8.4), and cross-Region read replicas can't be created from a backtrack-enabled cluster; the chapter doesn't mention these limits (not wrong).
- No mock-exam question found wrong.
