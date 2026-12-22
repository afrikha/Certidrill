# Q-ensld-4c — QUESTIONS, ENSLD (300-420 v1.1), domain `services`, English only

55 questions in `content/ensld/questions/services/`, prefix `ensld-4c-`: 4.4.1 = 25, 4.5.1 = 30. Types: single 41, multi 8, dragdrop 4, ordering 2. Difficulty: 14 easy, 27 medium, 14 hard. 17 questions have an exhibit. Correct letters of the singles: a 9, b 10, c 11, d 11. `factory/validate.ts`: 0 problems.

## Sources (read 2026-12-22)
- www.cisco.com, WebFetch, one call per message: IOS XE 17.x multicast guide (service reflection, SSM mapping, MSDP); Catalyst 9300 17.15 (PIM, IGMP, SSM, technology overview); Catalyst 9000 basic multicast routing (static multicast routes); ASR 900 bidirectional PIM; white paper on rendezvous points (2002).
- RFC 1112, 2365, 3446, 3618, 3956, 3973, 4541, 4607, 4610, 4611, 5015, 5059, 5110, 5882, 7761, 8313 (read, not cited), 8815.
- WebFetch returns extracts made by a small model, and several long pages (RFC 7761, RFC 5015, MSDP, PIM, IGMP) were read only in part.
- The Catalyst 9500 26.x PIM page listed in R-cisco-16 returned 404: the Catalyst 9300 17.15 page is used instead.
- The titles of the RFC references were not all compared with the HTML title of the page (a scripted check returned only that of RFC 8815).

## Points for review
- `rp-failover-proposals`: "minutes" for BSR comes from the 2002 white paper (about 3 minutes). No other question depends on this value.
- `dr-follows-gateway`: the DR role is in RFC 7761. That HSRP has no influence on it is a deduction, and no Cisco page on the alignment of HSRP and DR was read.
- `bidir-traffic-to-rp`: the WAN overload is deduced from "traffic is unconditionally sent up the shared tree toward the RP". The remedy in the explanation (RP address at the mine) is also deduced.
- `bidir-rp-redundancy`: uses only the unassigned address of a shared subnet, which Cisco describes. The phantom RP with different prefix lengths (chapter 44) was not found on a Cisco page, so no question uses it.
- `msdp-without-bgp`: the order of several default peers was read only as an extract ("redundant default peers for failover").
- `reflection-two-borders`: two sources and a choice by the application come from the course; the Cisco page says only that identical feeds can enter at two points.
- `anycast-msdp-addresses`: the configuration has not been run on a device. The fault is a violation of RFC 3446 (unique MSDP addresses).
- `ssm-pilot-inventory`: the Cisco page says that older snooping devices "might not" recognize IGMPv3 reports, so the question asks for a risk.
- Traffic, delay and timeline values are invented for the scenarios.

## Overlap
- `1c-af-multicast-rpf-topology` (BGP multicast family for RPF) and `rpf-one-router-exception` (static multicast route, no new protocol).
- `3a-s3-multicast-over-unicast` (GRE or provider multicast VPN) and `gre-over-unicast-wan` (PIM and RPF on the tunnel).
- Inside the batch, overlapping groups appear in `exchange-feed-overlap`, `mixed-design-review`, `dd-service-models` and `dd-border-translation`, as one element of the last three.

## Chapter to complete (44)
- Embedded RP for IPv6 (`dd-rp-mapping`, `ipv6-anycast-rp`).
- Role and election of the PIM designated router on a receiver segment (`dr-follows-gateway`).
- Dense mode: flood and prune (`dense-mode-over-branches`).
- Mapping of groups to MAC addresses, 23 bits (`group-plan-mac-overlap`).
- 239.255.0.0/16 (local scope) and 239.192.0.0/14 (organization scope), boundary between sites (`local-scope-per-site`).
- SPT threshold limited to a list of groups (`spt-threshold-by-group`); (S,G) entries that remain near the sources with an infinite threshold (`bidir-many-senders`).
- Applications without a source that already use 232.0.0.0/8 (`legacy-app-in-ssm-range`); only the last-hop routers need SSM support (`ssm-in-sparse-network`); switches that don't snoop IGMPv3 (`ssm-pilot-inventory`).
- Static membership on Vif1, because PIM and IGMP aren't translated (`reflection-completes`).
