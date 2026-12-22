# QZ-ensld-23-poe-wol-layer2-security — report

File: `content/ensld/quizzes/23-poe-wol-layer2-security.yaml`. 10 questions, English only: 5 on 2.2.4 (02, 03, 06, 07, 10), 5 on 2.2.5 (01, 04, 05, 08, 09).
Types: 7 single, 1 ordering (06), 1 dragdrop (08), 1 multi (09). Difficulty: 1, 1, 1, 2, 2, then 3 for 06 to 10. Correct letters of the singles: a 1, b 2, c 2, d 2.
`npx tsx factory/check-quiz.ts ensld 23-poe-wol-layer2-security`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 16 bank questions on 2.2.4 and 2.2.5 were read first. The nearest pairs:

- 06 and `wol-two-settings`, `wol-config-review`: the bank asks for the missing settings; the quiz asks for the sequence of events in a correct design.
- 07 and 10 and `poe-supplies-lowest-rating`: the bank asks for the cheapest supplies. 07 asks how many devices can be added; 10 compares four designs on supply failure, reload and power cut (UPS sized with the need of the switch).
- 10 and `poe-dd-event-feature`: the bank matches one feature per event; the quiz combines them with figures.
- 04 and 08 and `order-dai-deployment`, `dai-switch-without-support`: static hosts (ARP ACL) and the consequences of design faults are not in the bank.
- 08 (site 5) and `dd-port-protections`: BPDU guard and root guard appear in both; here the question is the consequence of the wrong choice.
- VLAN maps (two bank questions) are not tested, because the chapter doesn't teach them.

## Sources (fetched 2026-12-22)

- All pages were read with WebFetch, which returns extracts made by a small model, not the full text. www.cisco.com: one WebFetch call per message. No page refused access.
- Catalyst 9300: data sheet; PoE 17.11; perpetual and fast PoE 17.12; interface command reference 17.15 (first 200,000 of 247,000 characters); 802.1X 17.18; DAI 17.12; DHCP 17.3 and 17.12; IP Source Guard 17.12; optional spanning-tree features 17.12; MACsec 17.14 (first 100,000 characters); 802.1Q tunneling 17.15.
- Tech note 91672 (Wake-on-LAN across VLANs).
- The figures of 07 and 10 were recomputed with Python.

## Doubts

- 05: the Cisco page describes the lost outer tag for 802.1Q tunnel ports whose access VLAN is the native VLAN of the trunk. The double-tagging attack from an access port is the same mechanism, but this page doesn't name it. The SCOR bank uses the same source.
- 07: the PoE 17.11 page says that the initial allocation of a Class 4 device is 15.4 W, before CDP or LLDP raises it to 30 W. The stem therefore asks for a budget at "the full power that the standard allows at the port".
- 07 and 10: that the available PoE power already excludes the need of the switch is deduced from the data sheet (1,100 W gives 822 W); the page doesn't say it. The exhibit of 10 states it as a fact.
- 10: the need of the switch (240 W), the 7 W phones and the UPS outputs are invented. No Cisco page read covers UPS sizing; the source is the chapter.
- 08, site 3: Cisco says that without the database agent the switch "loses its connectivity" when DAI or IP Source Guard is enabled. A PC that sees its link go down usually asks for a lease again, so the item says "can be blocked".
- 08, item i4 (distractor): "blocked only while superior BPDUs arrive" comes from the chapter; the extract of the spanning-tree page confirms the root-inconsistent state, not the automatic recovery.
- 09: the weakness of MAC authentication bypass (a copied address) comes from the chapter. The extract of the 802.1X page only says that the MAC address is the client identity.
- Not tested, because unsettled in `factory/cisco8-pipeline.md`: the UPOE power at the device and the Fast PoE delay.

## Chapter to complete / correct

Chapter `23-poe-wol-layer2-security`:

1. Section `poe-budget`, sentence: "In `auto` mode, the default, ports are served first come, first served, from the class of the device and then CDP or LLDP." Complete it: a Class 4 device first gets 15.4 W, and up to 30 W after CDP or LLDP; the design must count 30 W. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-11/configuration_guide/int_hw/b_1711_int_and_hw_9300_cg/configuring_poe.html
2. Section `poe-budget`, sentence: "Perpetual PoE covers a reload, not a power failure." Complete it: a firmware upgrade (MCU) during the reload interrupts the power of the ports, and the feature must be configured before the devices are connected (or the ports shut and reopened). Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-12/configuration_guide/int_hw/b_1712_int_and_hw_9300_cg/configuring_perpetual_poe_and_fast_poe.html
3. Section `poe-budget`, table row: "A UPS for the closet, sized with the PoE load". Complete it: the PoE load **and** the switch itself (question 10). No Cisco source read; arithmetic.
4. Section `layer2-security`, table row: "Stopping DTP alone does not stop double tagging". Add one sentence on the mechanism (outer tag removed, native VLAN sent untagged) and the alternative `vlan dot1q tag native`. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/lyr2/b_1715_lyr2_9300_cg/configuring_ieee_802_1q_tunneling.html
5. Section `layer2-security`: VLAN maps are missing although objective 2.2.5 names them. Already listed in `Q-ensld-2b.md` and `FIX-ensld-bank-campus.md`. Source: https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-15/configuration_guide/sec/b_1715_sec_9300_cg/configuring_ipv4_acls.html (not fetched for this task)

No error noticed in the 16 mock-exam questions. They were read to avoid repetition; their facts were not checked again one by one.
