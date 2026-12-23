# QZ-dcit-19-aci-packet-forwarding (2026-12-23)

`content/dcit/quizzes/19-aci-packet-forwarding.yaml`: 10 questions, objective 1.4.5. `check-quiz.ts dcit 19-aci-packet-forwarding`: 0 problem, 0 warning.

- Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. Positions 6 to 10: single, multi, dragdrop, ordering, single.
- Right answers of the `single` questions: c, a, d, b, c, b. The right answer is the longest option in 2 of 6 (once by three characters, once equal to two others).
- Decisions: empty remote entry on the ingress leaf, `VLAN_XLATE_MISS`, normal findings, loss of one protocol only, implicit ARP flooding, silent hosts in a Layer 2 bridge domain, bridge domain and L3Out missing in the multicast interfaces, causes of intermittent loss, path of a known unicast packet, glean lost between pods.
- No question uses **Optimized Flood** (doubt of Q-dcit-1c), nor the effect of a missing querier (doubt 2 of C-dcit-3).

## Sources read on 2026-12-23

- www.cisco.com, with WebFetch (extracts, not full text), each fetch alone in its message: notes 218035, 218037, 218013, 217991, 217712, 222741, 222179; bridge domain page of the Layer 2 guide 6.2(x); tenant routed multicast page of the Layer 3 guide 5.3(x) (characters 0 to 100,000 of 103,037).
- No page refused access, and no extract contained an instruction addressed to an AI. No git command, no sub-agent.

## Doubts

- Exhibits are tables of findings with fictional values, not command output.
- Question 4: note 217991 gives the case where only ICMP fails and points to a spine or uplink path. The question uses the same case, with a TCP test beside it.
- Question 8: that one MAC address behind single ports of two leaf switches comes from two active links is the reading of the advice of note 217991 (active/standby teaming for a server with two links and no vPC). The target says that only one server uses the address.
- Question 10: the RP range 225.0.0.0/15 is in the exhibit, and the explanation says that it is the range of the bridge domain groups in this fabric. The note gives the requirement (the IPN must provide multicast routing for 239.255.255.240), not this symptom. That a glean is independent of the ARP flooding setting for routed traffic comes from note 222179.
- The multicast page is the 5.3(x) edition; no 6.x edition was looked for.

## Chapter to complete / correct

- `19-aci-packet-forwarding`, section `multicast`, "with **Optimized Flood**, it goes only to multicast router ports": doubt of Q-dcit-1c confirmed. The page describes the setting with nodes ("Multicast flooding is limited to the ingress border leaf switch node only", in the extract read). The worked case that ends with "Optimized Flood has no port for the group" depends on it. https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l2-configuration/cisco-apic-layer-2-networking-configuration-guide-62x/bridging-62x/bridge-domain-subnets.html
- `19-aci-packet-forwarding`, section `unknown-unicast`, "With a gateway in ACI, unicast routing and a subnet would let the fabric glean the host instead.": to make precise. The pages read describe a glean for routed packets and for ARP requests, not for a frame sent to an unknown MAC address, which the spine drops. In the worked case, the server has the MAC address in its ARP cache, so a glean would help only at its next ARP request. https://www.cisco.com/c/en/us/support/docs/technical-details/222179-understand-arp-flooding-and-arp-gleaning.html
- `19-aci-packet-forwarding`, section `unknown-unicast`, "The change flushes the endpoints and interrupts traffic": the page read says it for the change from flood to hardware proxy ("disruptive to the traffic in the bridge domain"). The other direction and the flush are to be checked on the same bridge domain page.
- No mock-exam question of 1.4.5 was found wrong.
