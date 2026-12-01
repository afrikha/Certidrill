# Report — Q-gcp-pcse-5a (GCP-PCSE, domain compliance, prefix gcppcse-5a-)

42 standalone questions in `content/gcp-pcse/questions/compliance/` (14 each for 5.1.1, 5.1.2, 5.1.3).
Types: single 34, multi 8 ("Choose two.", 5 options, no scoring NOTE because multi is all_or_nothing).
Difficulty: 9 easy, 21 medium, 12 hard. English only. `factory/validate.ts` and `content:validate` both report 0 problem(s), 0 warning(s).

## Overlap with the bank

- While this batch was being written, batch 5b (objective 5.1.4) appeared in the same folder. Four of my first drafts tested the same decisions as 5b questions, so I replaced them: Compliance Reports Manager for ISO/SOC reports (5b-reports-manager), accepting the BAA before storing PHI (5b-hipaa-baa-first), organization-level sensitive data discovery (5b-discovery-org-scan), and analyzing an Assured Workloads move (5b-aw-analyze-move). The replacements are tn-private-google-access, sr-leaked-key-responsibility, sr-bigquery-paas, and cc-aw-assured-support.
- The `gcp.resourceLocations` questions in 1c test merge and inheritance. 5a-tn-bq-germany-location tests a different decision: whether the BigQuery EU multi-region keeps data in Germany.

## Facts checked on docs.cloud.google.com / cloud.google.com (2026-11-30)

- Access Transparency: on by default for every organization ("default security control"). Logs are read with Private Logs Viewer. Reason codes include THIRD_PARTY_DATA_REQUEST, GOOGLE_INITIATED_REVIEW, and others.
- Access Approval:
  - Access Transparency must be enabled first.
  - Can be enabled on a project, folder, or organization.
  - Requests are notified by email or Pub/Sub.
  - Requests can be auto-approved for outages.
  - IAM roles: Viewer, Approver, Config Editor, Invalidator.
  - Custom signing key: an asymmetric Cloud KMS key, or a Cloud EKM key, with `roles/cloudkms.signerVerifier` granted to the service agent.
- Assured Workloads:
  - Data boundary names: EU Data Boundary / and Support / with Access Justifications; US Data Boundary / and Support.
  - Assured Support requires Enhanced or Premium Support.
  - CMEK is required for CJIS, IL4, and IL5; folder creation does not create keys.
  - Violation exceptions use acknowledge with a justification.
  - Violation emails go to the Legal category of Essential Contacts; resource violations get no emails.
- Key Access Justifications: usable only with Assured Workloads. Reason codes include CUSTOMER_AUTHORIZED_WORKFLOW_SERVICING, which Google recommends allowing.
- CMEK organization policies: restrictNonCmekServices (deny list) plus restrictCmekCryptoKeyProjects (allow list).
- Logging default settings: `gcloud logging settings update --organization --storage-location`. Applies to new buckets only, and bucket location is immutable.
- BigQuery: the EU multi-region stores data in europe-west1 or europe-west4. The `in:de-locations` value group covers europe-west3 and europe-west10.
- Cloud SQL CMEK: the key must be in the instance region, and CMEK can't be enabled on an existing instance.
- Cloud EKM: key material is not cached by Google; data is lost if the key is unavailable; no auto-rotation for manually managed keys; no EKM over VPC in global or multi-region locations.
- Cloud HSM: FIPS 140-2 Level 3.
- Sole-tenant maintenance policies: Restart in place requires on-host maintenance TERMINATE.
- Object holds: releasing an event-based hold resets retention; releasing a temporary hold doesn't.
- Bucket Lock: lifecycle delete still works once retention is met.
- MACsec: 100/400 Gbps circuits; covers only router to Google edge.
- Shared responsibility: Architecture Center page (Risk Protection Program, enterprise foundations blueprint), GKE shared responsibility page, PCI DSS page, HIPAA page (no HHS certification), Cloud SQL maintenance (major version upgrades are customer-initiated).

## Doubts

- `gcppcse-5a-cc-axt-log-reader`: the Access Transparency page says to grant Private Logs Viewer. The Logging access-control page doesn't explicitly say that Logs Viewer can't read Access Transparency logs, only that it lacks private log entries. The explanation for the Logs Viewer option relies on that.
- `gcppcse-5a-cc-aw-eu-support` / `cc-aw-assured-support`: the data boundaries page gives the support-personnel commitment only for the "and Support" packages. That the plain EU and US Data Boundary packages carry no personnel commitment is inferred from the naming and the Free/Premium split.
- `gcppcse-5a-cc-kaj-policy`: launch stage of Key Access Justifications policies is not stated on the overview page; assumed GA because it is part of GA data boundaries. Which boundaries support key-level policies is left generic in the stem ("a data boundary that supports Key Access Justifications policies").
- `gcppcse-5a-tn-bucket-lock-lifecycle-multi`: the soft delete maximum (90 days) was not re-fetched; the distractor explanation says only that soft delete can't be set to 7 years.
- `gcppcse-5a-tn-ekm-external-keys`: the statement that BigQuery doesn't support CSEK was not re-fetched; it is well established but unverified this session.
- Reference titles of the pages fetched through WebFetch are taken from the tool's report of the page title (curl to the docs was blocked from the sandbox).
