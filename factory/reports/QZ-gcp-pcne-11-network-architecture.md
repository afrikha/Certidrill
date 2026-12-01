# QZ-gcp-pcne-11-network-architecture — report

File: `content/gcp-pcne/quizzes/11-network-architecture.yaml` (10 questions, English only, 8 single + 2 multi at positions 8–9). Check: `npx tsx factory/check-quiz.ts gcp-pcne 11-network-architecture` → 0 problem(s), 0 warning(s).

Coverage: 1.1.1 (q1), 1.1.2 (q7), 1.1.3 (q2, q10), 1.1.4 (q8), 1.1.5 (q6), 1.1.6 (q4), 1.1.7 (q3, q9), 1.1.8 (q5). Decisions chosen to differ from the 36 mock-exam questions of 1.1.x (Standard Tier ingress point, inbound server policy, PSC for overlapping SaaS consumers, host-project firewall rule for LB health checks, peering-group quota, multi-Pod CIDR sizing, failover ratio + drop traffic, internal ALB global access vs cross-region, PSA from on-premises, 35.199.192.0/19 advertisement in a DNS hub).

## Chapter out of date or imprecise (docs fetched 2026-12-01)

- §quotas-limits, row "Peering group": the example "instances and forwarding rules counted across the peering group" is out of date. The VPC quotas page says the per-peering-group quotas for instances and IP aliases are deprecated (now enforced per network); the current per-peering-group quotas are subnetwork ranges, static routes and dynamic routes per region. The page doesn't list internal forwarding rules per peering group. The exam tip (peering-group effective limits) remains valid for those quotas.
- §network-tiers table: the tiers page also lists the internal Application, proxy Network and passthrough Network Load Balancers as not available in Standard Tier, and the global external passthrough Network Load Balancer (Preview) as Premium-only; consistent with the chapter, no change needed.

## Doubts / not verified

- The IAM role descriptions page for Compute Engine (`compute/docs/access/iam`) is too large to fetch usefully; Compute Load Balancer Admin's exact scope was not verified, so no question relies on it. q4 relies on the Shared VPC page (Network Admin excludes firewall rules and SSL certificates; Security Admin manages them; firewall rules of a Shared VPC network are created in the host project).
- q3: the PSC page says NAT removes the need for IP address coordination between consumer and producer, but doesn't literally say "overlapping ranges are allowed"; the PSA page confirms PSA needs distinct ranges.
- q9: "Configure private services access" describes the two steps (export custom routes on the peering, advertise the allocated range to on-premises) without exact commands; the option wording stays at that level.
- q10: the requirement that the return route for 35.199.192.0/19 point to next hops in the VPC and region that sent the query is stated on the DNS server policies page (outbound alternative name servers); the zones overview confirms forwarding zones use the same source range and that DNS peering forwards through the producer network.
