# Q-sncf-1b — report (2026-12-22)

53 questions `sncf-1b-*` in `content/sncf/questions/deployment/`: 1.2.1 = 21, 1.2.2 = 20, 1.3.1 = 12. Types: single 38, multi 9, dragdrop 4, ordering 2. Difficulty: 13 easy, 27 medium, 13 hard. `factory/validate.ts --prefix sncf-1b-`: 0 problem(s).

## Sources

- 10.x Device Configuration Guide: inline sets and passive interfaces, interface overview (EtherChannels, zones), access control rules, configuration deployment (Snort restart table), high availability.
- Command reference `show i`, `show p - show r`; tech notes 200924 (inline pair, tap) and 215351 (port-channel); FXOS 2.17 interface management; IOS XE 17.x ERSPAN; Administration Guide **7.6**, intrusion events (inline result). The 10.x version of the last page was not found by search.
- WebFetch gives summaries with short quotes, not the raw pages. No access refused. Reads of www.cisco.com were one at a time; most, but not all, were spaced by 15 to 25 seconds.

## Doubts

1. `inline-detection-mode` and `event-exploit-reached` rely on the 7.6 page for the reasons of "Would have dropped" (passive or tap interface, Detection mode).
2. Exhibits. `show inline-set` follows the command reference layout. The propagated link extract takes its lines from tech note 200924, with the indentation of the command reference and some lines removed. The two chassis `show port-channel summary` extracts use the header and lines of tech note 215351. Partner IDs are given as a summary table, not as CLI output.
3. `single-flow-hash`: "Would select GigabitEthernet2/1 based on algorithm src-dst-ip" comes from the command reference; chapter 13 quotes a variant with "of Port-channel1".
4. General knowledge, not seen on a page read here: PAgP modes (`switch-mode-on`), a SPAN port needs no address on the sensor, about 30 seconds of spanning tree delay (`portfast-bypass`).
5. `existing-connections-after-restart` rests on one sentence of the inline sets chapter ("does not inspect existing connections on inline, routed, or transparent interfaces"); the reason given in the explanation is mine.
6. `erspan-id-mismatch`: the guide says that the IDs must be the same; it does not describe the symptom.
7. The FXOS 2.17 guide says not to enable hardware bypass and link state propagation on the same inline set; the 10.x guide does not say it. No question on it.
8. Close to another batch: `passive-zone-type` and `sncf-1a-rt-zone-types-match` both use the zone types.

Avoided, as asked: default value of Snort fail open (every stem gives the settings), MTU of an inline set, cluster control link LACP mode, menu paths.

## Chapter to complete

Facts tested but not taught in chapters 12 and 13:

- 12: passive interfaces that see the two directions separately go in the same security zone; fragments received on different pairs are dropped; a zone with passive interfaces cannot be a destination zone; Snort restart in passive and tap mode; existing connections are not inspected after a Snort restart; inline result "Would have dropped" also caused by the Detection mode of the intrusion policy; IPS-only interfaces are not supported in a cluster with individual interfaces (only in chapter 15).
- 13: an EtherChannel of a Firepower 4100/9300 stays suspended (LACP) or down (On) until it is assigned to a logical device; two independent switches give different partner IDs; RJ-45 and SFP ports cannot be mixed, copper and fiber SFP can; when a member fails, traffic is rebalanced over the others.
