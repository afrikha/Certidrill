# Q-ccna-auto-6a — report (questions, CCNA Automation, domain `network`)

57 standalone questions in `content/ccna-auto/questions/network/`, prefix `ccnaauto-6a-`, English only, `status: draft`.

| Objective | single | multi | dragdrop | ordering | Total |
| --- | --- | --- | --- | --- | --- |
| 6.1.1 MAC addresses and VLANs | 14 | 3 | 1 | 1 | 19 |
| 6.2.1 IP addresses, routes, masks, gateways | 14 | 4 | 1 | 0 | 19 |
| 6.3.1 Switches, routers, firewalls, load balancers | 13 | 3 | 2 | 1 | 19 |
| Total | 41 | 10 | 4 | 2 | 57 |

Difficulty: 17 easy, 29 medium, 11 hard (30 / 51 / 19 %). 17 questions have exhibits (Python, JSON, `show` output, `ip route`, `ip neigh`, `traceroute`, load balancer status, AI assistant recommendation). Positions of the correct single answers: a 10, b 13, c 10, d 8.

Checks: `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-6a-` -> 57 files, 0 problem(s); `npm run content:validate -- --cert ccna-auto --prefix ccnaauto-6a-` -> 0 problem(s), 0 warning(s). Every subnetting, prefix and `ipaddress` result was checked by running Python 3.

## Sources fetched (2026-12-08)

- docs.python.org `ipaddress` (strict `ip_network`, `ip_interface`, `hosts()` incl. /31 and /32, `num_addresses`, `is_private`/`is_global` for 100.64.0.0/10).
- cisco.com: "Configure IP Addresses and Unique Subnets for New Users", "Configure Route Selection for Routers" (longest prefix, AD, metric), "Configure a Gateway of Last Resort that Uses IP Commands" (`S*`, candidate default), "Understand Ping and Traceroute Commands" (TTL, Time Exceeded, unroutable packet dropped with ICMP unreachable), Catalyst 9300 17.12 VLAN guide "Configuring VLANs" (ranges 1–1005 / 1006–4094, 1002–1005 reserved, inter-VLAN traffic must be routed) and "Configuring VLAN Trunks" (802.1Q, native VLAN 1 default, allowed 1–4094, dynamic auto default), System Management guide "Administering the Device" (source learning, per-VLAN table, aging 300 s, static entries), "What Is a Firewall?" (proxy, stateful, UTM, NGFW, virtual), "Understand the Zone-Based Policy Firewall Design" (deny all between zones, same zone allowed, `inspect` vs `pass`, DMZ), "Cisco IOS Server Load Balancing Configuration Guide - Information About Cisco IOS SLB" (virtual/real server, server farm, algorithms, probes, sticky, directed mode NAT), "What Is Network Switching?", "What is a Switch vs a Router?".
- rfc-editor.org: RFC 9542 (OUI, I/G and U/L bits, 01-00-5E), RFC 1918.
- man7.org `ip-route(8)` (`default`, `via`, `dev`, `scope link`).

## Doubts and choices

1. **Facts from standard knowledge, not stated on a fetched page**: 802.1Q VLAN ID is 12 bits and 4095 is reserved (`vlan-id-validation`; the Cisco page only says 1–4094 are configurable); flooding of unknown unicast frames inside the VLAN (`unknown-unicast-flood`; the fetched Catalyst page describes learning, forwarding and filtering but not unknown unicast); routers rewrite both MAC addresses and decrement the TTL (`router-changed-fields`, `server-sees-router-mac`); `::1` loopback and `ff02::1` all-nodes multicast (`ipv6-link-local`, RFC 4291 not fetched, reference is the `ipaddress` page).
2. **Outputs are short reconstructions**, not captures: `show mac address-table dynamic`, `show interfaces trunk`, `show ip route` (codes legend trimmed), Linux `ip route`, `ip neigh`, `traceroute -n`, and a vendor-neutral load balancer status table. The device inventory API and controller JSON in two exhibits are deliberately generic (no real API path is claimed).
3. **Load balancer reference**: the only fetched Cisco page that defines load balancing concepts is the IOS SLB configuration guide, an old product guide. The concepts used (virtual server, real server, server farm, probes, least connections, weighted round robin, sticky, directed mode server NAT) are generic, but a reviewer may prefer a current Cisco source.
4. **Zone-based policy firewall** (`zbf-inspect-action`, `dmz-zone-policy`): an IOS XE feature used to show stateful (`inspect`) versus stateless (`pass`) policies and the default deny between zones; slightly more product-specific than the rest of 6.3.1.
5. **Overlap with the parallel batch 6b** (checked at the end of the run): three of my questions repeated 6b decisions with the same answer (stateful return traffic allowed, failed pool member excluded, component matching from a description), so I replaced them with `zbf-inspect-action` (answer: `inspect`, not "no rule needed"), `utm-firewall` and `match-lb-terms`. `lb-least-connections` still shows a DOWN member, but the deciding detail is least connections. Reviewer: compare 6.3.1 load balancer items with `ccnaauto-6b-topo-*` once 6b and 6c are final.
6. **Internal near-overlap kept on purpose**: `server-sees-router-mac` (6.1.1, which source MAC the server sees) and `router-changed-fields` (6.3.1, choose three fields a router changes) share the MAC rewrite fact; the second also tests TTL and the unchanged IP addresses and ports.
7. Device CLI configuration is out of scope in the profile: no question asks for a configuration command; CLI appears only as output to read.
