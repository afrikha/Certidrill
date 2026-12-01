# QZ-gcp-pcne-13-hybrid-design — report

File: `content/gcp-pcne/quizzes/13-hybrid-design.yaml` (10 questions, English only, 8 single + 2 multi at positions 8–9). Check: `npx tsx factory/check-quiz.ts gcp-pcne 13-hybrid-design` → 0 problem(s), 0 warning(s).

Coverage: 1.3.1 (q1, q7), 1.3.2 (q4, q8), 1.3.3 (q3), 1.3.4 (q5, q9), 1.3.10 (q2, q10), 1.3.11 (q6). Decisions differ from the mock-exam questions (HA VPN for a quick encrypted branch, Cloud VPN gateway MTU 1,460, Direct Peering two-connection requirement, CCI port sizes for Azure, active/active ECMP, MACsec on non-capable 10-Gbps ports, Partner Interconnect Cloud Router ASN 16550, HA VPN to AWS four-tunnel topology, HA VPN VPC-to-VPC same-region rule, payload MTU with NAT-T).

## Chapter out of date or imprecise (docs fetched 2026-12-01)

- §multicloud, Cross-Cloud Interconnect bandwidth: the overview gives 10/100/400 Gbps for AWS and OCI but only 10/100 Gbps for Azure and Alibaba Cloud; the chapter's "10 or 100 Gbps; 400 Gbps for AWS and OCI" is correct.
- §multicloud, 99.99 % topology: the CCI overview now lists two 99.99 % designs, the two-metro design and a single-region design (both Cloud Routers in one region, attachments in different edge availability domains). The chapter only gives the two-metro design ("at least four connections in two metros"); worth checking and adding the single-region variant.
- §multicloud, Partner Cross-Cloud Interconnect: the overview marks Azure as Preview but states no launch stage for AWS; the chapter implies AWS is GA. Not used as a correct answer (the dedicated page failed to fetch). Bandwidth wording on the page: 1 to 100 Gbps in pre-approved increments; OCI 1, 2, 5, 10, 20, 50 Gbps.
- §hybrid-options/§multi-region-ha: the Partner Interconnect requirement that the Cloud Router use ASN 16550 is not in the chapter; it is a classic trap (q7 tests it) and should be added to the Provisioning table.
- §direct-peering: the page states that for private peering Google requires at least two separate connections in one metro, each with its own IP addressing (the chapter says "recommends"); q3 uses "requires".
- §interconnect-encryption: the MACsec page says ordering MACsec on 10-Gbps circuits goes through the account manager, and existing non-capable 10-Gbps connections need a new connection or a scheduled port migration (weeks, maintenance window); the chapter only says "10 Gbps depends on the facility".

## Doubts / not verified

- q9 option d: that HA VPN-to-HA VPN tunnels reference the peer Google Cloud gateway directly (not an external peer VPN gateway resource) wasn't stated on the fetched topologies page; it is standard gcloud behavior (`--peer-gcp-gateway`).
- q10: the NAT-T value 1,398 bytes is derived from the page's instruction to subtract 8 bytes from 1,406 bytes.
- q8: the AWS page doesn't use the name `FOUR_IPS_REDUNDANCY`, so options describe "four interfaces" instead.
