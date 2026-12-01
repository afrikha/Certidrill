# C-gcp-pcne-1 — course chapters 00, 11, 12, 13 (2026-11-30)

## Result
- Files (English only): `content/gcp-pcne/course/chapters/00-getting-started.en.md`, `11-network-architecture.en.md`, `12-vpc-design.en.md`, `13-hybrid-design.en.md`.
- `npx tsx factory/check-cert.ts gcp-pcne 00-getting-started 11-network-architecture 12-vpc-design 13-hybrid-design`: referential OK, 0 problems for these chapters (133 for all chapters = chapters not written yet).
- `npm run content:validate -- --cert gcp-pcne --course --chapters ...`: 0 problem(s).
- Prose length (code and table pipes excluded): about 1,650 / 2,640 / 2,500 / 2,180 words. **Deviation**: 11 (8 objectives) and 12 (6 objectives) exceed the 2,200-word target; mostly decision tables. Trim if a reviewer prefers.
- `content/gcp-pcne/questions/` does not exist yet: no stems to grep.

## Verified on docs.cloud.google.com (WebFetch, 2026-11-30)
- VPC MTU page: default 1,460, range 1,300–8,896, stop/start VMs, DHCP option 26 (Linux) vs Windows fixed 1,460, no fragmentation in VPC, 1,300–1,600 outside-VPC rule, ICMP behaviour, peered networks need identical MTU, Interconnect same MTU on all attachments, VPN no jumbo, GKE Pod MTU (Calico 1,460).
- Cloud VPN MTU: gateway MTU 1,460 (Classic/HA), 1,440 (HA VPN over Interconnect), payload MTUs (AEAD 1,406 / 1,386, IPv6 −20, NAT-T −8), no post-encryption fragmentation, peer prefragmentation, no jumbo on encrypted attachments.
- Interconnect overview and terminology: five types (incl. Cross-Site, Partner Cross-Cloud), Partner 50 Mbps–50 Gbps, VLAN attachment MTU 1,440/1,460/1,500/8,896, not encrypted by default, edge availability domains, LOA-CFA, Partner L2 vs L3.
- MACsec overview: 10/100/400 Gbps, all 100/400 G capable, ciphers (GCM-AES-256-XPN recommended), CAK/CKN, up to five keys, L2 to Google edge only, layering with HA VPN, no extra cost.
- Cross-Cloud Interconnect overview: clouds, speeds, ordering, 99.9/99.99 topologies, MACsec, Partner CCI (Azure Preview, AWS 1–100 Gbps, OCI 1–50 Gbps).
- HA VPN topologies (99.99 % conditions, same-region gateways for VPC-to-VPC, active/active vs active/passive, 40–60 s loss).
- Direct Peering page (no SLA, public services, VPP recommended, PNI two links per metro).
- Network Service Tiers overview (resource support table, SLA 99.99/99.9, 200 GB free, no Standard→Premium conversion).
- Choosing a load balancer (names, scopes, protocols, tiers, passthrough global = Preview).
- VPC quotas (170 secondary ranges, 150 alias ranges, 100 host projects, 1 host per service project, quotas vs limits, monitoring metric).
- Private access options (Direct VPC egress preferred), subnets page (valid/prohibited ranges, IPv6 sizes, PUPI import, reserved addresses, expand only, auto mode 10.128.0.0/9), internal ranges (purpose/usage/peering/allocation), Private NAT (NCC spokes, Hybrid NAT, outbound only, no peering destinations), policy-based routes (next hop ILB only, evaluated before subnet routes, not exchanged over peering/NCC), routes selection order, NCC overview and preset topologies (mesh default, star center/edge, immutable), GKE flexible Pod CIDR table and formula, GKE network isolation (DNS-based endpoint, 100 authorized networks).

## Doubts / not verified (from established knowledge, worth a check)
- Main doubt: gcloud flags not seen on fetched pages: `gcloud network-connectivity policy-based-routes create ... --next-hop-ilb-ip --ip-protocol --protocol-version`, `gcloud compute interconnects macsec add-key ... --key-name`, `attachments dedicated create --encryption=IPSEC --ipsec-internal-addresses`.
- HA VPN "about 1 to 3 Gbps per tunnel" (bandwidth page not fetched; same figure as gcp-pca chapter 21).
- Dedicated Interconnect 99.99 % four-connection topology and single-metro `PRODUCTION_CRITICAL` connection group reused from gcp-pca chapter 21 (not re-fetched). Partner Interconnect 99.99 % topology wording is generic.
- HA VPN over Interconnect: "separate Cloud Routers for the encrypted attachments and for the HA VPN BGP sessions" (not re-fetched).
- IAM role IDs `roles/compute.loadBalancerServiceUser`, `roles/compute.orgFirewallPolicyAdmin` and the Network Admin/Security Admin split: not re-fetched.
- Cloud DNS: 35.199.192.0/19 custom advertisement, DNS peering one hop, metadata server resolver: from knowledge.
- Under global dynamic routing, "a route learned in another region is less preferred at equal priority": inter-region cost behaviour (legacy vs standard best path selection) not detailed on the fetched routes page; numbers deliberately omitted.
- Static routes with ILB next hop exported over peering; static tagged routes never exchanged: from knowledge.
- NCC "hybrid inspection" preset topology and NCC Gateway spokes appear on the docs; launch stage not checked, so left out.
- Peering-group effective limits example (instances, forwarding rules) is generic.
