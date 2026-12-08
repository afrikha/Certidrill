# QZ-ccna-22-edge-ports — end-of-chapter quiz (2026-12-07)

Output: `content/ccna/quizzes/22-edge-ports.yaml`, 10 questions `ccna-qz-22-01` to `-10`, English only, `status: draft`.
`npx tsx factory/check-quiz.ts ccna 22-edge-ports` → 0 problem(s), 0 warning(s).

- Objectives: 2.2.1 (q2, q5, q8), 2.2.2 (q1, q6, q7), 2.2.3 (q3), 2.2.4 (q9), 2.2.5 (q4, q10).
- Difficulty 1,1,2,2,2,3,3,3,3,3. Positions 6–10: ordering (q6), dragdrop (q7), multi (q8, q10), single (q9).
- I read the mock-exam questions for these objectives (`ccna-2b-*`, `ccna-2c-*`) and chose different decisions:
  - PoE+ as the minimum standard;
  - PortFast for a printer;
  - `lldp run` for LLDP-MED-only phones;
  - switch `active` toward a passive firewall;
  - plain `power inline police` err-disabling the port;
  - the FlexConnect AP bring-up order;
  - a matching item across device types;
  - a printer port that became a trunk (mode access + BPDU guard);
  - independent NIC teaming with mismatched allowed lists;
  - an AI recommendation for a 9800 LAG uplink (mode on → active, portfast → portfast trunk).
- As instructed, no question relies on the chapter's FlexConnect-on-access-port trap.

## Sources fetched
- Catalyst 9300 17.12:
  - Configuring Power over Ethernet;
  - Configuring Optional Spanning-Tree Features;
  - Configuring LLDP, LLDP-MED, and Wired Location Service;
  - Configuring EtherChannels;
  - Configuring VLAN Trunks.
- Cisco Catalyst 9800 Series Configuration Best Practices.

## Doubts / facts not found word for word
- q6 (ordering): the best-practices page lists DHCP and DNS as ways for an AP to discover the controller, and says locally switched APs need a trunk. It does not describe the boot sequence step by step. The order (power → DHCP in the native VLAN → discovery/join and WLAN-to-VLAN mapping → local switching) follows from what the chapter teaches but is not quoted from a page.
- q3: the LLDP page confirms that LLDP is disabled globally by default and that the network-policy TLV tells a phone its VLAN. It does not say outright that `switchport voice vlan` feeds the LLDP-MED network-policy TLV without a network-policy profile. The stem therefore says only that LLDP has no configuration at all, so `lldp run` is necessary in any case.
- q7: I did not fetch the voice VLAN page. The "phone + PC = access port with voice VLAN" fact comes from the chapter and the mock bank's references, not from a page cited in this question.
- q1: the PoE page gives 30 W for 802.3at and 15.4 W for the earlier standard. The 802.3bt remark in the explanation comes from the page's UPOE+/802.3bt text.
- The `show interfaces ... switchport` and `show interfaces trunk` layouts are standard IOS XE formats, not quoted from a page.

## Chapter 22 (not edited)
- Section access-points, exam trap: "A FlexConnect AP on an access port puts every locally switched client in the AP's management VLAN". That holds only for WLANs mapped to the native/management VLAN; other locally switched WLANs are tagged and need a trunk. This is already known and left for the correction pass; no quiz answer relies on it.
- Section poe: "802.3af delivers 12.95 W to the PD, 802.3at 25.5 W". These power-at-device figures are not on the fetched Catalyst 9300 PoE page. They are standard IEEE values but were not verified here, and they are not tested.
- Section poe: the table gives "IEEE classes 0–3" at 15.4 W for 802.3af. The page lists class 1 = 4 W and class 2 = 7 W, so only the per-port maximum is 15.4 W. The table is not wrong but could mislead; consider "classes 0–3, up to 15.4 W".
- Section poe: the page says the initial allocation for class 0, 3 and 4 devices is 15.4 W, raised up to 30 W through CDP or LLDP. The chapter says this in prose. Consistent.
- Section voice-vlan, `none` row: "the phone uses its own configuration". This was not checked against the voice VLAN page in this task and is not tested.
