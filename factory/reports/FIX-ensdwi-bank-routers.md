# FIX-ensdwi-bank-routers — correction pass, domain `routers`

Scope: the 137 questions in `content/ensdwi/questions/routers/` (prefixes 3a, 3b, 3c). All of them were read against the Q-ensdwi-3a/3b/3c reports and the cisco6-pipeline notes. 9 files changed. Every question is still `status: draft`. Ids, objectives, types and difficulty are unchanged.

Check: `npm run -s content:validate -- --cert ensdwi` → 683 files, 0 problem(s), 0 warning(s). No model identifier was found in the domain.

## Changed files

- `ensdwi-3a-dc-port-hop.yaml`: `no port-hop` is confirmed in system configuration mode (config-system), and port hopping is on by default on IOS XE devices. Option c's explanation no longer says port hopping is "disabled by default" on controllers, a claim the docs don't make; the port-hopping page only says it is "generally not needed" there. The Design Guide reference was replaced with the System Commands page of the command reference. Sources: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/command/iosxe/qualified-cli-command-reference-guide/m-system-commands.html and https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/onboarding/sdwan-onboarding-guide/firewall-ports-for-deployments/port-hopping.html
- `ensdwi-3a-tg-path-preference.yaml`: the stem now uses the exact field name, "Transport Gateway Path Behavior" of the Cisco OMP feature template (the old stem said "OMP Transport Gateway Path Behavior"). The options keep the template names only. The answer is confirmed: the direct path is the default, and prefer + site type cloud prefers the gateway only for that site type. Sources: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/network/network-configuration-guide/transport-gateway-ref/configure-the-transport-gateway-path-preference.html and https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/network/network-configuration-guide/transport-gateway-ref/information-about-transport-gateways.html
- `ensdwi-3a-tlocext-nat-ports.yaml`: the stem's firewall rule now filters on **source** port. The Design Guide gives the NAT overload ports, 5062–6200, as source ports. With a filter on "ports" in general, a firewall filtering on destination port 12346 would have let the traffic through. Source: Design Guide (CVD) https://www.cisco.com/c/en/us/td/docs/solutions/CVD/SDWAN/cisco-sdwan-design-guide.html
- `ensdwi-3b-multi-vrrp-tracking-support.yaml`: fixed a typo ("..") and completed the explanation (no IP prefix object, 16 objects at most per track list). Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/interfaces/interfaces-configuration-guide/vrrp-int-tracking/restrictions-for-vrrp-interface-tracking.html
- `ensdwi-3b-order-vrrp-track-omp.yaml`: from 17.18.1a, Track OMP renders as `vrrp track omp decrement 10` instead of `shutdown`. The stem now states the priorities (105 and 100) and preemption, so the takeover by Edge52 holds under both forms. Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/interfaces/interfaces-configuration-guide/vrrp-int-tracking/configure-vrrp.html
- `ensdwi-3b-tloc-exclude-controller-group.yaml`: removed an unsourced claim from option a's explanation (that without affinity the router picks "the Controllers with the higher system IP"). Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/command/iosxe/qualified-cli-command-reference-guide/m-sdwan-tunnel-interface-cmds.html
- `ensdwi-3c-cg-device-template-conflict.yaml`: removed an unconfirmed claim from option a's explanation (that a tag cannot be added to a device attached to a template). It now rests on the confirmed rule: a device has a template or a group, never both. Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/config-groups/configuration-group-guide/introduction.html
- `ensdwi-3c-multi-ospf-into-omp.yaml`: wrong option b used to be "OSPF external routes are advertised into OMP". Whether that is true is contested: the command reference says these routes are advertised by default in the global OMP configuration, and the 26.x guide says they need `advertise ospf external`. Option b is now "remote routers install with AD 110", which is wrong because OMP routes have AD 251 on IOS XE. Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/routing/routing-configuration-guide/OMP-routing-protocol-ref/omp-route-redistribution.html
- `ensdwi-3a-od-remote-system.yaml`: option d's explanation now follows the doc's wording ("track the traffic activity … in both directions"). Source: https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/network/network-configuration-guide/dynamic-ondemand-tunnels/mechanism-of-on-demand-tunnels.html

## Points to settle first

