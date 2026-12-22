# Q-ensdwi-3b — report

## Result

- 45 questions, all `status: draft`, English only, in `content/ensdwi/questions/routers/`, prefix `ensdwi-3b-`.
- Per objective: 3.3.1 (Configure OMP) 20, 3.4.1 (Configure TLOCs) 20, 3.5.1 (VRRP) 5.
- Types: single 32, multi 8 (all "Choose two.", 5 options), dragdrop 3, ordering 2.
- Difficulty: 10 easy, 24 medium, 11 hard.
- Exhibits: 12 questions (1 `show sdwan omp peers` output, 11 configuration excerpts). Slightly under a third: several scenarios read better in prose than with a configuration that would give the answer away.
- Correct answer positions of the single questions: a 7, b 8, c 9, d 8. Multi answers are spread (a+d, a+e, b+c, b+d, b+e twice, c+d, d+e). Three singles use `shuffle: false` (numeric values in ascending order).
- Check: `CERT=ensdwi npx tsx factory/validate.ts --prefix ensdwi-3b-` → `45 files, 0 problem(s)`; `npm run content:validate -- --cert ensdwi --prefix ensdwi-3b-` → 0 problem(s), 0 warning(s).
- No overlap with the decisions of the 1a questions on OMP and TLOCs (route types, session count, send-path-limit as the parameter to raise, GR peer timer and rekey ratio, restrict, TLOC tuple). TLOC extension, dynamic tunnels and underlay/overlay are left to 3a; VRRP questions stay on 3.5.1 basics (tracking, Track OMP / prefix list, TLOC preference change).

## Sources (fetched on 2026-12-22)

- Release 26.x Routing Configuration Guide, Overlay Management Protocol: OMP route advertisements, OMP route redistribution (best-path order, origin types, AD), Configure OMP, OMP graceful restart, OMP paths.
- Release 26.x Interfaces Configuration Guide: Configure VPN ethernet interface; VRRP Interface Tracking (Configure VRRP, VRRP, Restrictions, Verify VRRP tracking, VRRP tracking use cases, Feature history).
- Cisco IOS XE Catalyst SD-WAN Qualified Command Reference Guide: OMP Commands, SD-WAN Tunnel Interface Commands, Troubleshooting Commands, VRRP Commands.
- Design Zone for Branch/WAN - Cisco Catalyst SD-WAN Design Guide (colors, carrier, tunnel groups, TLOC preference and weight, VRRP tracking, max-control-connections).

## Exhibits

- `omp-peers-down-in-gr` follows Example 3 of `show sdwan omp peers` on the Troubleshooting Commands page (Controller view with `down-in-gr` and `down` rows); addresses changed, peer types kept as printed (`vedge`, `vsmart`).
- Configuration exhibits use the running-config hierarchy of the command reference examples (`sdwan` / `omp` / `timers`, `address-family ipv4 vrf`, `sdwan` / `interface` / `tunnel-interface`, `omp` / `filter-route` / `outbound tloc-color`). `vrrp-track-list-and` reproduces the configuration-mode transcript of the VRRP Commands page (`track … line-protocol`, `track 400 list boolean and`, `vrrp 1 address-family ipv4`, `track 400 decrement 10`).
- `show sdwan control local-properties` is asked as a command (`tloc-local-properties`) but not shown: the interface table on the page is wrapped and its columns cannot be aligned reliably.

## Doubts for review

1. **Contradictions kept out of the answers.**
   - VRRP advertisement timer default: 100 ms in the template page versus 1 s in the design guide. `vrrp-track-prefix-list` only uses Cisco's warning that 100 ms can make VRRP fail under heavy LAN traffic.
   - VRRP tie-break between equal priorities (higher IP in one page, lower LAN IP in the design guide): no question depends on it.
   - OSPF external routes: the command reference says they are advertised by default, the routing guide says they are not. Not used.
   - The configuration-group OMP page says connected and static routes are not advertised by default, contrary to the template, CLI and redistribution pages. `multi-omp-auto-redistribution` is set explicitly on a **feature template** at its defaults and follows the redistribution page (connected, static, OSPF intra/inter-area automatic).
   - OMP graceful restart timer: "0 disables" on the configuration-group page versus a CLI range of 1–604800. Not used.
   - OMP hold time default changed across releases (60, 300, 5400, 300). Questions give the configured values explicitly.
   - The routing guide has an HSRP chapter while the command reference says VRRP is the only FHRP supported. Not used.
2. **Track OMP CLI.** From 17.18.1a, enabling Track OMP renders `vrrp track omp decrement 10` instead of `vrrp track omp shutdown`. `order-vrrp-track-omp` therefore describes the documented behavior (a new default gateway is elected among routers that still have an OMP session) without saying whether the primary shuts down or only decrements.
3. **TLOC preference has no CLI keyword in the command reference.** Questions use the IPSEC Preference / GRE Preference fields of the Ethernet Interface feature; weight uses `encapsulation ipsec weight N`, which is documented.
4. **Track list example.** In `vrrp-track-list-and`, the stem states Edge32's priority (95) and that preemption is enabled on both routers, so the result does not depend on preemption defaults.
5. **Route filtering by TLOC color.** `tloc-color-filter-compat` relies on the command reference example (`compatible lte private1`) and its statement that a router with only private-color TLOCs does not receive routes for public-color TLOCs; the full default compatibility matrix is not published on the page.
6. **Hello timers between edge and controller.** `tloc-hello-edge-values` relies on the tunnel interface command page: for edge-to-controller tunnels, the WAN Edge device's hello interval and tolerance are used.
