# Q-ensdwi-1a — report

## Result

- 45 questions, all `status: draft`, English only, in `content/ensdwi/questions/architecture/`, prefix `ensdwi-1a-`.
- Per objective: 9 each for 1.1.1, 1.1.2, 1.1.3, 1.1.4, 1.1.5.
- Types: single 32, multi 8, dragdrop 3, ordering 2.
- Difficulty: 10 easy, 24 medium, 11 hard.
- Exhibits: 14 questions (5 `show sdwan` outputs, 9 configuration excerpts).
- Correct answer positions of the single questions: a 8, b 7, c 9, d 8. Five singles use `shuffle: false` (numeric values in ascending order).
- Check: `CERT=ensdwi npx tsx factory/validate.ts --prefix ensdwi-1a-` → `45 files, 0 problem(s)`; `npm run content:validate -- --cert ensdwi --prefix ensdwi-1a-` → 0 problem(s), 0 warning(s).

## Sources (fetched on 2026-12-15)

- Design Zone for Branch/WAN - Cisco Catalyst SD-WAN Design Guide (planes, onboarding, NAT types, ports, IKE-less keys, anti-replay and multi-SNS, BFD and app-route timers, OMP paths, OMP graceful restart and rekey, Manager cluster and disaster recovery).
- Cisco IOS XE Catalyst SD-WAN Qualified Command Reference Guide: System, SD-WAN Tunnel Interface, OMP, BFD, Security and Troubleshooting commands.
- Release 26.x guides: Routing (OMP route advertisements, OMP paths, OMP graceful restart, BFD, Troubleshoot common BFD errors), High Availability (control components redundancy), Security (overview), Interfaces (VPN ethernet interface), Multi-Region Fabric (basics, transport gateways, route aggregation, end of support for three types of regions).
- Getting Started Guide 17.x, bring-up process (Manager personas): no 26.x page with the persona list was found.

## Exhibits

- `show sdwan control connections` follows the layout of the 26.x page "Troubleshoot common BFD errors"; `show sdwan bfd sessions` and `show sdwan omp routes` (legend version) follow the samples of the Troubleshooting Commands page. Peer types stay `vsmart` and `vmanage`, as the device prints them.
- Configuration exhibits use the running-config hierarchy of the command reference examples (`system`, `sdwan` / `interface` / `tunnel-interface`, `sdwan` / `omp`, `security` / `ipsec`, `bfd color`, `sdwan omp` / `address-family ipv4 vrf`).
- The Manager outage question (`mgr-outage-data-plane`) has no exhibit: a WAN Edge router without a Manager connection is out of equilibrium and connects to the Validator permanently, and I saw no sample of a Validator line in `show sdwan control connections`.

## Doubts for review

1. **Restrict (tloc-restrict-color).** The IOS XE syntax of the restrict keyword (`color mpls restrict`) does not appear on the command reference page I fetched. The design guide says that the keyword is "specified along with the color", and the 26.x interface guide has a "Restrict" option. The option is written in prose, without CLI syntax.
2. **Contradictions in the documentation, kept out of the answers:** replay window maximum (4096 in the design guide, 8192 in the command reference); BFD dead time (3 s in the 26.x HA overview, versus hello 1 s × multiplier 7 elsewhere); number of Controllers per domain (8 or 12 depending on the page); OMP holdtime defaults that change by release; whether OSPF external routes are advertised to OMP by default; persona numbering at the Manager first-boot prompt (the bring-up page contradicts itself).
3. **Port hopping.** The 26.x interface guide says "Port Hop" is deprecated from 17.18.1a in favor of "Full Port Hop", disabled by default. No question depends on whether port hopping is on by default; `nat-port-offset` only asks for the first base port with `port-offset 1` (12347).
4. **MRF region types.** Secondary regions, subregions and management regions are not recommended from 20.15.1/17.15.1a, and 17.15.x is the last release with subregions. Only `mrf-subregion-replacement` mentions them, as the reason for the migration to tunnel groups.
5. **Transport gateway.** `mrf-transport-gateway` relies on the 17.16.1a/20.16.1 restriction: in an MRF network, only border routers are configured as transport gateways.
6. **send-path-limit.** The design guide recommends up to 16 on the Controllers; the command reference gives a range of 1 to 32. The question asks only which parameter to raise, not a value.
7. **vRoutes.** The 26.x routing guide gives "OMP routes (also called vRoutes)". The objective's "vRoute" is used with that meaning.
