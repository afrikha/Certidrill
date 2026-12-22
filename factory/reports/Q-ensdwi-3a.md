# Q-ensdwi-3a — report

38 standalone questions, English only, all `status: draft`, in `content/ensdwi/questions/routers/`, id prefix `ensdwi-3a-`.

## Check

`CERT=ensdwi npx tsx factory/validate.ts --prefix ensdwi-3a-` → `38 files, 0 problem(s). Types: single=28 dragdrop=3 multi=6 ordering=1`
(`npm run content:validate -- --cert ensdwi --prefix ensdwi-3a-` → 0 problem(s), 0 warning(s).)

Also checked: no `fr:` field, no model identifier, retired names only as "formerly" (vManage, vBond) or as the CLI keyword `vbond … local ztp-server`. A script compared option lengths, and options were re-balanced where the correct one stood out.

## Distribution

| Objective | Count | Types |
|---|---|---|
| 3.1.1 | 10 | single 7, multi 1, dragdrop 1, ordering 1 |
| 3.1.2 | 10 | single 8, multi 1, dragdrop 1 |
| 3.2.1 | 6 | single 4, multi 1, dragdrop 1 |
| 3.2.2 | 6 | single 5, multi 1 |
| 3.2.3 | 6 | single 4, multi 2 |

Difficulty: 9 easy / 20 medium / 9 hard (24 / 53 / 24 %). The correct options are spread across a–d.
Exhibits: 11 of 38 (about 29 %).

## Exhibits and where their layouts come from

- `enterprise-ztp-config`: Validator running-config with `vbond … local`. Layout from the "Start the enterprise ZTP server" page.
- `tlocext-owner-command`: Layer 2 borrower config. Based on the configure-tloc-extension example.
- `tlocext-l3-gre-dest`: `tloc-extension-gre-to` / `tloc-extension-gre-from … xconnect`. Taken from the "Configure Layer 3 TLOC Extension" tech note (same interfaces and addresses, with the gre-to address changed).
- `tlocext-nat-ports`: `show sdwan control local-properties`. The rows were copied character by character from the L3 TLOC tech note, and only the addresses, ports and color were replaced.
- `od-remote-system`: `show sdwan system on-demand remote-system`. Header and column positions come from the on-demand tunnels tech note.
- `od-policy-backup`: control policy copied from "Configure on-demand tunnels", with the `tloc-action backup` line removed.
- `od-transport-gateway`: `show sdwan running-config system`. Layout from "Verify a transport gateway configuration using the CLI".
- `allow-service-bgp`: tunnel-interface excerpt. The allow-service lines follow the configure-tloc-extension and command-reference examples.
- `private-color-nat`, `vpn0-two-defaults`: short config excerpts that use only commands seen on the pages.
- `multi-route-leak-global`: `route-replicate` config from "Configure route leaking".

## Sources fetched (cisco.com, 26.x guides unless noted)

Onboarding Guide 26.x: pnp-onboarding, pnp-workflow, non-pnp-onboarding, mode-change-bootstrap-file, autonomous-and-controller-modes, on-site bootstrap, one-touch provisioning / generic bootstrap (how, onboard, remove), bootstrap feature history, start-the-enterprise-ZTP-server, upload devices (auto sync, manually), Validator/ZTP authentication, port hopping.
Network Configuration Guide 26.x: TLOC extension (overview, configure, verify, feature history), TLOC/color/encapsulation/system interface, dynamic on-demand tunnels (all sub-pages), transport gateway (all sub-pages).
Routing Configuration Guide 26.x: route leaking between VPNs (overview, restrictions, configure, redistribution, verify, supported protocols).
Interfaces Configuration Guide 26.x: loopback bind/unbind pages.
Multi-Region Fabric Configuration Guide 26.x: mrf-basics.
Cisco Catalyst SD-WAN Design Guide (CVD).
Tech notes: "Configure Layer 3 TLOC Extension" and "Configure and Verify SD-WAN On-demand Tunnels".
Command references: IOS XE qualified CLI reference (tunnel-interface and system commands) and the SD-WAN Command Reference, Configuration Commands (for `set tloc-action`).

## Doubts and deviations

1. **Transport gateway CLI**: the two pages give inconsistent syntax (`omp best-path transport-gateway prefer transport-gateway-settings cloud` vs `… site-types cloud`). `tg-path-preference` therefore uses only the template field names (OMP Transport Gateway Path Behavior, Prefer Transport Gateway Path, Site Types). Main doubt.
2. **Port hopping**: the Onboarding Guide port-hopping page is written for vEdge. `dc-port-hop` relies mainly on the CVD recommendation (disable it at the DC, regional hub and aggregation sites). Checking the exact IOS XE keyword `no port-hop` (system mode) is worthwhile during review.
3. **Layer 3 TLOC extension colors**: the L3 tech note gives the same color to the borrower and the owner, while the L2 example uses different colors. No question depends on whether the colors must match.
4. **Default allow-service values for NTP/STUN** differ between the CVD and the command reference. They were left out: the questions only use DHCP, DNS, HTTPS, ICMP (on) and BGP, OSPF, SSH, NETCONF (off).
5. Ideas dropped because of contradictions in the FIX notes or uncertain facts: TLOC extension on LTE, the behavior of a passthrough on a bound loopback, using route leaking to migrate branches, the bind/unbind CLI keyword (it appears only in prose), and `show ztp entries` (not seen in the fetched text).
6. On the on-demand tech note page, the traceroute example labels look swapped. That example was not used.
7. `multi-vpn0-dynamic` and `vpn0-two-defaults` rely on a single CVD paragraph (static routes recommended, several default routes chosen by tunnel source subnet).
8. `dc-firewall-inspection`, `hub-mpls-controller-reach` and `dd-dc-scaling` rely only on the CVD (no configuration-guide equivalent).
