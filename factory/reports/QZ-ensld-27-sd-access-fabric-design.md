# QZ-ensld-27-sd-access-fabric-design — report

File: `content/ensld/quizzes/27-sd-access-fabric-design.yaml`. 10 questions, English only, all on 2.5.1 (the only objective of the chapter).
Types: 6 single, 3 multi (05, 07, 10), 1 dragdrop (08). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10.
`npx tsx factory/check-quiz.ts ensld 27-sd-access-fabric-design`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The bank questions on 2.5.1 (`ensld-2c-*`) were read first. The nearest pairs:

- 01 and `dedicated-control-plane-roaming`: the bank separates the control plane from the borders because of the CPU load; the quiz reduces four nodes to two because of the wireless controller.
- 03 and `multicast-replication-load`: the bank answer is native multicast; here the underlay can't run it, so the answer is head-end replication.
- 05 and `layer2-border-migration`: the bank chooses a dedicated border; the quiz tests the uplinks and the old gateway.
- 06 and `weakest-edge-vn-count`, `critical-vlan-placement`: the bank answers are a fabric zone and a separate virtual network. Here the zone is refused, and a place must be freed by merging two virtual networks.
- 07 and `shared-services-extranet`: the bank chooses LISP Extranet; the quiz tests its limits (subscriber to subscriber, multicast).
- 08 and `low-mtu-circuit-policy`: both use a 1,500-byte circuit. The bank has one site and an SXP answer; the quiz matches four sites, and a lower TCP MSS is a correct answer for one of them.
- 09 and `dd-border-types`: the same border type (internal and external), but the quiz decides which prefixes each border registers and the priority.
- 10 and `guest-exit-from-several-sites`: the bank answer is the multisite remote border with an MTU of 9100; here the 1,500-byte WAN rules it out.

## Sources (fetched 2026-12-22)

- SD-Access Solution Design Guide (www.cisco.com), read with WebFetch in several passes over its whole length. WebFetch returns extracts made by a small model, not the page itself.
- Validated Profile: Financial (SD-Access and SD-WAN) Vertical (www.cisco.com), same method, for the behavior of a border that loses its default route (04).

One WebFetch call to www.cisco.com per message. No refusal.

## Doubts

- 08, site 1: the guide allows a lower TCP MSS for an SD-Access transit "over a low-MTU WAN" without a value. It also says elsewhere that the transit MTU can be as low as 1,550 bytes. The use of a 1,500-byte circuit follows the chapter.
- 09: the design with two borders and two data centers is in the guide. Two points are deduced, not read: that registering both data centers on both borders shares the traffic again, and that traffic falls back to the default exit after a border failure.
- 06: the merged virtual network is a deduction from the chapter (devices that communicate belong in the same virtual network). The guide confirms that a critical virtual network can exceed the limit of the weakest switch.
- 07: the move of the video server is deduced from the multicast limit of LISP Extranet. The guide doesn't describe this solution.
- 04: the priority value 10 in the exhibit is only an example; the range of the setting was not checked, and the answer doesn't depend on it.
- Nothing was tested on a device.

No bank question on 2.5.1 was found wrong.

## Chapter to complete / correct

Chapter `27-sd-access-fabric-design`. No sentence was found wrong. Source of points 1, 2, 4 and 5: https://www.cisco.com/c/en/us/td/docs/solutions/CVD/Campus/cisco-sda-design-guide.html

1. Section `border-design`, sentence: "Connect the traditional switches to one border node only (a stack or a StackWise Virtual pair gives redundancy), and disable the old gateway SVI." Add that dual homing uses link aggregation, and that the SVI must be disabled because the border takes the same gateway address for the VLAN. Question 05 uses both.
2. Section `multicast-design`, table, cell "No IPv6 multicast". Add that this limit applies within a site and across sites, and that the guide describes head-end replication for IPv4 overlay multicast only. No question depends on the second part.
3. Section `border-design`, sentence: "With LISP Pub/Sub, an external border needs a default route in its routing table in order to offer the default exit to the fabric." Add the failure case: when a border loses its default route in a virtual network, the control plane tells the edge nodes to stop using it for this network, so no BGP session per virtual network is needed between the borders for this purpose. Source: https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/cisco-validated-solution-profiles/validated_profile_financial_vertical_sda_sdwan.html
4. Section `transit-design`, sentence: "Lowering the TCP MSS on the anycast gateways is a supported workaround, but it helps TCP only: large UDP packets still fail." Add that the guide asks to lower the MTU on the UDP application servers and to permit ICMP type 3, code 4 end to end.
5. Section `wireless-design`, sentence: "Guest traffic from several fabric sites must exit in one DMZ" (table row). Add that the MTU must be sufficient between the sites, because the VXLAN packets can't be fragmented. Question 10 uses it.
