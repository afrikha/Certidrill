# Q-gcp-pcne-1b — questions, design domain, objectives 1.2.3–1.2.6 and 1.3.1–1.3.7 (2026-12-01)

## Result
- 44 files `content/gcp-pcne/questions/design/gcppcne-1b-*.yaml`, 4 per objective (1.2.3, 1.2.4, 1.2.5, 1.2.6, 1.3.1–1.3.7), English only, `status: draft`.
- Types: single 36, multi 8 (target 37/7; all "Choose two.", 5 options, no scoring NOTE because `multi` is all_or_nothing).
- Difficulty: 9 easy / 21 medium / 14 hard (20 / 48 / 32 %).
- Correct option positions (single): a 10, b 8, c 11, d 7.
- `CERT=gcp-pcne npx tsx factory/validate.ts --prefix gcppcne-1b-`: 44 files, 0 problem(s). `npm run content:validate -- --cert gcp-pcne --prefix gcppcne-1b-`: 0 problem(s), 0 warning(s).
- No existing stems in `content/gcp-pcne/questions/` when the batch started (nothing to deduplicate against). Private NAT (listed in 1.2.3) was deliberately left to 1.3.8 (task 1c) to avoid two batches testing the same decision.

## Verified on docs.cloud.google.com (WebFetch, 2026-12-01) — every reference is one of these pages
Subnets (PUPI import, IPv6 ULA/GUA, access type immutable, expand not shrink, secondary ranges), MTU (1,460 default, stop/start, Windows fixed 1,460, peering MTU and UDP, Interconnect same MTU), policy-based routes, ILB as next hop (symmetric hashing, no ECMP across ILB next hops, IP forwarding), internal passthrough NLB overview (global access), Cloud NAT overview, External Application LB overview (regional Envoy vs GFE), Choosing a Network Connectivity product, Partner Interconnect overview (L2/L3 BGP), Direct Peering overview (no SLA, no VPC routes, VPP recommended), Cross-Cloud Interconnect overview (clouds, speeds, 99.99 % topology, Partner CCI Azure Preview), HA VPN topologies, Dedicated Interconnect 99.99 % (Cloud Router per region, global routing), NCC overview (spokes, site-to-site), Private Google Access for on-premises hosts, PSC endpoints for global Google APIs, Private services access, Private Service Connect, VPC networks, Cloud Router overview.

## Doubts / from established knowledge (not on a fetched page)
- **Main doubt**: `ncc-onprem-to-aws-transit` and `sdwan-router-appliance` rely on "transit between hybrid connections through a VPC requires NCC site-to-site data transfer" (custom advertisement alone doesn't make Google forward hybrid-to-hybrid traffic); the NCC page confirms site-to-site behaviour but not explicitly the negative. Stems state that the regions support the features.
- Internal ranges automatic allocation (prefix length + target block) and `EXTERNAL_TO_VPC` blocking subnet creation: taken from course chapter 12, not re-fetched.
- Regional dynamic routing behaviour, advertised route priority = MED (lower preferred), BFD sub-second detection: from Cloud Router knowledge and the course; the fetched Cloud Router overview only confirms BFD support.
- LOA-CFA for Dedicated Interconnect, one private connection per producer per VPC (`psa-range-exhausted` option b), Cloud Router can't peer over another network's tunnels, Cloud NAT gateway serving only its own region (page implies it), PUPI import flag name (kept in words, no flag shown).
- `regional-alb-residency`: the page says TLS terminates in the configured region for the regional LB and requests go to the nearest GFE for the global LB; "global LB terminates outside the region" is inferred.
- Cloud SQL "PSC-enabled instance" consumed from overlapping networks: PSC page confirms NAT/no IP coordination with Cloud SQL as example; per-instance PSC enablement not re-fetched.
