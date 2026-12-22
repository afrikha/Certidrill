# Q-dcaci-3a — questions report (2026-12-22)

35 standalone questions for objective 3.1.1 (STP and MCP basics) in `content/dcaci/questions/external/`, prefix `dcaci-3a-`, English only, all draft: 26 single, 6 multi, 2 dragdrop, 1 ordering; 9 easy, 17 medium, 9 hard; 10 with an exhibit.

## Sources

ACI Design Guide, APIC Fundamentals 6.2(x) (loop detection), APIC Layer 2 Networking Guide 6.2(x) (STP BPDU, overlapping VLANs), APIC Basic Configuration Guide 6.2(x) (MCP global and interface policies, error-disabled recovery, EP loop protection, rogue endpoint), tech note 218194, Ansible `aci_interface_policy_spanning_tree`. The pages were read through WebFetch, which returns summaries and short quotations, not the full text.

## Points avoided on purpose

- The global MCP initial delay default (180 s) and the per-VLAN limit (256 or 2000).
- Per-VLAN Disable, added in 6.2(3): `mcp-one-vlan-port-disable` names the Port Disable action in the stem.
- The menu path of the spanning tree interface policy, the storm control shutdown action (the 6.2 pages say that it is not supported from 4.1(1), chapter 31 says "optional shutdown": to check), and the bridge domain defaults.

## Points for the reviewer

1. `mcp-detection-time` rests on the formula of the Design Guide: (interval × factor) + interval / 2.
2. `mcp-port-priority`: the Design Guide gives the order vPC, port channel, individual port for a loop on the same leaf only; the stem states this case.
3. `strict-initial-delay` and `strict-grace-one-packet`: behaviour read in Fundamentals 6.2(x); strict mode exists since 5.2(4).
4. `mcp-auto-recovery`: "no event is enabled by default" comes from the older APIC CLI guide and chapter 31; the 6.2 page does not state it. The answer does not depend on it.
5. Exhibits: the `show mcp internal info interface` fields come from the tech note 218194. `mcp-show-loop` shortens that output with its counters; the values in `bpdu-guard-external` and `stp-tc-counter` are invented, and the second is a comparison table of selected fields. Policy settings are shown as text tables, not as APIC output.
6. `mst-native-epg` says "untagged static ports": the Design Guide also accepts the 802.1p mode for the native VLAN.
