# Q-ccna-3a — questions, CCNA, routing, objective 3.1.1 (2026-12-07)

## Output
- 58 questions in `content/ccna/questions/routing/ccna-3a-*.yaml`, all `objective: "3.1.1"`, `status: draft`, English only (no `fr` key).
- Types: single 42, multi 10 (9 "Choose two.", 1 "Choose three."), dragdrop 4, ordering 2. Difficulty: 17 easy / 29 medium / 12 hard.
- Check: `CERT=ccna npx tsx factory/validate.ts --prefix ccna-3a-` → `58 files, 0 problem(s)`; `npm run content:validate -- --cert ccna --prefix ccna-3a-` → `0 problem(s), 0 warning(s)`.
- No CCNA question existed before this batch (grep of `content/ccna/questions/`: empty), and there was no course chapter for 3.1 yet.

## What is tested (one decision per question)
Route codes (C, L, S, S*, O, O IA, O*E2, B; IPv6 O, OI), the [AD/metric] fields, the timestamp, `Gateway of last resort` line, "variably subnetted" header (not a route), longest prefix match (IPv4 /16–/32 and IPv6 /48–/64 including nibble boundaries /60 and /62), AD comparisons (connected, static, eBGP, iBGP, EIGRP, OSPF, RIP, 255), metric inside one protocol, OSPF cost (reference bandwidth 100 Mbps, T1 = 64, 100 Mbps and 1 Gbps both cost 1), ECMP, local /32 and /128 routes, recursive next-hop lookup (one and two levels), static route to an exit interface (AD 1), static route removed when its next hop goes down, routing loop between two routers, backup route reinstalled after failure, `show ip route <address>`, `show ip route ospf`, `longer-prefixes`, `show ip cef <address>`. Three stems evaluate an AI assistant's recommendation (AD 100 "floating" static, summary 10.0.0.0/8 vs missing default route, metric read as hop count).

## Sources (fetched 2026-12-07)
- Understand Administrative Distance (tech note 15986): AD table, [AD/metric] format, RIB installation sequence, LPM at forwarding, AD 255 not installed, floating static, unresolvable next hop → not installed.
- Configure Route Selection for Routers (tech note 8651-21): AD/metric/prefix length, backup route registration and reinstallation, LPM example.
- IP Routing Protocol-Independent Command Reference S through T [Cisco IOS XE 17]: `show ip route` syntax (protocol, longer-prefixes, supernets-only, summary), codes, field descriptions, `show ip route <address>` output, subnetted headers.
- Cisco IOS IPv6 Command Reference (show ipv6 ri to si): `show ipv6 route` codes (O, OI, OE1, OE2), [AD/metric], link-local next hops, local /128 routes.
- Configure a Gateway of Last Resort that Uses IP Commands; How Does OSPF Generate Default Routes? (default-information originate = E2, metric 1); OSPF Command Reference A (auto-cost: reference 100 Mbps, T1 cost 64); RFC 4632 (longest match); RFC 5340 §2.5 (OSPFv3 uses neighbors' link-local addresses as next hops).

## Doubts and deviations
- Exhibits: 35 of 58 stems carry a `text` block (task asked about a third). For "Interpret a routing table" most decisions need a table; several are one-line entries. Reduce if the orchestrator wants the third strictly.
- IPv6 exhibits are shown as partial output (route lines only, no "IPv6 Routing Table - default - N entries" header) to avoid inventing an entry count. The format of the route lines follows the fetched command reference (`via FE80::2, GigabitEthernet0/0/1`, `via 2001:DB8:...` for a static route with a global next hop).
- IPv4 exhibits omit the Codes legend (output trimmed, as allowed); every "is subnetted / variably subnetted, N subnets, M masks" header was counted against the routes shown.
- `show ip route <address>` exhibit (ccna-3a-show-route-address) uses the reference's routing-descriptor format `* 10.0.12.2, from 10.255.0.3, via GigabitEthernet0/0/1`; current IOS XE may also print the age in that line. Not verified on a device.
- `show ip cef <address>` (ccna-3a-m-commands-route-lookup) is a correct answer from experience; the fetched pages show `show ip cef` output but not the address form explicitly.
- RIP, EIGRP and BGP appear only as route sources to compare administrative distances (v2.0 does not configure them); ccna-3a-backup-route-reinstall uses OSPF + RIP for the backup-route behaviour documented in tech note 8651-21.
- ccna-3a-ai-static-ad100 touches floating static routes (3.2.4, batch 3b) from the routing-table side only (AD 100 < 110 installs the static); batch 3b should not reuse that exact trap.
- ccna-3a-ospf-default-e2 and ccna-3a-ospf-inter-area-code show O*E2 and O IA codes, which come from ASBR/multi-area OSPF (beyond single-area configuration in 3.3); they are kept as code-reading items only.
