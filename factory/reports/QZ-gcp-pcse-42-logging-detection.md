# QZ-gcp-pcse-42-logging-detection — report

File: `content/gcp-pcse/quizzes/42-logging-detection.yaml` (10 questions, 8 single + 2 multi; 4.2.1 ×3, every other objective ×1). Check: 0 problem(s), 0 warning(s).

## Decisions kept away from the mock exam
The bank has about 90 questions on 4.2.x, covering most of the chapter's decisions. The quiz uses others: IAM grant recorded in Admin Activity, Cloud NGFW Enterprise intrusion prevention vs Cloud IDS (detect and act), Pub/Sub Publisher for the writer identity of a SIEM sink, project lien for the project of a locked bucket, `_Default` bucket retention for Data Access logs, Cloud NGFW Layer 7 inspection taking priority over Cloud IDS mirroring, consequences of an intercepting sink on `_Required`, `_Default` and other child sinks, disabling (not deleting) a compromised service account, why denied ingress packets and ICMP don't appear in flow logs / firewall logs, BigQuery export of SCC findings (no backfill; filter on state leaves stale rows).

## Chapter issues against current docs (not edited)
- **Event Threat Detection and BigQuery**: the chapter's trap says ETD "cannot flag BigQuery exfiltration by reads if Data Access logs are off". "Cloud Audit Logs overview" (fetched 2026-12-01) says BigQuery Data Access logs are enabled by default, so this example is weak; Cloud SQL rules (pgAudit / database auditing) or Cloud Storage would be better examples. The ETD overview also says some Cloud SQL and BigQuery exfiltration findings for project-level activations need the Standard-legacy tier in the parent organization.
- **Public resources**: "Cloud Audit Logs overview" says resources granted to `allUsers` / `allAuthenticatedUsers` don't generate audit logs; the chapter doesn't say so (the mock bank covers it with usage logs).
- **ETD log sources**: the overview lists Malware/Log4j Bad IP and Cryptomining Pool IP rules as using VPC Flow Logs, Firewall Rules logs or Cloud NAT logs; the chapter doesn't mention that these network logs feed ETD.
- **VPC Flow Logs**: the docs now list RDMA among sampled protocols and an optional TCP connection logging (100 connections per vCPU per second, max 800 per VM); the chapter lists TCP, UDP, ICMP, ESP, GRE only.
- **SCC BigQuery export**: existing findings aren't exported unless updated, rows are appended (duplicates possible), up to 500 export configurations per organization; the chapter mentions continuous exports without these details. Q10 tests them (study-guide scope "Configuring and monitoring Security Command Center").
- **Writer identity for a project destination**: "Route logs to supported destinations" lists Logs Writer (`roles/logging.logWriter`) for all destinations; the chapter's grant table has no row for a Google Cloud project destination.

## Doubts / unverified
- Q8 explanation: that a service account recreated with the same name is a new identity whose old bindings don't apply comes from IAM documentation not fetched in this task (the fetched page only says disabling is easily reversible and deletion isn't).
- Q9: the location of firewall rules logs for a Shared VPC (host vs service project) wasn't verified, so the stem avoids naming it; the flow-log location (host project) is from the VPC Flow Logs page.
- Q2 / Q6: the fetched intrusion prevention page doesn't use the words "inline" or "block"; it says the security profile action is applied to the packet. The options avoid "inline".
