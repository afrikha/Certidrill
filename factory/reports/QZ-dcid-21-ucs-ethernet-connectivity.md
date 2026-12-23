# QZ-dcid-21-ucs-ethernet-connectivity: quiz report (2026-12-23)

10 questions in `content/dcid/quizzes/21-ucs-ethernet-connectivity.yaml`: 2.1.1 = 3 (01, 04, 07), 2.1.2 = 3 (03, 06, 10), 2.1.3 = 4 (02, 05, 08, 09). Types: single 7, multi 2, dragdrop 1. Correct option the longest in 0 of 7 `single`.

Check: `npx tsx factory/check-quiz.ts dcid 21-ucs-ethernet-connectivity` → 0 problem, 0 warning.

## Sources read on 2026-12-23

- `www.cisco.com` with WebFetch (extracts, not full text): Ethernet modes white paper, disjoint Layer 2 chapter (UCS Manager 6.0), teaming and bonding tech note 200519, X-Series Direct "Connecting".
- Intersight Help Center with Playwright (it needs JavaScript): domain policies, server policies.
- **One slip against the rules**: the fetch of the X-Series Direct "Connecting" page went out in the same message as a local shell command (a search in the scratch folder). No effect on the facts. The other fetches were alone in their message.
- No refusal, no instruction addressed to an AI, no git command, no sub-agent.

## Doubts

- 04: the help describes *Warning* as keeping "server-to-server connectivity even when no uplink port is available", and disabling failover. The question uses exactly this case.
- 05: the state of the vNICs is documented for dynamic pinning (soft pinning). With a pin group, the guide says that only the traffic of the missing VLAN is dropped, so the stem says "dynamic pinning".
- 09, element 5: the need of end-host mode for appliance ports is stated by the X-Series Direct guide only. The stem names this system.
- 09, element 6: that uplink port channels work in switch mode, seen as one link by spanning tree, is general knowledge.
- 08, domain 3: switch mode is a recommendation of the white paper for direct HSRP or VRRP routers. The stem excludes added devices and static pinning.
- Bandwidth figures are nominal and invented.
- Not tested, as the notes ask: restart on a change of Fibre Channel mode, valid numbers of IFM links.

## Chapter to complete / correct

- `21`, section `uplinks`, sentence "If no uplink carries all the VLANs of a vNIC, the vNIC goes down.": true for dynamic pinning only. With a LAN pin group, the link stays up and only the traffic of the VLAN that the target doesn't carry is dropped, with a warning. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/CLI-User-Guides/Network-Mgmt/6-0/b_cli_ucsm_network_management_guide_6_0/m_cli_upstream_disjoint_l2_networks_6-0.html
- `21`, section `bandwidth`, table row "More IFM links (valid counts: 1, 2, 4 or 8)": same remark as Q-dcid-2a (point 1), still to correct. No quiz question depends on it.
- `21`, section `redundancy-layers`, sentence "**Warning** keeps it up: servers of this fabric still reach each other, but traffic to the LAN is lost without failover.": correct. The page isn't in the sources of the chapter: https://intersight.com/help/saas/resources/server_policies
