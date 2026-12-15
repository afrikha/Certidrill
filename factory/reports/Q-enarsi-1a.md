# Q-enarsi-1a — questions ENARSI, domain `layer3`, objectives 1.1.1–1.3.1

66 files `content/enarsi/questions/layer3/enarsi-1a-*.yaml`, all `draft`, English only. Validator: `66 files, 0 problem(s). Types: single=48 dragdrop=5 multi=11 ordering=2`.

- Per objective: 1.1.1 = 22 (16 single, 4 multi, 2 dragdrop), 1.2.1 = 22 (16 single, 4 multi, 1 dragdrop, 1 ordering), 1.3.1 = 22 (16 single, 3 multi, 2 dragdrop, 1 ordering).
- Difficulty: 16 easy, 33 medium, 17 hard (1.1.1 6/11/5, 1.2.1 5/11/6, 1.3.1 5/11/6).
- Single answers spread: a 9, b 16, c 13, d 10.
- Exhibits: 22 files (show ip route / show ip bgp layouts seen on Cisco tech notes 8606, 49111, 112236, 221891; the rest are configuration excerpts).
- Multi: "(Choose two.)", 5 options, no scoring note.

## Sources fetched

Understand Administrative Distance (15986); Configure Route Selection for Routers (8651); Configure Administrative Distance for DHCP Routes (221891); IOS XE 17 config guides: Protocol-Independent Features, EIGRP, EIGRP Support for Route Map Filtering, RIP, IPv6 Static Routing, Basic BGP Network, BGP Route-Map Continue, OSPF Inbound Filtering Using Route Maps with a Distribute List, Catalyst 9300 17.17 Configuring BGP; command references: Protocol-Independent A–R, EIGRP A–H, OSPF A–ip ospf demand-circuit; tech notes 49111 (route maps with redistribution), 223145 (route-map action and sequence), 8606 (redistribution), 112236 (allowas-in); RFC 2453, RFC 4271, RFC 4456.

## Not verified on a fetched page (stable knowledge, review)

- `distance bgp` argument order (external internal local): defaults 20/200/200 read on the 9300 BGP guide; the command reference page was truncated by the fetch.
- `distance ospf inter-area` keyword (enarsi-1a-ad-ospf-inter-area-only): the OSPF command reference was partly truncated; the keyword set intra-area / inter-area / external is the well-known one.
- Prefix-list ge/le rule (enarsi-1a-rm-prefix-list-ge-le): the fetched page renders it as "length < ge < le <= 32".
- enarsi-1a-lp-dmvpn-summary-instead: the reasoning that a hub summary avoids disabling split horizon is inferred from the EIGRP guide text, not stated as such.
- `ip bgp-community new-format` (display format only) and `remove-private-as` / `as-override` used as distractors without a fetched description.
- OSPF E1/E2 metric behaviour cited through general redistribution pages.

## Deviations and doubts

- Overlap with enarsi-1b (written at the same time): four of my first drafts had the same decision as 1b files (route map with only deny entries, wrong tag match in mutual redistribution, `distance ospf external` with two RIP/OSPF points, EIGRP summary AD for a floating default). I replaced them with: DHCP default route AD 254 (`ip dhcp client default-router distance`), per-type `distance ospf inter-area`, EIGRP `distribute-list route-map` with `match source-protocol bgp`, and a tag missing because an earlier permit entry without `set tag` catches the prefixes. enarsi-1a-lp-multi-tag-parts stays close in theme to enarsi-1b-redist-loop-prevention-methods but asks a different decision (which parts of the tag scheme are required).
- enarsi-1a-lp-multi-area-filter-list: a distractor (OSPF distribute-list in on the ABR) could be argued as partly valid; replaced by `area range ... not-advertise` on the wrong area.
- RIP holddown values avoided (IOS XE timer semantics differ from classic descriptions).
