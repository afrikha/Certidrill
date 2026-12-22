# QZ-sncf-210-qos-routing

10 questions, `npx tsx factory/check-quiz.ts sncf 210-qos-routing`: 0 problems, 0 warnings. All test 2.5.3, the only objective of the chapter.

| Position | Type | Decision tested |
| --- | --- | --- |
| 1 | single | Policing: excess traffic is dropped |
| 2 | single | Administrative distance between four dynamic sources |
| 3 | single | Block entry in the access list of a policy-based route |
| 4 | single | Where to enable logging to see the effect of a QoS rule |
| 5 | single | OSPF adjacency and MTU mismatch |
| 6 | multi (2) | Download and upload for connections opened from each side |
| 7 | ordering | Four overlapping QoS rules, two distractors |
| 8 | single | Sessions that stay on the backup path: floating connection timeout |
| 9 | dragdrop | Egress interface: NAT rule, policy-based route, routing table |
| 10 | multi (3) | Internet access for two virtual routers with the same subnet |

## Sources

Fetched on www.cisco.com with WebFetch, one call per message, no refusal. All from the 10.x device configuration guide: `network-policies-qos`, `routing-policy-based`, `routing-static`, `routing-vrf`, `routing-ospf`, `network-policies-nat`, `interfaces-settings-platform`. WebFetch returns an extract, not the page. The end of the NAT, OSPF and platform settings pages was not read.

## Points avoided

Range of the static route metric, route tracking with ECMP (both unsettled in the pipeline notes), Management interface gateway command and Trust against Fastpath with rate limiting (already in the bank).

## Doubts

- **Question 6**: Cisco says that download and upload are determined from the connection initiator. That a file retrieved by an Internet client from a published server is download is deduced from this sentence, as in the chapter.
- **Question 7**: a rule with Unlimited used as an exception before a wider rule is deduced from two statements (first matching rule, Unlimited prevents rate limiting). The page shows no example.
- **Question 8**: the text of the connection holddown setting was not found in the platform settings extract; its behaviour comes from the static routes page.
- **Question 9**: `Perform Route Lookup for Destination Interface` was not in the extract of the NAT page that I read (truncated). The page confirms the behaviour: the destination interface of the rule is the egress interface, with a route lookup option for identity NAT. The `show route` lines are built in the format of the chapter, not captured.
- **Question 10**: option d (route back from the global virtual router) is wrong because the Cisco example for overlapping subnets gives only the leaks to outside, the global default route and one PAT rule per inside interface. No sentence says explicitly that a route back is unnecessary.

## Chapter to complete / correct

Chapter `210-qos-routing`.

1. **To correct**, section `dynamic-routing`, sentence "Route leaks are **one-way** and do not chain: the return route is a second leak, and a leak from VR1 to VR2 and another from VR2 to VR3 do not connect VR1 to VR3.": "the return route is a second leak" suggests that every leak needs a second one. Say that the second leak is for connections opened from the other side; the Cisco example of Internet access from two virtual routers has no leak back (question 10). Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/routing-vrf.html
2. **To complete**, same section, after "name the source interface in NAT rules when addresses overlap.": add the example of Internet access with overlapping subnets (default route to outside without gateway in each virtual router, default route with gateway in the global one, one PAT rule per inside interface with its own translated address). Same source.
3. **To complete**, section `route-selection`, sentence "With a floating connection timeout, it is closed after that timeout and can be rebuilt on the better path.": the default is 0 (never closed for this reason), the range is 0:0:30 to 1193:0:0. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/interfaces-settings-platform.html
4. **To complete**, section `policy-based-routing`, sentence "With egress interfaces, choose the ordering: by order, by interface priority (lowest value first), or by a measured value.": interfaces with the same priority share the traffic. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/routing-policy-based.html
5. **To complete**, same section, sentence "Limits: routed interfaces of the global virtual router only; a static virtual tunnel interface can be an egress but not an ingress, a dynamic one cannot be an egress.": policy-based routing by application, user or SGT isn't supported on clusters, and uRPF must be disabled with policy-based routing. Same source.
6. **To check**, section `static-management-routes`, sentence "A static route on the device's **Routing** page needs an interface, one or more network objects, a **Gateway** and a **Metric** (1 to 255, default 1).": the range is unsettled in the pipeline notes (254 or 255), and the page lists 255 as the distance "Unknown". Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/100/management-center-device-config-10-0/routing-static.html

## Mock-exam questions

No error found in the nine questions of 2.5.3.
