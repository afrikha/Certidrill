# QZ-gcp-pcne-62-firewall-strategy — report

File: `content/gcp-pcne/quizzes/62-firewall-strategy.yaml` (10 questions, 2 multi in positions 6–10). Check: `npx tsx factory/check-quiz.ts gcp-pcne 62-firewall-strategy` → 0 problem(s), 0 warning(s).

Objectives: 6.2.1 (Q5, Q10), 6.2.2 (Q2, Q6), 6.2.3 (Q3, Q7), 6.2.5 (Q4, Q9), 6.2.10 (Q1, Q8).

## Pages fetched (2026-12-01)
- docs.cloud.google.com/firewall/docs/firewall-policies-rule-eval-order (Evaluation order for firewall policies and rules)
- docs.cloud.google.com/firewall/docs/firewall-policies-overview (Firewall policies and rules)
- docs.cloud.google.com/firewall/docs/about-firewall-endpoints (Firewall endpoint overview)
- docs.cloud.google.com/firewall/docs/about-firewalls (Cloud NGFW overview)
- docs.cloud.google.com/firewall/docs/about-intrusion-prevention (Intrusion detection and prevention service overview)
- cloud.google.com/firewall/pricing (Cloud Next Generation Firewall pricing)
- docs.cloud.google.com/network-security-integration/docs/in-band/in-band-integration-overview (In-band integration overview)
- docs.cloud.google.com/load-balancing/docs/health-check-concepts (Health checks overview) — not used as a reference, see below.

## Chapter issues (out of date or wrong against current docs)
- **Health check ranges.** The Health checks overview no longer lists 130.211.0.0/22: GFE-based, Envoy-based and internal passthrough load balancers probe from 35.191.0.0/16 (IPv6 2600:2d00:1:b029::/64); regional external passthrough NLB adds 209.85.204.0/22 (and 209.85.152.0/22 for target pools); global external passthrough NLB uses 136.124.104.0/22 and 136.124.108.0/22. The chapter (constructs table, LB table, requirement tables) and bank questions such as `gcppcne-6a-strategy-hc-guardrail` and `gcppcne-6a-lb-proxy-only-backends` still use "35.191.0.0/16 and 130.211.0.0/22". The quiz avoids this point. The page also doesn't state which ranges carry GFE client traffic to backends (chapter row "Google Front End ranges ... on the serving port" unverified).
- **Pricing of hierarchical policies.** The pricing page bills hierarchical firewall policies per VM per hour (two rates depending on the number of rule attributes; no charge if they apply to no VM). The chapter's tier table says Essentials (which lists hierarchical policies) is "No charge".
- **TLS inspection tier.** The pricing page and the Cloud NGFW overview name IPS, URL filtering and malware sandbox as Enterprise features but don't mention TLS inspection; the chapter's tier table lists it under Enterprise (plausible, unverified here).

## Unverified or indirectly verified facts used
- Q5: that one global network firewall policy can be associated with several VPC networks is not stated explicitly on the fetched Firewall policies and rules page (it is standard behaviour and the chapter states it).
- Q10: the launch stage of in-band Network Security Integration is not shown on the fetched page; GA (2026-01-14) is taken from the exam profile.
- Q9: the endpoint page confirms one endpoint can attach to several networks in its zone and each network takes one endpoint per zone; that hierarchical policies can carry `apply_security_profile_group` comes from the evaluation-order page.
