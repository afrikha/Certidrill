# QZ-clf-c02-36-storage-services — report

Quiz: `content/clf-c02/quizzes/36-storage-services.yaml` (10 questions, 8 single + 2 multi; Q8, Q10 multi). Check: 0 problem(s), 0 warning(s).

Objectives: 3.6.1 (Q2), 3.6.2 (Q1), 3.6.3 (Q3, Q6), 3.6.4 (Q4), 3.6.5 (Q5, Q8), 3.6.6 (Q9), 3.6.7 (Q7), 3.6.8 (Q10).
Mock-exam coverage of 3.6.x is dense (31 questions). Decisions chosen to differ: S3 object definition, file storage type, One Zone-IA for re-creatable data, instance store for a rebuildable cache, FSx for OpenZFS, S3 Standard for short-lived objects (minimum-duration trap), multi-step lifecycle rule, EFS + FSx for Windows together, Volume Gateway stored volumes, AWS Backup + Elastic Disaster Recovery together.

## Facts not shown on the pages fetched

- Q6: Intelligent-Tiering moves objects to the Infrequent Access tier only after 30 consecutive days without access, and its Frequent Access tier costs the same as S3 Standard. The storage-class page fetched confirms no minimum duration and a per-object monitoring fee; the 30-day threshold is general knowledge (explanation says "a period without access longer than 10 days").
- Q7: "retrieval within 12 hours" for Deep Archive comes from the chapter; the storage-class page fetched only says "hours".
- Q10: that AWS Elastic Disaster Recovery is open to new customers (the "What is" page fetched does not say; no closure notice known) and that AWS Application Migration Service is for migration rather than ongoing DR (page not fetched).

## Chapter remarks (not edited)

- 3.6.6 table: "Volume Gateway — volumes backed up as EBS snapshots". The current Volume Gateway "What is" page says point-in-time snapshots are stored in Amazon S3 and does not mention EBS (they can be restored as EBS volumes). Consider "point-in-time snapshots in AWS (restorable as EBS volumes)".
- 3.6.3 table: Glacier Deep Archive "within 12 hours" is not on the storage-class overview page (it says "hours"); keep only if confirmed on the Glacier retrieval page.
- Instance store: the instance-store page fetched no longer states data-loss conditions itself (moved to a separate data-persistence page); the chapter statement is still consistent with AWS guidance.

No mock-exam question found wrong for these objectives.
