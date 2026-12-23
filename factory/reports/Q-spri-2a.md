# Q-spri-2a — 50 questions, SPRI, domain `multicast` (2026-12-23)

Files: `content/spri/questions/multicast/spri-2a-*.yaml` (English only, draft).

## Counts

- Objectives: 2.1.1 7, 2.1.2 7, 2.1.3 4, 2.2.1 4, 2.2.2 4, 2.2.3 8, 2.2.4 5, 2.2.5 5, 2.2.6 6.
- Types: single 37, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 26 medium, 12 hard. 21 questions have an exhibit.
- Right answers of the `single`: a 10, b 9, c 9, d 9. The right answer is strictly the longest option in 7 of 37 (12 with ties, before the last edit).
- `CERT=spri npx tsx factory/validate.ts --prefix spri-2a-`: 50 files, 0 problem(s). `npm run -s content:validate`: 0 problem, 0 warning.
- Recalculated by script: every MAC address, the embedded RP address, the SSM range. By hand: IS-IS metrics, state counts, IGMPv3 merge, DR and assert elections.

## Sources read

- IOS XR: multicast command reference (IGMP, PIM, MSDP, routing and forwarding chapters), ASR 9000 26.x multicast and BGP chapters, NCS 5500 26.x multicast chapter, tech note 200512 (mVPN profiles).
- IOS XE: MSDP, mLDP-based MVPN, MLD, IPv6 multicast address family for BGP; tech notes 16450 and 13726.
- RFCs read as text: 1112, 2236, 2365, 2464, 3618, 3956, 4607, 4760, 4875, 6388, 6826, 7761, 8815, 9776, 9777.
- Long Cisco pages were read in part (WebFetch returns extracts and often paraphrases).

## Doubts and choices

- No command was run on a device. Two exhibits are IOS XE `show` outputs: `show ip mroute` (layout of tech note 13726) and `show mpls mldp database` (layout of the mLDP MVPN page), with adapted addresses, labels, interfaces and timers. Captures, counters and state lists are tables of facts, not device output.
- `spri-2a-igmpv3-include-asm-range` rests on the macros of RFC 7761 (`pim_include(S,G)`), named in the stem. No Cisco page read says it.
- `spri-2a-rp-failure-spt` and `spri-2a-register-stop-lost` apply the RFC 7761 state rules to a fault. No Cisco page describes these exact faults.
- `spri-2a-mld-acl-blocked`: the stem says that the counter of the last entry rises, so the answer doesn't depend on how IOS XE treats MLD in an access list.
- `spri-2a-mbgp6-translate`: the rule on BGP unicast routes is in the stem.
- `spri-2a-boundary-missing-permit` and `spri-2a-p2mp-te-new-leaf` are near statements of chapters 21 and 25, as a fault and a change to make.
- MSDP reference for IOS XR: the text on the `PI` flag of `show msdp sa-cache` says that such entries are excluded by default, which looks inconsistent with its samples. Not used.
- Titles of Cisco pages: as WebFetch reported them, without the product suffix in brackets.
- No `spri-2b-` file existed when this batch was finished, so the two batches were not compared. Possible neighbors: boundary, MSDP mesh group, SSM, RPF.

## Chapter to complete / correct

None found.

## Access and rules

- **One slip**: one message held two www.cisco.com WebFetch calls (the same IGMP command reference page, two offsets). All the other www.cisco.com calls were alone in their message. No curl on www.cisco.com.
- No refusal (401, 403, 429). No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
