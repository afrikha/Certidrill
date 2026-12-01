# QZ-gcp-pcne-42-ipsec-vpn — report

File: `content/gcp-pcne/quizzes/42-ipsec-vpn.yaml` (10 questions, English only, 2 `multi` in positions 6 and 8). Check: 0 problem(s), 0 warning(s).

Pages fetched (2026-12-01): vpn/concepts/topologies, classic-topologies, overview, choosing-networks-routing.

## Doubts and unverified points
- Q1: `FOUR_IPS_REDUNDANCY` (distractor) is not on the topologies page; it is the value used for peers such as AWS in the HA VPN-to-AWS tutorial (not fetched).
- Q5: "a custom static route without tags applies to every region of the VPC network" is standard VPC behavior; the referenced page only states that the dynamic routing mode doesn't affect Classic VPN tunnels.
- Q9: the Classic topologies page says a second Classic VPN gateway is a redundancy option that requires an on-premises gateway with ECMP, and that two tunnels on one gateway to the same destination gateway aren't possible; the question relies on both.
- Q10: IKEv2 allows several CIDRs per selector only within a single Child SA (verified); 4.2.3 is tested five times because 4.2.2 is already exhausted by the mock-exam bank (one quiz question on it).

## Chapter vs current docs
- Classic VPN with dynamic routing: the Cloud VPN overview now says Classic VPN supports "only static (policy-based, route-based) routing"; the chapter's "deprecated since 2025-08-01" wording is consistent but could simply say "static only".
- Networks and tunnel routing: IKEv2 selectors should stay at 30 CIDRs or fewer (IKE proposal within the 1,460-byte MTU) — not in the chapter.
- Topologies: active/active failover can take 40–60 seconds with packet loss; Google advises avoiding active/passive with more than two tunnels — the chapter could add both.
- The gcloud CLI doesn't create the static routes for Classic VPN tunnels (the console does): consistent with the chapter.
