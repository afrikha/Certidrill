# Q-gcp-pdbe-2b — questions report (2026-12-01)

## Result
- 56 questions in `content/gcp-pdbe/questions/manage/`, prefix `gcppdbe-2b-`: 8 each for 2.3.1, 2.3.2, 2.3.3, 2.3.4, 2.4.1, 2.4.2, 2.4.3.
- Types: single 45, multi 11 ("Choose two.", 5 options, no scoring NOTE because `multi` is all_or_nothing). Difficulty: 11 easy, 28 medium, 17 hard. Single answers: a 11, b 11, c 12, d 11.
- `CERT=gcp-pdbe npx tsx factory/validate.ts --prefix gcppdbe-2b-` → 56 files, 0 problem(s); `npm run content:validate -- --cert gcp-pdbe --prefix gcppdbe-2b-` → 0 problem(s), 0 warning(s).
- No existing gcp-pdbe question covered these objectives when the batch was written (only 2a files for 2.1/2.2 were appearing in parallel). Every reference was fetched on docs.cloud.google.com.

## Doubts and deviations
- **Profile trap outdated**: the profile says "storage auto-increase cannot shrink". Cloud SQL now documents a manual **storage shrink** (all editions, requires downtime; "About storage shrink", release notes 2026-04-06, stage not printed). No question claims storage cannot be reduced; the auto-increase question uses only the limit flag. Suggest updating the profile.
- **Cloud SQL export bucket role**: the pages disagree (best practices: `roles/storage.objectCreator` for export; SQL dump/CSV pages: `storage.objectAdmin`). The question asks only which identity needs the role (instance service account) and uses objectAdmin as the SQL dump page does.
- **Cloud SQL enhanced backups** (GA 2025-12-16): survival of backups when the workload project is deleted is only implied (CMEK note); the question relies on the vault's enforced minimum retention and PITR from the vault, both documented.
- **Bigtable editions** (Enterprise / Enterprise Plus, GA 2026-04-22) change backup retention limits and node scaling (2x node scaling on Enterprise Plus needs even counts). Questions avoid edition-specific limits; the autoscaling multi uses even node counts (4/40) and the 10 % min/max rule.
- **Bigtable hot backups**: documented on the backups overview without a Preview label; automated hot-backup policies GA 2026-11-06. On-demand hot backup stage not printed — used as the correct answer of `gcppdbe-2b-bigtable-hot-backup`; check if in doubt.
- **Spanner incremental backups**: require Enterprise or Enterprise Plus edition (backups overview); launch stage not printed in the release-note excerpts read. Pre-splitting GA (2025-04-28) and managed autoscaler including asymmetric read-only autoscaling GA (2025-02-11) verified.
- **Firestore 500/50/5 rule** not found on the current best-practices page (only "ramp up gradually"): not used.
- **Datastream** now lists Spanner and MongoDB as sources; used only as a distractor for Spanner export.
- **2.4.3 vs 4.1.3/4.1.4** (task 4b): replication questions here test strategy choices (routing consistency, cascading replicas, read-only replicas, CDC to BigQuery, secondary clusters, Firestore location); 4b may test replica deployment of the same products — reviewers should check for overlap.
