# C-gcp-pcne-5 — course chapters 43, 44, 51, 52 (2026-12-01)

## Result
- Files (English only): `content/gcp-pcne/course/chapters/43-cloud-router.en.md`, `44-ncc-hybrid.en.md`, `51-network-observability.en.md`, `52-connectivity-troubleshooting.en.md`.
- `npx tsx factory/check-cert.ts gcp-pcne 43-cloud-router 44-ncc-hybrid 51-network-observability 52-connectivity-troubleshooting`: referential OK, 0 problems for these chapters (17 for all chapters = chapters not written yet).
- `npm run content:validate -- --cert gcp-pcne --course --chapters ...`: 0 problem(s).
- Prose length (code excluded): about 1,800 / 1,580 / 1,360 / 1,730 words.
- `content/gcp-pcne/questions/` does not exist yet: no stems to grep (role COURSE anyway).

## Verified on docs.cloud.google.com (WebFetch, 2026-12-01)
- Cloud Router BFD: Interconnect VLAN attachments only (no HA VPN, no router appliance), dataplaneVersion 2, modes DISABLED (default)/PASSIVE/ACTIVE, intervals 1000–30000 ms default 1000, multiplier 5–16 default 5, 5 s detection vs ~60 s BGP, gcloud flags, graceful restart AdminDown, dampening max 1 h, async mode only.
- Cloud Router overview (no forwarding, products requiring it, IPv6 session types and exclusions), learned routes (legacy default, legacy vs standard order, bgpAlwaysCompareMed, bgpInterRegionCost ADD_COST_TO_MED/DEFAULT, custom learned routes AS path 1 / Incomplete / inter-region cost 0, withdrawn when session down, route quota drops and `route_quota_events`).
- Advertised routes (router vs session mode precedence, default regional/global, custom with or without subnets, base priority 100 in examples, exact-match range ignored, base priority doesn't affect site-to-site re-advertisement).
- Custom learned routes how-to (add/set/remove flags, priority 0–65535, default MED 100, subnet overlap precedence).
- Cloud Router troubleshooting (ASN conflict message, task migration up to 60 s, hold timer ≥ 60 s, graceful restart, MAX_PREFIXES_REACHED above 5,000 prefixes and manual disable/enable).
- Cloud Router logs and metrics (metric names, `router_events`, `route_quota_events` 75 %/100 %, log filters).
- NCC overview (hybrid spoke types, one type per spoke, same project as hub, same VPC, Classic VPN unsupported, IPv6 Preview, ASN rules, no BGP communities), site-to-site data transfer (supported locations, single VPC, global routing, HA required, preference VLAN > VPN > RA, best effort, custom learned routes not honored), router appliance (requirements, redundant interfaces, two zones, SLA 99.5/99.99, Shared VPC host project only, ECMP, AS path then MED).
- VPC Flow Logs (scopes, protocols, 5 s default, 50 %/100 % secondary sampling, annotations, no performance penalty, 30-day retention, dropped-traffic records, denied egress logged, limitations, host project).
- Cloud VPN troubleshooting (statuses, scenarios, log filters) and VPN metrics (names, 60 s sampling, alert thresholds 187,500,000 B/s and 125,000 pps).
- Cloud NAT metrics and logging options; connection draining page; Cloud Interconnect troubleshooting (light levels, LOA-CFA, LACP, /29, multihop, 16550 L2 Partner, pairing key, MTU 1440 encrypted, BANDWIDTH_THROTTLE, get-diagnostics).

## Doubts / not verified (from established knowledge)
- Main doubt: gcloud flags not seen on fetched pages: `routers add-bgp-peer --md5-authentication-key`, `add-interface --vpn-tunnel --mask-length`, `--redundant-interface`, `add-bgp-peer --instance --instance-zone`; `networks update --bgp-best-path-selection-mode --bgp-bps-always-compare-med --bgp-bps-inter-region-cost`; `spokes linked-vpn-tunnels/linked-interconnect-attachments/linked-router-appliances create` and `--site-to-site-data-transfer`; `backend-services update-backend --capacity-scaler`; `packet-mirrorings create` flags; `dns policies create --enable-logging`; `network-firewall-policies rules update --enable-logging`; `--logging-flow-sampling` / `--logging-aggregation-interval` values.
- The Cloud Router BGP sessions page (`router/concepts/bgp-sessions`) returned a client error: Cloud Router ASN ranges (64512–65534, 4200000000–4294967294, 16550 for Partner Interconnect), HA VPN `/30` link-local pairs and MD5 behaviour are from knowledge. Keepalive timer values deliberately omitted.
- Chapter 51: Interconnect metric names deliberately described in words (not fetched); load balancer and Cloud Armor metric/log field names (`statusDetails`, `enforcedSecurityPolicy`, `cacheId`, LB logging sample rate), VPC SC dry-run/unique ID, Cloud DNS logging (server policy vs public zone), Firewall Insights relying on Firewall Rules Logging, firewall logs TCP/UDP only, implied rules not loggable, PromQL metric naming `vpn_googleapis_com:network_sent_bytes_count`: from knowledge.
- Chapter 44: "IP forwarding enabled on router appliance VMs" is not stated on the fetched page; overlapping VPC spoke subnets wording kept generic. Router appliance "no BFD" is consistent with the BFD page.
- Chapter 52: HA VPN tunnel parameters not editable (recreate); capacity scaler 0 behaviour; Packet Mirroring constraints (same region, collector in same or peered VPC, counts against egress); Interconnect maintenance per edge availability domain: from knowledge.
- Coherence note: chapter 22 already covers best path selection briefly; chapter 43 goes deeper with the same facts (legacy default).
