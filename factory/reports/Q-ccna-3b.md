# Q-ccna-3b — questions, CCNA, routing, objectives 3.2.1–3.2.4 (2026-12-07)

## Output
- 58 questions in `content/ccna/questions/routing/ccna-3b-*.yaml`, `status: draft`, English only (no `fr` key).
- Per objective: 3.2.1 default route 15 (`ccna-3b-def-*`), 3.2.2 network route 15 (`ccna-3b-net-*`), 3.2.3 host route 14 (`ccna-3b-host-*`), 3.2.4 floating static 14 (`ccna-3b-flt-*`).
- Types: single 42, multi 10 (all "Choose two."), dragdrop 4 (one per objective), ordering 2 (3.2.2, 3.2.4). No scoring NOTE.
- Difficulty: 17 easy / 29 medium / 12 hard (each objective about 30/50/20).
- Exhibits (`text` blocks): 25 of 58 stems, a little above the third asked: most troubleshooting decisions need the configuration or the table.
- Four stems evaluate an AI assistant's recommendation: `def-ai-l3-switch` (ip default-gateway on a routing switch), `net-ai-summary-gap` (/22 that misses a fifth /24), `host-ai-return-path` (host route as return path), `flt-ai-distance-255` (AD 255 as "last resort").
- Checks: `CERT=ccna npx tsx factory/validate.ts --prefix ccna-3b-` → `58 files, 0 problem(s)`; `npm run content:validate -- --cert ccna --prefix ccna-3b-` → `0 problem(s), 0 warning(s)`.

## Overlap with batch 3a (checked by grep of every 3a stem)
- As the orchestrator asked, no question reuses the "static AD 100 beats OSPF 110" trap of `ccna-3a-ai-static-ad100`. Floating questions test instead: backup of a static default, ranking of several floating routes, return of the primary, primary kept by `permanent`, primary kept by an Ethernet next hop (tracking fix), primary kept by recursion through a less specific route, host route that does not float against a /24, AD 255, failover sequence and outputs. The only lower-AD distractor left is a static route without any distance (AD 1) in `flt-m-valid-backups` (option b).
- Close to 3a but with a different decision: `flt-ipv6-default-backup` (an IPv6 floating default absent from the table is normal) is near `ccna-3a-m-static-missing-causes` (option "same prefix through OSPF" with AD 130); `host-link-down-fallback` uses the "route removed when the next hop goes down" rule of `ccna-3a-static-next-hop-down` but asks where traffic falls back (the /16); `host-dd-destinations` and `net-overlap-21-next-hop` are longest-match items built from static configurations. Drop one of them if the bank is judged too dense on longest match.

## Sources fetched (2026-12-07)
- Configure a Next Hop IP Address for Static Routes (tech note 118263): interface-only routes on Ethernet ARP for every destination (CPU, ARP cache), interface + next hop recommended, recursive static routes, floating example with AD 250, primary kept installed by recursion through a less specific route and fix by exit interface, AD 255 never installed.
- IP Routing Configuration Guide, Cisco IOS XE 17.x - IPv6 Routing: Static Routing: `ipv6 unicast-routing` prerequisite, directly attached / recursive / fully specified, self-recursive routes not installed, recursive IPv6 static not resolved through ::/0 by default and `ipv6 route static resolve default`, floating (any form, example AD 210), `show ipv6 route static` output incl. `via ::, Null0`.
- IP Routing Protocol-Independent Commands A through R [IOS XE 17], `ip route`: syntax, distance 1–255 (default 1), `permanent` (route kept when the interface shuts down), `track` (installed only while the object is up), `name`, interface-only default route warning.
- Cisco IOS IPv6 Command Reference, ipv6 ospf de to ipv6 sp, `ipv6 route`: interface mandatory with a link-local next hop; default distance 1.
- Configure a Gateway of Last Resort that Uses IP Commands (16448): `ip default-gateway` only with IP routing disabled, several 0.0.0.0/0 routes load-balance, static default not propagated by OSPF (default-information originate), `S*` and gateway-of-last-resort lines.
- Understand Administrative Distance (15986): AD table, AD 255, floating example ([250/0] after OSPF loss), unresolvable next hop not installed, AD only for the same prefix.

## Not verified on a fetched page (from established IOS behaviour, please review)
- IOS rejects `ip route` when the prefix has bits outside the mask ("Inconsistent address and mask"): used only in the explanation of the `0.0.255.255` distractor of `net-dd-route-forms`.
- Interface-only host route on Ethernet works only if the neighbor answers ARP for the destination (proxy ARP) (`host-interface-only-ethernet`): the tech note says the router ARPs for every destination; "proxy ARP" is my wording.
- A fully specified IPv6 route to a link-local next hop on the wrong interface is still installed (`def-ipv6-wrong-interface`): follows the guide's validity rule (interface up and IPv6-enabled); not seen as output.
- Order of events in `flt-ord-failover` (connected route removed, then primary static, then floating installed) is the logical order; IOS may process it almost at once.
- `clear ip route *` (distractor of `flt-primary-returns`), `ip host` (distractor in 3.2.3), `show ip interface brief` and `traceroute` exhibit layouts (trimmed: no VRF info line, no header) are written from known IOS output.
- `ipv6 enable` described as unnecessary when a global address is configured (`def-ipv6-unicast-routing`).

## Other notes
- `default-information originate` appears in `def-ospf-originate` (3.2.1, static default propagated to OSPF); it may overlap with an OSPF batch if 3c/3d also test it.
- `shuffle: false` on two numeric/next-hop lists (`net-overlap-21-next-hop`, `flt-ipv6-lowest-backup`) and on `host-count-static-32` (ascending numbers).
