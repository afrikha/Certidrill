# QZ-ensld-33-wan-high-availability — report

File: `content/ensld/quizzes/33-wan-high-availability.yaml`. 10 questions, English only.
Objectives: 3.3.1 (04, 06), 3.3.2 (01, 05, 09), 3.3.3 (03, 08), 3.3.4 (02, 07, 10).
Types: 8 single, 1 dragdrop (06), 1 multi (09). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10.
`npx tsx factory/check-quiz.ts ensld 33-wan-high-availability`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 28 bank questions on 3.3.1 to 3.3.4 (`ensld-3b-*`) were read first. The nearest pairs:

- 06 and `multi-dd-models`: the bank matches descriptions with models; the quiz chooses the least expensive design from requirements, capacities and costs.
- 07 and `failover-dd-detection`, `failover-tracked-static`: the bank chooses a mechanism; the quiz calculates a detection budget with a lower and an upper limit.
- 08 and `backup-longer-prefixes`: the bank corrects the traffic from Azure; the quiz corrects the traffic toward Azure. The bank answer (same prefixes) is already in place here, and a wrong option of the bank (local preference) is the answer.
- 09 and `multi-shared-risk`: both use a table of loops and ducts. The bank chooses a pair of offers; the quiz repairs a design of four circuits under a capacity requirement. All pairs of options were checked with a script: only b and e together meet the requirement.
- 10 and `backup-overlay-preferred`, `failover-firewall-state`: the distances 90 and 200 appear again, but on the branch router and as the cause of an asymmetric path after an HSRP change.

## Sources (fetched 2026-12-22)

RFC 4116, RFC 7454, RFC 3704; Microsoft Learn ExpressRoute pages (high availability, disaster recovery, VPN as backup); AWS Direct Connect (resiliency toolkit, Classic connection); Cisco IOS XE 17.x guides (BFD, basic BGP network, HSRP), Enhanced Object Tracking (Catalyst 9300, 26.x), Understand Administrative Distance, Traditional WAN Design Summary (2017), IP Telephony: The Five Nines Story.

One WebFetch call to www.cisco.com per message. No refusal. WebFetch can't read the text of PDF files: the two Cisco PDF files were read from the copy that WebFetch saved.

## Doubts

- 01: the Cisco white paper with the parallel availability formula is old and undated. Only the arithmetic is used.
- 03: the AWS page says that all traffic moves to the remaining connection. That this connection must carry the critical load alone is the rule of the chapter, not a sentence of the page.
- 04: Microsoft describes two connections on subinterfaces of one port as a loss of high availability. The application to a second VLAN toward another provider edge router is deduced.
- 05: deduced from RFC 4116 (dependency on the aggregate of the primary provider) and RFC 7454 (prefixes longer than /24).
- 08: the reason for the wrong path (eBGP preferred to iBGP on the router of the VPN) is standard BGP path selection, not a statement of the Microsoft page.
- 10: the return path through R1 and the correction are deduced from the routing rules. No Cisco page read describes this case.
- Nothing was tested on a device.

No bank question on 3.3.1 to 3.3.4 was found wrong.

## Chapter to complete / correct

Chapter `33-wan-high-availability`. No sentence was found wrong. Additions suggested:

1. Section `failover-detection`, sentence: "On a site with two routers, tie the first-hop protocol to the **WAN state**, not only to the LAN interface; otherwise the active gateway keeps attracting traffic it can no longer forward." Add the opposite case: when the LAN port of the primary router fails, the first-hop role moves, but this router can still advertise the site prefix that it learns over the transit link. The two directions then use different paths. The secondary router should prefer the routes of the primary router to its own overlay. Question 10 uses it. Source for the distances: https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/15986-admin-distance.html
2. Section `return-path`, sentence: "With addresses from provider A only, provider B must agree to announce them and both must accept them; on the Internet, prefixes longer than /24 are commonly filtered." Add the consequence: networks that filter the longer prefix follow only the aggregate of provider A, so an outage of provider A isolates the site from them. Question 05 uses it. Source: https://www.rfc-editor.org/rfc/rfc4116.txt
3. Section `connection-models`, sentence: "**Single-homed is a legitimate design.** It fits a site that can work offline for a day, or one with a cellular backup." A site with a cellular backup has a second connection, so it is no longer single-homed in the strict sense. Reword, for example "or one whose only private circuit has a cellular backup". No question depends on it. Source: https://www.rfc-editor.org/rfc/rfc4116.txt
4. Section `failover-detection`, sentence: "Very short BFD timers on a cellular or congested path turn a brief loss into a full failover." Add the method: maximum detection time = accepted outage − convergence − session recovery, and minimum detection time = longest loss to tolerate. Question 07 uses it. Source for the BGP timers: https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_irg-basic-net-0.html
