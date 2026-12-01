# Q-gcp-pcne-2b — questions, GCP-PCNE, domain vpc (2.2.3–2.4.1) — 2026-12-01

## Result
- 44 files in `content/gcp-pcne/questions/vpc/`, prefix `gcppcne-2b-`, English only, `status: draft`.
- 4 questions for each objective (2.2.3–2.2.7, 2.3.1–2.3.5, 2.4.1). Types: 37 single, 7 multi (5 options, 2 correct, "Choose two.", no scoring NOTE because `blueprint.scoring.multi` is all_or_nothing). Difficulty: 9 easy / 22 medium / 13 hard (20 / 50 / 30 %). Correct single answers: a 8, b 11, c 11, d 7.
- `CERT=gcp-pcne npx tsx factory/validate.ts --prefix gcppcne-2b-` → 44 files, 0 problem(s). `npm run content:validate -- --cert gcp-pcne --prefix gcppcne-2b-` → 0 problem(s), 0 warning(s).

## Overlap with existing batches
Before writing, I grepped the stems of `gcppcne-1a/1b/1c-`. I left out these decisions because those batches already test them: a default route to an ILB of firewalls (1b-nva-default-route-ilb), ILB global access (1b-ilb-global-access), intra-VPC PBR versus a static route (1b-nva-intra-vpc-pbr), symmetric hashing (1b-nva-symmetric-hashing), hub export plus spoke import for on-premises routes (1b-peering-custom-route-exchange), MED/advertised priority in one direction (1b-med-active-passive), global routing failover in a single VPC (1b-global-routing-failover), NCC for many VPCs, star for business units, SD-WAN router appliance, Hybrid NAT overlap (1c), and PSC for overlapping consumers (1b).

These questions are close to existing ones but test a different decision:
- `2b-ilbnh-hub-default-peering`: the deciding detail is deleting the spoke's local default route, because local routes are preferred over peering routes.
- `2b-xchg-exporter-regional-mode`: the exporting network's routing mode decides where peers get dynamic routes.
- `2b-prio-vpn-backup-both-directions`: both directions together.

Batch `2a` (2.1.x, 2.2.1–2.2.2) and batch `2c` (2.4.2–2.4.11) had no files yet when I wrote this batch. Please check overlap once they land: `2b-vpcnative-*` touches the user-managed ranges and Pod/peering reachability that 2.4.9 also covers.

## Verified on docs.cloud.google.com (WebFetch, 2026-12-01)
- Routes (routing order, unusable next hops removed after the most specific prefix, categories, no ECMP across ILB next hops, local over NCC over peering)
- Static routes (stopped next-hop VM: the more specific route drops traffic; tagged routes apply only to VMs; tagged routes not exchanged over peering; HA VPN not a static next hop)
- Policy-based routes (no update after creation; unique priorities, no longest-prefix match; scope VLAN attachments by region; `DEFAULT_ROUTING`)
- ILB as next hop (`L3_DEFAULT` not supported and dropped silently; GKE nodes not supported as backends; routes stay when all backends are unhealthy; forwarding rule can't be deleted while a route uses it; ILB-next-hop routes exported over peering)
- VPC Network Peering (exporter's dynamic routing mode decides the regions; local routes are preferred; for the same prefix from two peers, one network is chosen before priority)
- Learned routes (selected dynamic routes get priority 65536, so a static route for the same prefix always wins)
- Best path selection modes and flags
- VPC spokes overview, Spoke filters overview (16 CIDRs; every exclude must be inside the include; straddling blocked; default `ALL_PRIVATE_IPV4_RANGES`)
- Preset topologies, Producer VPC spokes (NetApp Volumes; same group as the consumer), PSC propagation, Private NAT, Private NAT for NCC spokes (TCP/UDP only, no peering destinations)
- NCC troubleshooting (proposal, dynamic prefix quota, `hubs query-status`, Connectivity Tests limits)
- GKE VPC-native clusters

## Doubts
- **Main doubt**: in `2b-vpcnative-peered-firewall`, "the default IP masquerade configuration keeps Pod source addresses toward RFC 1918 destinations" comes from knowledge (the default non-masquerade destinations). I did not fetch it on this run.
- `2b-vpcnative-convert-routes-based`: the alias-IPs page doesn't say outright that a routes-based cluster can't be converted. This comes from knowledge and from course chapter 24.
- `2b-spoke-hybrid-resources`: the hybrid spoke backing resources (HA VPN tunnels, VLAN attachments, router appliances) are from the course and the troubleshooting page headings. I did not fetch a dedicated hybrid spokes page.
- `2b-filter-pupi-export`: the claim that the default include `ALL_PRIVATE_IPV4_RANGES` excludes PUPI subnets is inferred from the keyword definition and the course. The filters page does not mention PUPI.
- The spoke filters page contradicts itself on import filters for VPC spokes, and it now documents export/import filters on hybrid spokes (32 CIDRs). No question depends on these points. Course chapter 23 says hybrid spokes "use other controls", which may need an update.
- The ILB next-hop page says the load balancer "must be in the same VPC network as the route", but it also allows a next hop given by IP address in a peered network or NCC spoke. `2b-xchg-ncc-static-ilb` relies on the second statement, which the VPC spokes overview and the static routes page also give.
- The policy-based routes page says the route scope also covers Cloud VPN tunnels and that only VLAN attachments "using Dataplane v2" support PBR. Course chapter 22 lists only VLAN attachments. No question depends on this.
- The shared scratch path `/tmp/q2b-scratch` already held another agent's files. I used a private `mktemp` folder and left that path untouched.
