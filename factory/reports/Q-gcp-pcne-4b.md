# Q-gcp-pcne-4b — questions GCP-PCNE, domain hybrid, objectives 4.3.1–4.4.4 (2026-12-01)

## Result
- 48 files `content/gcp-pcne/questions/hybrid/gcppcne-4b-*.yaml`, English only, `status: draft`.
- 6 per objective (4.3.1, 4.3.2, 4.3.3, 4.3.4, 4.4.1, 4.4.2, 4.4.3, 4.4.4).
- Types: single 41, multi 7 (choose 2, 5 options, no scoring NOTE because `blueprint.scoring.multi` is `all_or_nothing`).
- Difficulty: 10 easy / 23 medium / 15 hard (21 / 48 / 31 %).
- `CERT=gcp-pcne npx tsx factory/validate.ts --prefix gcppcne-4b-` → `48 files, 0 problem(s)`.
- Existing stems in `content/gcp-pcne/questions/` (1a/1b/1c/2a/2b/2c/3a/3b/4a) were grepped first; decisions already tested there (MED active/passive, VPN backup both directions, equal-MED ECMP, standard mode with inter-region cost DEFAULT for a remote lower MED, BFD for Partner fast failover, peered-VPC custom advertisement, DNS 35.199.192.0/19, all_subnets lost, tagged routes, NCC many VPCs, on-prem to AWS transit, SD-WAN router appliance design, star topology groups, hybrid spoke resource types, link-local /30 fix) were not repeated.

## Verified on docs.cloud.google.com (WebFetch, 2026-12-01)
- BFD overview: VLAN attachments only (Dedicated/Partner), not HA VPN or router appliance; dataplane version 2 (absent field = v1, no BFD); disabled by default; PASSIVE/ACTIVE, at least one active; intervals 1,000–30,000 ms, multiplier 5–16, detection = agreed interval x multiplier; agreed interval = higher of tx/peer rx; no echo/demand; AdminDown + graceful restart recommendation.
- Learned routes: legacy default, standard steps (AS path across Cloud Routers, origin, MED with always-compare option, inter-region cost ADD_COST_TO_MED / DEFAULT, smallest inter-region cost kept); custom learned routes in standard = AS path length 1, Incomplete, MED = priority; recommendation to use legacy.
- Set routing and best path selection modes: network-level flags, `ADD-COST-TO-MED` gcloud spelling, standard-only flags rejected with LEGACY, DEFAULT is the default.
- Advertised routes: session custom mode ignores router config; global routing adds inter-region cost for other regions' subnets; on-prem may not prefer lower MED because of other attributes; prefix inside/outside rules.
- Advertise custom address ranges: arbitrary internal ranges, `all_subnets`, set vs add flags.
- Specify and manage custom learned routes: HA VPN, Dedicated/Partner attachments, router appliances; priority 0–65535, default 100, one per session; add/set/remove flags; overlap with subnet ignored.
- Use MD5 authentication: same key both sides, session flap on change, key not displayed afterward, `--clear-md5-authentication-key`.
- NCC overview (hybrid spokes, no Classic VPN, one type per spoke, same project as hub, peers of a spoke same ASN, different spokes different ASNs); Work with hubs and spokes (include import ranges default empty without data transfer, data transfer can't be changed after creation, per-region / per-site spokes, no data transfer between appliances of the same spoke); Site-to-site data transfer overview; ASN requirements; Router appliance overview (RFC 1918 peering, Cloud Router in subnet region, host project only for Shared VPC, two zones 99.99 %, ECMP, AS path then MED).

## Doubts / not verified on a fetched page
- **Main doubt**: `gcppcne-4b-bps-standard-clr-vs-prepend` relies on the learned-routes page (standard mode gives custom learned routes AS path length 1, compared before MED); the custom learned routes how-to page says only "smaller MED is preferred" for a BGP route vs a custom route, without mentioning AS path.
- ASN requirements page contradicts itself (all Cloud Routers of hybrid spokes on a hub use the same ASN vs different regions may use different ASNs); no question depends on the Cloud Router side, explanations were worded to avoid it.
- Private ASN ranges (64512–65534, 4200000000–4294967294) taken from RFC 6996 as referenced by the ASN page; the numeric ranges weren't printed on fetched pages.
- IP forwarding requirement for router appliance VMs (`ra-sla-forwarding`) and HA VPN tunnels not usable as static route next hops (`clr-unmanaged-peer` distractor) are from established knowledge; the learned-routes page says custom learned routes are "the only way" to define non-BGP routes for HA VPN tunnels and VLAN attachments.
- PSC endpoint for Google APIs reachable from on-premises by custom-advertising its address (`adv-psc-endpoint-onprem`): PSC page not re-fetched.
- Static routes with an internal passthrough NLB next hop exported over VPC Network Peering (`trans-nva-inspection`): peering page not re-fetched in this task.
- `bfd-dataplane-v1`: remedy "create new attachments" follows the course; the BFD page only says v1 can't use BFD (no documented in-place upgrade seen).
- Course chapter 44 says VPC spoke subnets reach hybrid spokes by default; the hubs-and-spokes page says hybrid spoke include import ranges default to empty (no hub subnet ranges) unless set, e.g. `ALL_IPV4_RANGES`. Question `spoke-include-import-ranges` follows the docs; chapter 44 could be updated.
