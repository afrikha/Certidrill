# QZ-encc-42-sse-secure-internet-gateway (2026-12-22)

10 questions, objective 4.1.2. Check: `0 problem(s), 0 warning(s)`. Types: single 6, multi 2, dragdrop 1, ordering 1. The correct option is the longest in 0 of 6 `single`.

Pages read on 2026-12-22 with WebFetch, one per message (summaries with short quotes): the Secure Access integration page (security guide 17.x), the SSE policy page and the policy sequence page (policy groups guide 26.x), tech note 225416, the SIG chapter (26.x, up to character 100,000). No access was refused.

## The two points left by Q-encc-4b

Both are confirmed on https://www.cisco.com/c/en/us/td/docs/routers/sdwan/configuration/security/ios-xe-17/security-book-xe/m-cisco-secure-access-integration.html and tested:

- **07**, self zone: with active rules on the self zone, "ensure that DNS and HTTPS traffic are inspected", required for the exchange with the SSE API.
- **09**, tunnel group left in Secure Access: a deletion started in SD-WAN Manager doesn't remove it; the group, whose name is the chassis ID, must be deleted by hand before the router is provisioned again.

## Doubts

- 07: the rule table is written for the question, not copied from a screen. The page gives no example of a rule. The reason given for option c (Pass is a one-way permission) is the general behavior of a zone-based firewall, not a sentence of this page; the page itself asks for inspection, which is enough for the answer.
- 04: the SIG chapter describes the routes on standby and IKE that stays up; the word "degraded" is on the Secure Access page.
- 10: "the first matching rule applies" comes from the chapter and the policies guide; the tech note only shows the order of the rules.
- Not tested, on purpose: number of tunnel pairs, traffic when all tunnels are down without Fallback to Routing, DPD retries, jitter default.

## Chapter to complete / correct

Chapter `42-sse-secure-internet-gateway`. No sentence was found wrong.

- "The profile defaults given for the command line are 10 % loss, 300 ms latency and 20 ms jitter." The part of the SIG chapter read today gives the same three values (https://www.cisco.com/c/en/us/td/docs/routers/sdwan/26x-later/security/security-configuration-guide/secure-internet-gateway.html, first 100,000 characters). The other jitter values reported by Q-encc-4b would be further down.
- "Tunnels defined without an interface pair stay down": confirmed by tech note 225416 ("the tunnels do not come up").
- "With weights of 10 and 20, the traffic is divided in a 10:20 ratio": confirmed by the SIG chapter.
- "The tunnel group of a deleted configuration remains in the Secure Access dashboard": to add, the name of the group is the chassis ID of the router (Secure Access integration page).
- "Cisco's Secure Access documents size it at 1 Gbps": tech note 225416 says "1Gbps per NTG" for a single hub. Reread; not tested.
