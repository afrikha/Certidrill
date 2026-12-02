# Q-gcp-pcse-5b — report

27 questions in `content/gcp-pcse/questions/compliance/gcppcse-5b-*.yaml`: 5.1.4 ×14, 5.1.5 ×13. Single 22, multi 5 (Choose two, no scoring NOTE: multi is all-or-nothing). Difficulty easy 5 / medium 14 / hard 8. Single answers a 5 / b 5 / c 6 / d 6. English only.
Validation: `CERT=gcp-pcse npx tsx factory/validate.ts --prefix gcppcse-5b-` → 27 files, 0 problem(s); `npm run content:validate -- --cert gcp-pcse --prefix gcppcse-5b-` → 0 problem(s), 0 warning(s).

## Overlap checks
- Stems of `access/`, `boundary/` and the 5a files present on disk were read. Dropped: `compute.restrictVpcPeering` (already in `2b-vpc-org-policy-baseline`), Shared VPC host restriction (`2b-vpc-shared-vpc-constraints`), deny policy with exception for deletions (`1b-deny-project-deletion`), VM Manager Patch for patch evidence (`5a-tn-vm-manager-patch`, written in parallel; my multi was rewritten to Artifact Analysis + Binary Authorization).
- Near-neighbours kept: `reduce-scope-multi` uses Private Service Connect instead of peering as one of two answers (2b-ntier-pci-isolation tests PSC for CDE isolation in a single question); `locked-log-bucket` locks a **log** bucket (5a tests Cloud Storage Bucket Lock).
- Inside the batch, three questions route logs to a bucket with longer retention (`admin-activity-7-years`: _Required is fixed at 400 days; `policy-denied-retention`: Policy Denied logs are not in _Required; `audit-coverage-multi`: Data Access in _Default 30 days). The deciding fact differs each time, but a reviewer may want to drop one.

## Doubts
- **PCI DSS scope wording**: the fetched Google pages define the CDE as including systems that provide security services (IAM) and segmentation; "connected-to / security-impacting systems" is PCI SSC vocabulary, not quoted from Google. `scope-connected-multi` relies on it (CI/CD identity with deploy rights and the KMS key project in scope).
- `tokenize-analytics`: "encrypted PAN still in scope" is stated simply as "the projects would still store the PANs"; PCI DSS has nuances for encrypted data when the entity has no key access. The stem gives the analysts no key access in option b, so a pedantic candidate could argue; the deciding element remains that tokens, not PANs, reach the analytics projects.
- `hipaa-unsupported-service`: correct answer uses `gcp.restrictServiceUsage`; that constraint only supports some services. The stem does not name the product, so it is assumed supported.
- `hipaa-baa-first`: the console path to accept the BAA (support.google.com/cloud/answer/6329727) was not fetched; options avoid the path. Distractor "Google's HIPAA certificate" is reasoned (no HIPAA certification exists), not quoted.
- `compliance-manager-pci`: Compliance Manager overview page states no launch stage; SCC release notes give monitoring and auditing GA on 2025-11-07 and Premium support at organization level on 2025-11-03. PCI DSS 4.0 is in the Premium built-in frameworks list. SCC Enterprise is a distractor (deprecated, shutdown 2027-05-21).
- `aw-analyze-move`: the compliance analysis is documented as the REST method `analyzeWorkloadMove` (no gcloud command shown); the option describes it without a command. The "organization policy simulator" distractor is a real feature; its explanation (does not check product support of a control package) is reasoned.
- `flow-logs-cde`: Packet Mirroring distractor reasoning (copies payloads, more cost and more data in scope) is not quoted from a page.
- `admin-activity-7-years`: "projects don't inherit bucket retention" in the explanation of option c is reasoned; the fetched quotas page only says _Default retention is fixed at 30 days for folders and organizations.
- `exempt-batch-sa`: "Data Access entries are written for the project that owns the bucket" is general Cloud Audit Logs behaviour, not quoted from the fetched page.
- Reference titles come from WebFetch; `PCI DSS - Compliance | Google Cloud | Google Cloud` is the title as returned (doubled suffix). Two references use canonical URLs reported by the redirecting pages: `organization-policy/restrict-services`, `organization-policy/reference/org-policy-constraints`.
