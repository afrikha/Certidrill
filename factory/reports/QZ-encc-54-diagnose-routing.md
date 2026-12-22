# QZ-encc-54-diagnose-routing

10 questions, `content/encc/quizzes/54-diagnose-routing.yaml`. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Objectives: 5.2.1 = 6 (01, 03, 04, 05, 08, 09), 5.2.2 = 4 (02, 06, 07, 10). `check-quiz`: 0 problem, 0 warning.

## Sources

- docs.cloud.google.com, docs.aws.amazon.com and RFC 2328 read with curl on 2026-12-22, HTTP 200.
- www.cisco.com with WebFetch (extracts, not full pages): notes 5242, 13752, 13753, 15986, 19345, 8606, 218027 and the 17.x guide "Configuring a Basic BGP Network" (first half only, not cited). One WebSearch limited to www.cisco.com.
- Two slips against the access rule: the WebFetch of the 17.x BGP guide was sent in the same message as a local Bash call, and the WebFetches of notes 19345 and 8606 were sent together in one message.

## Doubts

- 54-07: note 19345 documents that the floating static routes stay after the return of BGP and gives the removal of `redistribute static` as the correction. The value 32,768 and the comparison with 0 come from the chapter and are given in the exhibit. The extract of note 13753 confirms only that the weight comes first.
- 54-06: DROPPED is documented as "filtered route", and the quota section says that routes above the quota are dropped. The explanation gives the quota as an example of the cause.
- 54-08: the AWS page gives the order for one prefix: Direct Connect, static VPN, BGP VPN by AS path. The case is built on it; no example of AWS has six connections.
- 54-10: the scenario follows from the default distances (eBGP 20, OSPF 110) and equal type 2 metrics. No Cisco page describes this exact case. The metrics are given because the defaults of BGP and static routes differ.

## Chapter to complete / correct

- Chapter 54, "After an outage, traffic stays on the floating static route | It is redistributed into BGP and keeps winning": correct. Add the reason (local path with a weight of 32,768 against 0). Source of the correction: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/19345-bgp-noad.html
- Chapter 54, "In AWS, a static VPN route is preferred to the same prefix learned by BGP, and a more specific route always wins.": add that BGP over Direct Connect comes before the static VPN route, and that a route which overlaps the local route of the VPC loses even when it is more specific ("always wins" is too strong). https://docs.aws.amazon.com/vpn/latest/s2svpn/vpn-route-priority.html
- Chapter 54, static route table, "Raise it above 20 for eBGP, 110 for OSPF": when the prefix also comes back through OSPF from a second edge router, the backup must be above 110 even if the main route is eBGP. Used in 54-10. https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/15986-admin-distance.html
