# QZ-dcid-32-storage-qos: quiz report (2026-12-23)

`content/dcid/quizzes/32-storage-qos.yaml`: 10 questions (3.2.1 = 5, 3.2.2 = 5). Types: single 7, multi 1, ordering 1, dragdrop 1. The right answer is the longest option in 1 of 7 `single` questions. Check: 0 problem, 0 warning.

## Sources read on 2026-12-23

- www.cisco.com with WebFetch, each page alone in its message except one, see Access (extracts, not the full text): MDS 9.x QoS; MDS 9.x zones (characters 0 to 100,000); Nexus 9000 10.6(x) queuing and PFC; UCS Manager 6.0 QoS.
- RFC 9293 (`curl`), for the retransmission.

## Doubts

- `32-03` and `32-08`: the guide gives the weights and says that a queue can use idle bandwidth. It has no formula for the division, so the stem gives the rule.
- `32-04`: the PFC page says that a pause blocks the whole queue and can spread to other links, and recommends only no-drop traffic in it. The effect of iSCSI on RoCEv2 is the application of these sentences.
- `32-07`: the QoS guide states the refusal of a policy map on a VSAN whose active zone set has QoS parameters. The zones guide describes the removal of the attribute with a deactivation of the zone set first, and says elsewhere that attribute changes take effect at activation. The stem says that the active zone set stays in place, and no option proposes a deactivation.
- `32-05`, `32-09`, `32-10`: general reasoning on the sending device and on the failure case, with all the facts in the stem or exhibit. The loads are invented.

## Overlap

Neighbours in the mock exam: `32-09` and `dcid-3a-fcq-where-to-act` (one Fibre Channel case there, four iSCSI cases with directions here); `32-05` and `dcid-3b-iq-slow-reads-array-side` (missing classification there, missing queue here); `32-10` and `dcid-3b-iq-minimums-exceed-link` (the minimums don't fit there, they fit here).

## Chapter to complete / correct

- `32-storage-qos`, section `fc-methods`, sentence "The MDS guide excludes the mix: a zone set with QoS and a policy map can't be active on the same VSAN.": correct. Add how to change the method: remove the zone attributes, activate the zone set, then associate the policy map (tested by `32-07`). Source: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/qos/cisco-mds-9000-nx-os-qos-configuration-guide-9x/configuring_qos.html
- `32`, section `ucs-classes`, sentence "The class ends at the uplink. Configure the same CoS and MTU on the Nexus switches.": add that the Nexus switches also need a queue with a guaranteed share. The UCS page requires the same CoS upstream only for no-drop classes. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/6-0/b_UCSM_Network_Mgmt_Guide_6_0/b_UCSM_Network_Mgmt_Guide_chapter_01000.html
- `32`, section `iscsi-options`, table row "MTU of the class | About one Fibre Channel frame: 2158 bytes in Cisco's example": in a UCS domain, the Fibre Channel class always has 2240 bytes. Same source.

## Access

- **One slip**: the WebFetch of the UCS Manager 6.0 QoS page went out in the same message as a local command (reading of repository files), against the rule. No effect on the facts.
- No refusal, no instruction addressed to an AI, no git command, no sub-agent.
