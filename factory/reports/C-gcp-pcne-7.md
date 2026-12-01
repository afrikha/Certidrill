# C-gcp-pcne-7 — course chapters 64, 65 (2026-12-01)

## Result
- Files (English only): `content/gcp-pcne/course/chapters/64-cloud-nat-swp.en.md` (6.3.1–6.3.3), `65-network-appliances.en.md` (6.4.1–6.4.5).
- `npx tsx factory/check-cert.ts gcp-pcne 64-cloud-nat-swp 65-network-appliances`: referential OK, 0 problems for these chapters (81 for all chapters = chapters not written yet).
- `npm run content:validate -- --cert gcp-pcne --course --chapters 64-cloud-nat-swp,65-network-appliances`: 0 problem(s).
- Prose length (code excluded): about 2,360 / 2,750 words. **Deviation**: above the 2,200 target (65 has 5 objectives, mostly decision tables), consistent with chapters 11–22.
- `content/gcp-pcne/questions/` does not exist yet: no stems to grep.

## Verified on docs.cloud.google.com (WebFetch, 2026-12-01)
- Cloud NAT ports and addresses: automatic vs manual allocation (tiers, quota, unpredictability, no logging of reservations, release only when no port in use), switching deletes auto IPs and breaks connections, draining manual IPs only, mixed tiers per rule, 64,512 ports per IP, static default 64 / DPA default min 32, DPA doubling, EIM requires static, alias >/32 → min 1,024, capacity formula and examples, effects of changing allocation, TIME_WAIT 30/120 s.
- Secure Web Proxy: overview (deny by default, identities, logging, deployment modes, IPv4 only, no HTTP/3, host project only), quickstart (policy/rule/gateway YAML, `gcloud network-security gateway-security-policies import`, `rules import`, `gcloud network-services gateways import`, max five ports fixed at creation, `allowGlobalAccess` at creation, auto-created `swg-autogen-nat`), next hop page (`NEXT_HOP_ROUTING_MODE`, static route `--next-hop-ilb` with tags, PBR `--next-hop-ilb-ip` plus `DEFAULT_ROUTING` route, same region only, one per network and region, `all_ports` Preview), initial setup (proxy-only subnet `REGIONAL_MANAGED_PROXY`/`ACTIVE`, /23, certificates optional, APIs, roles).
- NSI out-of-band overview: producer/consumer resources, NLB instance-group backends only, Geneve UDP 6081, zonal deployments, separate VPCs, IAM roles, global network firewall policy only (regional not supported), rule order ingress/egress, actions, broker mode Preview, comparison with VPC Packet Mirroring, NSI precedence, limitations.
- VPC Packet Mirroring: sources, limits (5 subnets / 5 tags / 50 instances, 30 filters), same project/network/region, collector same region same or peered VPC, Shared VPC roles, priority 1000, bandwidth example, no flow logs of mirrored packets, NSI recommended for new deployments.
- Multiple network interfaces: up to 10 vNICs (Dynamic NICs to 16), vNICs only at creation, nic0 default route (DHCP 121), guest policy routing, IP forwarding per instance, firewall per network, DNS for nic0 only, load-balancing on non-nic0 NICs, HA with an internal passthrough NLB per VPC.

## Doubts / not verified (from established knowledge)
- Main doubt: gcloud flags not shown on fetched pages: `routers nats create/update` flags (`--auto-allocate-nat-external-ips`, `--nat-external-ip-pool`, `--nat-external-drain-ip-pool`, `--min/max-ports-per-vm`, `--enable-dynamic-port-allocation`, `--no-enable-endpoint-independent-mapping`, `--log-filter`), `packet-mirrorings create` flags, `forwarding-rules create --is-mirroring-collector` (the NSI page spells it `--is_mirroring_collector`), `--ip-protocol=L3_DEFAULT` with `--protocol=UNSPECIFIED`. NSI setup commands deliberately not shown.
- Hierarchical firewall policy support for mirroring rules: cells blank in the fetched comparison table; chapter only states global network policies (verified) and that regional ones are unsupported.
- NSI precedence over VPC Packet Mirroring: page says classic configurations are ignored "for all workloads"; chapter phrases it as "NSI takes precedence".
- Launch stage of SWP next hop mode and PSC service attachment mode not stated on fetched pages (only `all_ports` marked Preview); presented as available modes.
- Public NAT rules ("own IP list per destination match"), NAT serving only interfaces without external IP, gateway per region, serverless coverage, symmetric hashing / session affinity guidance and failover policy for active-passive appliances — from knowledge, not re-fetched.
- Recommended SWP rule CEL syntax beyond `host()` not used.
