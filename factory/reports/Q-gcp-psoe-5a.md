# Q-gcp-psoe-5a — report

42 questions in `content/gcp-psoe/questions/response/`, prefix `gcppsoe-5a-`, 6 per objective 5.1.1–5.1.7.
Types: single 34, multi 8. Difficulty: 9 easy / 21 medium / 12 hard. English only.
Check: `CERT=gcp-psoe npx tsx factory/validate.ts --prefix gcppsoe-5a-` → 0 problem(s); `content:validate` → 0 problem(s), 0 warning(s).

## Pages fetched (2026-11-30/12-01)
VPC firewall rules; Enable and use Vulnerability Assessment for Google Cloud; Compliance Manager overview; Investigate and respond to threats (SCC); Disable and enable service accounts; Create archive and standard disk snapshots; Investigate alerts (SecOps); Cloud Audit Logs overview; Configure log buckets; Track case tasks; Overview of attack exposure scores and attack paths; Best practices for using service accounts securely; Public access prevention. The GTI SecOps integration page and "Understand search" are too large: only their titles/metadata were readable, so they are cited as general references.

## Doubts / deviations
- **Course chapter 51 disagrees with the docs on Vulnerability Assessment for Google Cloud**: the chapter says "Premium"; the docs say Standard (weekly scans, Critical only, manual enablement) and Premium (about every 12 h, Critical and High, enabled automatically). Findings also become INACTIVE when a VM is stopped (used in `va-inactive-stopped-vm`). The chapter's table should be corrected by its owner.
- **Firewall changes apply only to new connections** (docs: existing connections persist). The chapter's quarantine section doesn't say so; `existing-connections-persist` tests it. Worth adding an Exam trap to chapter 51.
- Facts from general knowledge, not fetched: `authenticationInfo.serviceAccountKeyName` audit field; container writable layer stored on the GKE node boot disk; Kubernetes label-based pod quarantine (ReplicaSet orphaning + deny-all NetworkPolicy); IAP TCP forwarding range `35.235.240.0/20`; Cloud Storage bytes-sent metrics in Cloud Monitoring; VM Manager reports needing the OS Config agent; misconfiguration findings auto-INACTIVE when fixed; GTI hash lookup/relationships behavior (GTI docs not fetched). Reviewer should spot-check these.
- Some references are generic for the point tested (e.g. `udm-search` for the retrohunt/detection-engineering question, `case tasks` for the post-incident review, `audit` for the severity and phishing questions) because the more specific pages were not fetched to save the fetch budget.
- `post-incident-review-multi` is a "Choose three" (6 options) question, rated easy.
- Correct answers lean to option b (12 singles); shuffle is on, so display order is randomized.
