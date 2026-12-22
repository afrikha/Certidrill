# QZ-encc-21-high-availability-sla

Quiz of chapter `21-high-availability-sla` (objective 2.1.1), 10 questions, 2026-12-22. `check-quiz.ts`: 0 problem, 0 warning.

## Content

| Position | Type | Decision tested |
|---|---|---|
| 01 | single | Outage time allowed by 99.9% in 30 days |
| 02 | single | What a standard ExpressRoute circuit contains |
| 03 | single | BFD: only the company's routers remain to be configured |
| 04 | single | Active-active against a passive connection that nobody checks |
| 05 | single | Shared building entry of two circuits |
| 06 | dragdrop | Route choice of a virtual private gateway, normal state and failure |
| 07 | multi (2) | Designs that keep 9 Gbps after the worst single failure |
| 08 | single | Private circuit with a VPN backup, and where the VPN starts |
| 09 | ordering | Detection time from the BFD and BGP timers of both ends |
| 10 | single | Prefixes of two sites on two ExpressRoute circuits |

The correct answer is the only longest option in 2 of 7 single questions.

## Sources (fetched on 2026-12-22)

AWS: Direct Connect Resiliency Toolkit, Site-to-Site VPN route priority and quotas, Reliability Pillar (availability). Microsoft Learn: ExpressRoute high availability, disaster recovery, resiliency, BFD. Google Cloud: Cloud Router BFD, HA VPN topologies.

## Doubts

- 01: AWS gives the time per year. The time per month is arithmetic (0.1% of 43,200 minutes).
- 09: the timers are examples in the exhibit, with the two rules that decide. A Google Cloud Router has its own limits for the multiplier, so the exhibit names no provider.
- 07: the designs are generic and rest on arithmetic only.
- Close pairs in the bank, with another decision: `encc-3a-aws-static-before-bgp` (06: longest prefix, Direct Connect and unknown prefix added), `encc-2a-er-prefer-one-circuit` (10: missing advertisement after a failure).

## Chapter to complete / correct

- **Chapter 21 (`21-high-availability-sla`)**, "BFD must run at **both** ends. Microsoft enables it on its edge for new circuits": could add that the slower BFD interval of the two ends is used, and the lower BGP timer. Source: https://learn.microsoft.com/en-us/azure/expressroute/expressroute-bfd
- **Chapter 21**, resiliency with two sites: could add that each circuit must advertise the prefixes of both sites (AS path prepending or connection weight for the preference). Source: https://learn.microsoft.com/en-us/azure/expressroute/designing-for-disaster-recovery-with-expressroute-privatepeering
- **Chapter 21**, table "Capacity and time during the failure", "HA VPN tunnel lost | 40 to 60 seconds to withdraw the routes": confirmed on https://docs.cloud.google.com/network-connectivity/docs/vpn/concepts/topologies

## Access

No refusal. Microsoft Learn pages contain a pointer to an index for AI tools (`llms.txt`), ignored. No page of www.cisco.com was needed.