- **`no port-hop`**: confirmed. `port-hop (system)` is in config-system, and `port-hop` also exists in tunnel-interface mode, which `ensdwi-3b-dd-tloc-tunnel-settings` uses.
- **Transport gateway path preference**: settled. The question uses the template field names only. The page's CLI is `best-path transport-gateway {prefer | ecmp-with-direct-path}` plus `omp best-path transport-gateway-settings site-types …`, and the page itself mixes these two forms, so no CLI form appears in a question.
- **OSPF external routes into OMP**: the questions follow the 26.x guide, and chapters 33 and 34 say the same. `ensdwi-3c-ospf-advertise-external` holds under both readings: the stem states the symptom, and its exhibit has no global address family. `multi-ospf-into-omp` was rewritten (above).
- **VRRP timer and tie-break**: the configuration guide gives 100 ms and, for equal priority, the higher IP. The Design Guide gives 1 s and the lower LAN IP. No answer depends on either.
- **BGP distance**: the 26.x redistribution page lists iBGP 200 and eBGP 20 and has no "BGP local" entry. `ensdwi-3b-omp-ad-local-bgp` uses iBGP 200 only, so it stays.
- **Track OMP and 17.18.1a**: handled in `order-vrrp-track-omp`.
- **TLOC extension over LTE**: no question depends on it.

## Checked and left as is (confirmed)

The following were confirmed:
- OMP timers and the rule between them (hold time ≥ 2 × hello tolerance; the higher hold time wins; keepalive = hold/3; advertisement interval in seconds; EOR 300 s).
- `send-path-limit` and `ecmp-limit` (default 4); `aggregate-only`; a VRF setting does not override the global one; AS path auto-translation (255 minus 1 per AS); `propagate-aspath`; `overlay-as`; `distance` (an OMP command, so option c of tloc-pref-wan-to-lan is real).
- `filter-route outbound tloc-color` and `system tloc-color-compatibility`.
- The best-path order (AD → OMP preference → … → TLOC preference → origin) and the origin order; OMP AD 251; the TLOC-preference/AAR asymmetry.
- Tunnel interface values: allow-service defaults, `sshd`, weight 1–255, hello units and ranges, edge values on controller tunnels, last-resort 7 s, low-bandwidth-link, max-control-connections 0–100, nat-refresh 5 s, vmanage-connection-preference 0–8 / 5.
- On-demand: PWK, unidirectional flows, TLOC reset, set tloc-list, multi-homed sites, no on-demand on the hub, `service TE vrf global`, the transport gateway method without a control policy, idle timeout 10 min.
- Route leaking: 1000 routes, no IPv6, no OMP routes, no `all` keyword, `C+`.
- From the Design Guide: tunnel group rules, carrier, color reuse, NAT overload ports, multiple default routes in VPN 0, dynamic routing in VPN 0.
- L3 TLOC extension: `gre-to` points to the other router's interface address, as in tech note 220333.

## Not confirmed / left as is

- **Near-duplicate**: `ensdwi-3b-omp-propagate-aspath` (3.3.1) and `ensdwi-3c-bgp-propagate-aspath` (3.5.3) both answer "add `propagate-aspath`". The 3b question tests the "on every router" detail and the 3c question the basic case. They have different objectives, so both were kept; a later pass can rewrite the 3c one if preferred.
- **`ensdwi-3c-eigrp-transport-side`**: the 26.x OSPF and BGP overview pages say "any VRF except transport and management". The Configure OSPF page, the Transport & Management profile and the Design Guide allow OSPF and BGP in VPN 0, and `allow-service bgp/ospf` exists for this purpose. Kept: the answer (EIGRP is not supported on the transport side) is stated explicitly by Cisco.
- **`ensdwi-3c-mcast-data-policy-default`**: Cisco only says to use `default-action accept` because data policies do not match multicast; that a drop default blocks multicast is an inference. Kept.
- **`ensdwi-3a-tlocext-nat-ports`**: the exhibit's wrapped header follows tech note 220333; its column alignment was not checked character by character in this pass.
- **Exhibits and GUI facts of the 3c batch** (configuration groups, policy groups, multicast pages) and of the CVD-only 3a questions were not re-fetched one by one in this pass. They were reread for consistency and agree with the sources the Q reports list.
- **Reference titles**: those of the pages fetched in this pass match. Titles not re-fetched were left as they are, for example the MRF page title in `ensdwi-3a-mrf-core-full-mesh`.
- **Hosts**: none outside `lib/vendors.ts` were used.

## For FIX-ensdwi-course

- Chapter 34, key points (line 180): "Into OMP by default: OSPF intra- and inter-area only" leaves out connected and static routes, which the CLI, template and redistribution pages say are also advertised by default. Chapter 33, line 227, already says it correctly.
- The command reference (OMP Commands, `advertise`) says OSPF external routes are advertised by default in the global OMP configuration, while the chapters follow the 26.x guide. If the chapter mentions the command reference at all, it should note the contradiction; otherwise keep it as it is.
- Chapter 33/34 (VRRP, if covered): Track OMP renders as `vrrp track omp decrement 10` from 17.18.1a (formerly `shutdown`), and Track OMP failover waits for the OMP hold timer.
