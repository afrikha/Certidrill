# QZ-gcp-pcne-53-network-intelligence-center — end-of-chapter quiz (2026-12-01)

## Result
- File: `content/gcp-pcne/quizzes/53-network-intelligence-center.yaml`, 10 questions, English only, `status: draft`.
- Objectives: 5.3.1 (q1, q9), 5.3.2 (q2, q7), 5.3.3 (q4), 5.3.4 (q3, q8), 5.3.5 (q5, q10), 5.3.6 (q6). Difficulty 1,1,2,2,2 then 3 ×5. Types: 8 single, 2 multi (q8, q10).
- `npx tsx factory/check-quiz.ts gcp-pcne 53-network-intelligence-center`: 0 problem(s), 0 warning(s).
- Not in the mock exam: read the 39 `gcppcne-5b-*` questions; the quiz tests other decisions (six-week history value, configuration analysis principle, unused-attribute insight, both Performance Dashboard views showing loss, low-priority utilization insight, flow logs on VLAN attachments + Flow Analyzer, hierarchical deny found by a test, shadowed insights available before logging, hybrid egress filter for past hours, Network Analyzer insight catalogue).

## Verified with WebFetch (docs.cloud.google.com, 2026-12-01) — all references are these pages
Network Topology overview (six weeks of hourly snapshots, external clients by country, metrics, four egress filters incl. hybrid); Connectivity Tests overview (configuration analysis based entirely on configuration, live probes, 95 % threshold); Performance Dashboard overview (Google-wide view tells whether an issue is unique to the project, six weeks, not SLA downtime); Firewall Insights overview (shadowed rules from configuration, metrics only for rules with logging, TCP/UDP); Network Analyzer overview (insight groups and names, priority levels, low = predictive/utilization); VPC Flow Logs (scopes incl. VLAN attachment and VPN tunnel, no Preview label); Evaluation order for firewall policies and rules (hierarchical first, deny stops evaluation, goto_next).

## Doubts / unverified
- q10: "Unused IP addresses" (Network Analyzer VPC insight) is described as reserved addresses not used by any resource — the overview only gives the insight name.
- q6: that attachment-level flow logs are queryable in Flow Analyzer like subnet flow logs is assumed (Flow Analyzer page not re-fetched in this task).

## Chapter issues (53-network-intelligence-center.en.md)
- Network Analyzer table: "Load balancer misconfigurations (for example backends unreachable by health checks)" is not named on the current overview (network services insights are listed as Cloud NAT and Load balancer). The VPC network group also has "Unused IP addresses", and GKE has several more insights (node connectivity, node service account, IP masquerade, best practices) the chapter doesn't list.
- Firewall Insights: the overview page lists deny-rule insights only as "deny rules with no hits"; the chapter (and bank question `gcppcne-5b-fwi-deny-rules-hits`) also teach "deny rules with hits" — check against the "View and understand Firewall Insights" page.
- Firewall Insights overview also notes insights for hierarchical and global network firewall policies use logging data only after 2023-02-27 (not relevant for the exam, no change needed).
