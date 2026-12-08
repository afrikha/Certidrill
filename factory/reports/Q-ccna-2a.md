# Q-ccna-2a — CCNA switching, objectives 2.1.1 / 2.1.2 / 2.1.3 (2026-12-07)

## Output
- 51 standalone questions in `content/ccna/questions/switching/`, prefix `ccna-2a-`, English only, `status: draft`.
- Per objective: 2.1.1 = 17, 2.1.2 = 17, 2.1.3 = 17.
- Types: single 36, multi 9 ("Choose two."), dragdrop 4, ordering 2. The task asked for about 37 singles and 4 dragdrops. The 51st slot became a second dragdrop in 2.1.2, so there are 36 singles.
- Difficulty: 15 easy, 26 medium, 10 hard (29 / 51 / 20 %).
- Exhibits: 16 questions have a `text` exhibit (show output, configuration or log). Several more have configuration in the stem. Three questions ask the candidate to evaluate an AI assistant's recommendation: `ai-routed-port-ip`, `ai-vlan-not-active` and `ai-lacp-mode-on`.
- Check: `CERT=ccna npx tsx factory/validate.ts --prefix ccna-2a-` gives `51 files, 0 problem(s)`. `npm run content:validate -- --cert ccna --prefix ccna-2a-` gives 0 problems and 0 warnings.
- No CCNA questions existed before this batch, so there were no earlier stems to grep against. The course chapter 21 did not exist yet either.

## Sources fetched (all used as references)
- Catalyst 9300 IOS XE 17.12 configuration guides:
  - Layer 2 guide, "Configuring EtherChannels".
  - VLAN guide, "Configuring VLAN Trunks". The Layer 2 guide URL for this page returns 404, because the page is in the VLAN guide.
  - Interface and Hardware Components guide, "Configuring Interface Characteristics".
- Tech notes 12027-53 (Troubleshoot Switch Port and Interface Problems) and 10561-3 (Ethernet auto-negotiation).
- Router guides:
  - IOS XE 17.x LAN and WAN guide, "Configuring Routing Between VLANs with IEEE 802.1Q Encapsulation".
  - ISR 4000 LAN Switching guide 16.10, "Configuring Routing Between VLANs". This is the source for the `encapsulation dot1Q <id> native` keyword and the "VLAN 1 is native if none is defined" default.
- Reference titles are the page titles without the site suffix (" [Support] - Cisco", " [Cisco IOS XE 17] - Cisco" and similar).

## Doubts (facts from knowledge, not found word for word on the fetched pages)
- `%CDP-4-NATIVE_VLAN_MISMATCH` message format (`native-vlan-mismatch`). It is the standard IOS message, but no fetched page shows it.
- Output layouts of `show interfaces trunk`, `show etherchannel summary`, `show etherchannel load-balance`, `show interfaces switchport` and `show interfaces status`. They are written from the standard IOS/IOS XE format and kept short. The fields and flags themselves are confirmed by the guides.
- These outputs are believed accurate but not quoted from a fetched page:
  - the `config-if-range` prompt;
  - Mode `on` / `desirable` in `show interfaces trunk`;
  - the `inactive` status for a missing access VLAN (the tech note says "switches that run Cisco IOS");
  - the `administratively down` status of a router interface.
- LACP timers: the EtherChannel page was summarised as "normal = 30 s, fast = 1 s". The question says packets every 30 s (normal) and every 1 s (fast), as in IEEE 802.3ad. It does not mention the 90 s / 3 s timeouts.
- Channel-group numbers are local to each switch, so different numbers at the two ends still form a channel (`ec-group-local`). This is standard LACP behaviour, but no fetched page states it.
- On a router, the IP address goes on a dot1Q subinterface only after `encapsulation dot1Q` (`order-router-subif`). The 17.x guide lists the steps in this order but gives no reason. The ISR guide states the rule only for TRISL.
- On ISR/Catalyst 8000 routers, a `channel-group` command rejected when an L2 member joins an L3 port-channel (`l3-ec-member-switchport`) and DTP not being supported are classic IOS behaviour. The router-DTP question avoids the point: the scenario uses a physical router interface with no subinterfaces.
- `ip-routing-disabled` does not depend on the default of `ip routing` on Catalyst 9300: the stem states `no ip routing`.
- The duplex-mismatch question uses only the facts that both tech notes agree on: late collisions on the half-duplex side, and duplex cannot be set while speed is auto. The two notes disagree on which side shows FCS errors and runts.
- The EtherChannel page contradicts itself on the defaults of `port-channel standalone-disable` and auto-LAG. Neither default is tested; standalone-disable appears only as a distractor.

## Overlap notes
- 2.1.1 includes switch-to-router speed/duplex configuration. The diagnosis side (cabling, counters) belongs to 1.1.1, so this batch has no counter questions.
- Router-on-a-stick appears in 2.1.2: a subinterface encapsulation error, the native keyword, an ordering question, and a physical router interface on an access port. SVIs (2.1.4, batch `ccna-2b-`) appear only as one dragdrop item.
