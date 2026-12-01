# C-gcp-pcse-4 — report

Chapters written (English only): `42-logging-detection.en.md` (8 sections + key points, objectives 4.2.1–4.2.8), `51-compliance.en.md` (5 sections + key points, objectives 5.1.1–5.1.5). `check-cert.ts` and `content:validate`: 0 problems for both chapters. Chapter 42 is about 2,200 prose words (excluding code), at the top of the range because of 8 objectives.

Facts checked on docs.cloud.google.com on 2026-11-30: VPC Flow Logs (scopes, 5 s default interval, secondary sampling 50 % Compute API / 100 % Network Management API, ingress sampled after firewall), firewall rules logging (TCP/UDP, implied rules not logged, NGFW threat logs), Firewall Insights, Packet Mirroring (roles, same region, peered collector, NSI recommended for new deployments), Cloud IDS (detect only, 5 Gbps endpoint, gcloud commands), Cloud Audit Logs and auditConfigs (union rule, exemptions), Log Router, aggregated sinks (intercepting only to a project, writer identity roles), Logging roles, log views, field-level access, locked buckets, CMEK settings, quotas (`_Required` 400 days), Observability Analytics name, Splunk reference architecture, SecOps direct ingestion (default filters), SCC tiers (Enterprise shutdown 2027-05-21), notifications command, mute rules, ETD log sources, Compliance Manager frameworks per tier, shared responsibility / shared fate, Assured Workloads boundaries and prerequisites, Access Transparency (default control), Access Approval, resource locations constraint, Cloud HSM FIPS 140-2 Level 3.

Doubts / deliberate omissions:

- Compliance Manager: overview page shows no launch stage; SCC release notes put its GA announcements in 2025. Mentioned as a reporting tool only, never as the single answer.
- Assured Workloads "frameworks" experience (detective/preventive mode): launch stage not stated on the overview page, left out; chapter describes Assured Workloads folders (GA).
- NSI out-of-band mirroring: direct mode carries no Preview label, broker mode is Preview; only "direct mode" is mentioned.
- Data Security Posture Management is deprecated (shutdown 2027-02-01) and not mentioned.
- `gcloud scc muteconfigs create` syntax not verified (page fetch failed): no mute rule command in the chapter.
- `roles/securitycenter.findingsViewer` and `findingsEditor` descriptions come from the SCC access-control page excerpt (partial); `roles/accessapproval.*` roles not named.
- The assertion that Access Transparency logs go to `_Required` comes from the routing overview (the `_Required` sink routes "access transparency" logs).
