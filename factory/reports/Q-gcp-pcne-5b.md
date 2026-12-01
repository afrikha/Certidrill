# Q-gcp-pcne-5b — questions, operations domain, objectives 5.3.1–5.3.6 (2026-12-01)

## Result
- 39 files `content/gcp-pcne/questions/operations/gcppcne-5b-*.yaml`, English only, `status: draft`: 7 each for 5.3.1–5.3.3, 6 each for 5.3.4–5.3.6.
- Types: single 33, multi 6 (one per objective, "Choose two." with 5 options; no scoring NOTE, `multi` is all_or_nothing in the blueprint).
- Difficulty: 8 easy / 20 medium / 11 hard (21 / 51 / 28 %).
- Correct option positions (singles): a 8, b 8, c 9, d 8.
- `CERT=gcp-pcne npx tsx factory/validate.ts --prefix gcppcne-5b-`: 39 files, 0 problem(s). `npm run content:validate -- --cert gcp-pcne --prefix gcppcne-5b-`: 0 problem(s), 0 warning(s).
- Deduplication: grepped the stems of `questions/` (design, vpc, services, hybrid). Only `gcppcne-2b-ts-connectivity-tests-scope` (Connectivity Tests with NCC/PSC) and `gcppcne-1a-quota-usage-alerting` (quota alerts) are close; 5b tests other decisions (permissions in Shared VPC, Interconnect live scope, ECMP/LB/NVA limits, rerun, peering non-transitivity; Network Analyzer IP utilization rather than quotas).
- Consistent with course chapter `53-network-intelligence-center.en.md`.

## Verified on docs.cloud.google.com (WebFetch, 2026-12-01) — every reference is one of these pages
- Network Topology overview (no agent, views, entities, nic0 only, metrics scope for cross-project, six weeks of hourly snapshots, activity-based display, Cloud SQL/Filestore/Memorystore not shown, truncation of large graphs, egress filters, high egress insights).
- Connectivity Tests overview (configuration vs live analysis, 95 % reachable, one-time diagnostic, ECMP returns all routes, random probe spread for LB/ECMP, no live for global Google APIs, Interconnect live stops at VLAN attachment, forwarding VMs unsupported, internet IPs as live destinations).
- Connectivity Tests roles and permissions (Network Management Admin/Editor/Viewer, Compute Network Viewer on every project in the path, Shared VPC needs host and service access, permission error in trace).
- Performance Dashboard overview (project vs Google Cloud view, zones with VMs only, up to five regions, 50 zone pairs, internet latency by city/region/country, 5 %/5 min alert, `monitoring.timeSeries.list` in Monitoring Viewer, not SLA downtime, interpretation of view differences).
- Firewall Insights overview and "View and understand Firewall Insights" (insight types, deny rules with/without hits, logging requirement, `roles/recommender.firewallViewer`, `recommender.computeFirewallInsights.list`).
- Network Analyzer overview (10 min after change, at least daily, insight groups, Shared VPC IP utilization aggregation, priorities, states, opt-out via Transparency and Control Center with `roles/dataprocessing.admin`, metrics scope for multiple projects).
- Flow Analyzer overview (Observability Analytics-enabled buckets, filters without SQL, top five flows, bytes exclude headers and sampled: not for costs, latency TCP only, default one hour).
- VPC Flow Logs (ingress denied not sampled, sampling settings, primary sampling not configurable, intranode visibility, Shared VPC logs in host project).

## Doubts
- **Main doubt**: `fwi-shadowed-rule-action` and `fwi-audit-cleanup` assume shadowed-rule insights come from configuration (no logging dependency stated on the fetched pages; the configure page returned a client error, so observation period values and API enablement were left out).
- `ct-rerun-after-fix` uses `gcloud network-management connectivity-tests rerun/describe` (as in chapter 53); command names not seen on a fetched page.
- `ct-live-after-config-ok` option d explanation states that configuration analysis evaluates implied rules (consistent with chapter 53 traces, not explicitly on the fetched page).
- `na-invalid-next-hop` assumes a static route stays in place with an invalid next hop after its VM is deleted (Network Analyzer "invalid next hop" insight is confirmed).
- `fa-bucket-analytics` assumes the `_Default` bucket can be upgraded to Observability Analytics (upgrade guide not fetched).
- Performance Dashboard "Google Cloud performance view" internet latency: the page says pairs appear only with enough traffic; the question does not depend on a specific pair.
- Note: a scratch folder `/tmp/q5b-scratch` belonging to another agent existed; this task used its own private folder.
