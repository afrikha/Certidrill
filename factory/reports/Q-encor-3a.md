# Q-encor-3a — ENCOR questions, objective 3.1.1 (802.1Q trunking, DTP, VTP)

## Result

- 37 questions in `content/encor/questions/infrastructure/`, prefix `encor-3a-`, all `status: draft`, English only.
- Objective: 3.1.1 (37).
- Types: single 27, multi 6, dragdrop 3, ordering 1. Difficulty: 9 easy, 19 medium, 9 hard.
- Exhibits: 13 questions (`show interfaces trunk`, `show interfaces switchport`, `show interfaces pruning`, `show vtp status`, `show vtp counters`, `show interfaces status err-disabled`, configurations), plus 1 configuration inside a stem and 1 technician's note.
- Checks: `CERT=encor npx tsx factory/validate.ts --prefix encor-3a-` → 37 files, 0 problem(s); `npm run content:validate -- --cert encor --prefix encor-3a-` → 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-08)

- Catalyst 9300 IOS XE 17.15 VLAN Configuration Guide: Configuring VLAN Trunks, Configuring VTP, Configuring VLANs, Configuring Layer 3 Subinterfaces.
- Catalyst 9300 IOS XE 17.15 Command Reference: Layer 2/3 Commands (`switchport`, `switchport mode`, `switchport nonegotiate`, `switchport dot1q ethertype`), VLAN Commands (`switchport trunk`, `vlan dot1q tag native`, `show vtp`, `show vlan`), Interface and Hardware Commands (`show interfaces switchport`, `show interfaces trunk`, `show interfaces pruning`, `show interfaces status err-disabled`, `errdisable detect/recovery cause`).
- LAN and WAN Configuration Guide, Cisco IOS XE 17.x: Configuring Routing Between VLANs with IEEE 802.1Q Encapsulation (router subinterfaces).
- Tech notes: Troubleshoot Spanning Tree PVID- and Type-Inconsistencies; Troubleshoot Switch Port and Interface Problems (only for the `desirable` value of the Mode column of `show interfaces trunk`).

Every output exhibit copies a layout from these pages. Where no layout was found I used a technician's note (PVID inconsistency, VTP status of two switches) or a configuration excerpt.

## Doubts and choices

1. **Layer 3 subinterfaces on Catalyst 9300.** In the same 17.15 VLAN guide, the "Configuring VLAN Trunks" chapter says the device does not support Layer 3 trunks or subinterfaces. The "Configuring Layer 3 Subinterfaces" chapter (updated 2024-08-14) documents them, including `encapsulation dot1q vlan-id native`. `encor-3a-subif-native-keyword` follows the subinterface chapter. Rewrite it with a router if a reviewer prefers. I did not find the `native` keyword documented for routers on a page I fetched.
2. **CDP native VLAN mismatch syslog** (`%CDP-4-NATIVE_VLAN_MISMATCH`). I found no Cisco documentation page that gives its exact text, so no exhibit uses it. The native-mismatch question relies on the PVID-inconsistency tech note. That note's syslog lines are in CatOS port format, so I described the symptom in a technician's note instead of quoting them.
3. **DTP frames from dynamic auto ports.** `encor-3a-desirable-neighbor-dtp` reasons that a desirable port trunking proves the neighbor took part in DTP. A nonegotiate neighbor would leave a dynamic port as access, as the Cisco guide documents. Cisco does not state in so many words that auto ports send DTP frames, so the correct option says only "sends DTP frames to SW1", which an answering auto port must do.
4. **`show interfaces switchport` field values.** I stopped the exhibits before the "Administrative Native VLAN tagging" line. Cisco's example shows `enabled` there, while the global `vlan dot1q tag native` is disabled by default, and that could mislead. For an access-mode port, the "Operational Trunking Encapsulation: native" line comes from a Catalyst 6500 tech note, not from a 9300 page.
5. **VTP scope.** 3.1.1 says "802.1q trunking protocols". I counted DTP and VTP (VLAN Trunking Protocol) as in scope where they affect what a trunk carries: domain mismatch, password digest errors, revision overwrite, extended VLANs in v2, transparent transit, pruning. That is about 11 of 37 questions. If the owner sees VTP as background only, those are the ones to cut.
6. **Port-priority load sharing.** The guide's wording on which switch's port priority decides is vague, so no question uses a port-priority configuration as a correct or wrong answer. The multi-answer question only tests the documented rules (same device for port priority, cost works to one or two devices, cost on stacks).
7. **Unused claim.** The Catalyst 6500 tech note says Layer 2 ports default to dynamic desirable. That contradicts the 9300 documentation (dynamic auto), so I did not use it.
8. Stems already in `content/encor/questions/` (architecture, and encor-3b on EtherChannel) do not overlap with this batch. EtherChannel trunk consistency is left to 3.1.2.
