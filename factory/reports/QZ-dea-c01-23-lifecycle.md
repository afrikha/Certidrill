# QZ-dea-c01-23-lifecycle — report

File: `content/dea-c01/quizzes/23-lifecycle.yaml` (10 questions, 8 single + 2 multi at positions 6 and 10). Check: 0 problem(s), 0 warning(s).

## Pages fetched (2026-12-05)
UNLOAD (Redshift); Transitioning objects using Amazon S3 Lifecycle; Examples of S3 Lifecycle configurations; Replicating objects within and across Regions; Locking objects with Object Lock; How S3 Intelligent-Tiering works; Point-in-time backups for DynamoDB; Discovering sensitive data with Macie.

## Doubts / unverified
- Q6: the S3 replication page says RTC replicates "99.99 percent of new objects within 15 minutes", but its workload table says 99.9 percent. The quiz uses 99.99% (the chapter's figure and the main sentence of the page).
- Q9: the stem avoids stating Athena's exact behaviour on objects in the Intelligent-Tiering Archive Access / Deep Archive Access tiers (not on a fetched page); it only says they can be read after a restore, which the Intelligent-Tiering page states.
- Q7 option b: that a `PARALLEL OFF` unload still splits files at the 6.2 GB maximum is from the MAXFILESIZE default on the UNLOAD page; the serial-split wording was not quoted directly.
- Q8: that a lifecycle rule cannot remove Object Lock-protected versions (chapter statement) was not verified on a fetched page, so no option relies on it.

## Chapter notes (not edited)
- "Moving data between S3 storage classes": the constraint on chained transitions (an object must spend the minimum duration of Glacier Instant Retrieval, 90 days, before a later transition in the same rule; for example IR at 30 days means Deep Archive at 120 days or later) is not mentioned; Q3 tests it.
- "Expiring data at a given age": the chapter lists `ExpiredObjectDeleteMarker` but not that it cannot be combined with `Days` in the same rule, nor that a `Days` rule only cleans expired delete markers once they meet the age criteria (a separate rule is needed for immediate cleanup). It also does not say that `ExpiredObjectDeleteMarker` and `AbortIncompleteMultipartUpload` rules cannot use tag filters.
- "Protecting data": live replication does not copy existing objects; S3 Batch Replication (and the fact that RTC does not apply to it) is missing.
- "Deleting data": governance-mode bypass (`s3:BypassGovernanceRetention` + `x-amz-bypass-governance-retention:true`) is not covered, although the section discusses Object Lock.
- DynamoDB PITR: the chapter's "recovery period 1 to 35 days (default 35)" matches the current page.
- No mock-exam question found wrong or out of date for 2.3.x.
