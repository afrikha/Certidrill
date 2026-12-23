# QZ-encc-22-bandwidth-qos-routing

Quiz of chapter `22-bandwidth-qos-routing` (objective 2.2.1), 10 questions, 2026-12-22. `check-quiz.ts`: 0 problem, 0 warning.

## Content

| Position | Type | Decision tested |
|---|---|---|
| 01 | single | Highest rate of one TCP session over four tunnels |
| 02 | single | DSCP on ExpressRoute private peering |
| 03 | single | Provider circuit for 500 Mbps without equipment outside the site |
| 04 | single | Reduction of the bandwidth of an ExpressRoute circuit |
| 05 | single | Preferred path in the direction that the company controls |
| 06 | dragdrop | AWS service for four routing and transport needs |
| 07 | multi (2) | AWS path choice: longest prefix, community, AS path, ECMP |
| 08 | single | Voice policed by the priority rate inside a shaper |
| 09 | ordering | Rate of one session: smallest element of five designs |
| 10 | single | Hosted connections: rate after a failure, interface type, route quota |

The correct answer is the only longest option in 1 of 7 single questions.

## Sources (fetched on 2026-12-22)

AWS: Site-to-Site VPN quotas, Direct Connect quotas, hosted connections, routing and BGP communities, Transit Gateway Connect. Microsoft Learn: ExpressRoute FAQ, QoS, ExpressRoute Direct. Cisco: IOS XE 17.x QoS scheduling, read through WebFetch (extracts, characters 0 to 100,000 of about 113,650).

## Doubts

- 08: the Cisco page says that `priority` with a rate in kbps is a conditional policer, active only when the scheduler of the parent is congested. The configuration of the exhibit follows the syntax of the chapter and was not run on a router. The question uses a rate in kbps, not `priority percent`, because the extract read doesn't say what the percentage refers to under a shaper.
- 06: AWS doesn't write that OSPF is refused on its gateways. The exhibit gives the protocols of each service.
- 09: the limits of the router, the firewall and the gateway are example values, all in the exhibit.
- Close pairs in the bank, with another decision: `encc-2a-order-usable-throughput` (many flows, 09 is one flow), `encc-2a-dx-prefer-remote-location` (05 asks for the other direction, 07 evaluates five advertisements), `encc-2a-many-vpcs-transit-interface` (10 adds the rate after a failure and the route quota).

## Chapter to complete / correct

- **Chapter 22 (`22-bandwidth-qos-routing`)**, "100 IPv4 and 100 IPv6 by default; above, the BGP session goes down": to complete. The quota can be increased up to 1,000 for each family with prefix controls. Source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/limits.html. The key point of the worked example ("600 prefixes would have to be summarized below 100") is right for the default quota only.
- **Chapter 22**, "4,000 IPv4, 10,000 with Premium": could add the limit of 100 IPv6 prefixes on private peering. Source: https://learn.microsoft.com/en-us/azure/expressroute/expressroute-routing
- **Chapter 22**, shaper example with `priority percent 10`: could say that the priority rate is also a limit during congestion, so it must cover the voice peak. Source: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-scheduling.html
- **Chapter 22**, hosted connection: could add that it accepts one virtual interface only (already in Q-encc-2a.md). Source: https://docs.aws.amazon.com/directconnect/latest/UserGuide/limits.html

## Access

One WebFetch on www.cisco.com, alone in its message. No refusal. Microsoft Learn pages contain a pointer to an index for AI tools (`llms.txt`), ignored.
