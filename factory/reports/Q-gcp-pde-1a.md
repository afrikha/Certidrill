# Report Q-gcp-pde-1a (GCP-PDE, domain design, objectives 1.1.1 to 1.1.6)

42 standalone questions in `content/gcp-pde/questions/design/gcppde-1a-*.yaml`: 7 per objective, single 34 / multi 8,
difficulty 8 easy / 21 medium / 13 hard. English only, `status: draft`. No other gcp-pde question existed when the
batch was written, so there was nothing to check for overlap. Checks: `CERT=gcp-pde npx tsx factory/validate.ts --prefix gcppde-1a-`
and `npm run content:validate -- --cert gcp-pde --prefix gcppde-1a-` both report 0 problem(s).

## Pages fetched (2026-12-01) and used as references
BigQuery IAM roles; BigQuery CMEK; data masking intro; column-level access control intro; row-level security intro;
authorized datasets; AEAD encryption concepts; BigQuery locations; resource hierarchy; time travel and fail-safe;
manage partitioned tables; Sensitive Data Protection transformation reference and discovery overview; Pub/Sub message
storage policies; Restrict resource locations; domain-restricted sharing; organization policy constraints; Cloud KMS
key rotation; Cloud KMS Autokey (read, not cited); Dataflow CMEK; VPC Service Controls overview; Assured Workloads
overview; Bucket Lock; Cloud Audit Logs overview; Configure log buckets.

## Doubts and facts not fully confirmed on a fetched page
- Reference title of the SDP "Transformation reference" page: the fetch returned only "Transformation reference"; I used
  "Transformation reference | Sensitive Data Protection | Google Cloud Documentation" to match the site's pattern. Check it.
- `enc-external-key-manager`: that BigQuery accepts Cloud EKM keys as CMEK was not on the fetched part of the BigQuery CMEK
  page (truncated); Key Access Justifications is confirmed by the Assured Workloads overview. Widely documented, but check it.
- `loc-cross-location-join`: cross-region dataset copy with BigQuery Data Transfer Service was not on a fetched page
  (the locations page excerpt didn't cover it).
- `loc-orgpolicy-existing-bucket`: Cloud Storage has a bucket relocation feature whose launch stage I didn't check. The
  question offers no relocation option and doesn't claim that bucket locations are immutable, but a reviewer should check
  that "new bucket + Storage Transfer Service" is still the expected answer.
- `pii-date-shifting`: date shifting with an entity ID as context (same shift for all dates of a patient) is from
  memory; the fetched excerpt confirmed only that date shifting preserves sequence and duration.
- `enc-dataflow-cmek-service-agents`: the docs name the Dataflow service agent and the Compute Engine service agent; the
  claim that the worker service account doesn't need the key role relies on that list.
- `reg-retention-then-delete`: lifecycle Delete rules not deleting objects before the retention period ends is from
  memory (the Bucket Lock page confirms only that retained objects can't be deleted).
- `loc-taxonomy-region`: the fetched page says a taxonomy "can be replicated" to another location; the mechanism wasn't checked.
- The `gcp-pde` profile lists Dataflow as "Dataflow"; the course chapter's `gcloud ... --dataflow-kms-key` flag was not
  reused (the Dataflow CMEK page documents SDK pipeline options only).
