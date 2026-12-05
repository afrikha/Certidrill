# QZ-saa-c03-35-network-performance — report

File: `content/saa-c03/quizzes/35-network-performance.yaml` (10 questions, 8 single + 2 multi at positions 7 and 10). Check: `npx tsx factory/check-quiz.ts saa-c03 35-network-performance` → 0 problem(s), 0 warning(s).

Coverage: 3.4.4 (Q1, Q7, Q10), 3.4.3 (Q2), 3.4.2 (Q3), 3.4.1 (Q4), 3.4.7 (Q5), 3.4.8 (Q6), 3.4.5 (Q8), 3.4.6 (Q9). Mock-exam questions read first; new decisions: VPN vs DX vs Client VPN for a site, ALB Lambda targets, egress-only internet gateway, OAC with SSE-KMS, Local Zones, least outstanding requests vs slow start, accelerated VPN on a transit gateway, appliance mode, VPC sharing, MACsec on dedicated connections at two locations.

## Facts verified (pages fetched 2026-12-05)
- Site-to-Site VPN: two tunnels, 1.25 Gbps standard tunnel, 5 Gbps Large Bandwidth Tunnel only on transit gateway or Cloud WAN attachments.
- Accelerated VPN: transit gateway only, cannot be toggled on an existing connection, not with a DX public VIF.
- ALB target groups (`instance`, `ip`, `lambda`); routing algorithms; least outstanding requests and weighted random cannot be used with slow start; ATW only with weighted random.
- Egress-only internet gateway; OAC (SSE-KMS supported, OAI legacy, website endpoints unsupported); appliance mode (enable on the appliance VPC attachment, one transit gateway only); VPC sharing; MACsec (dedicated 10/100/400 Gbps and partner interconnects, not hosted connections, must_encrypt / should_encrypt).

## Doubts / not verified on a fetched page
- Q5: the fetched Local Zones page does not say "extension of a parent Region" or describe subnets in a Local Zone; the question relies only on "close to large population centers, low latency, virtual workstations".
- Q9: AWS RAM as the sharing mechanism and per-account billing come from the chapter and the fetched page's benefits list; RAM itself is not named on the fetched excerpt.
- Q10: "two connections at two locations for location failure" is chapter knowledge (Direct Connect resiliency), not from the fetched MACsec page.

## Chapter remarks (not edited)
- `35-network-performance.en.md` VPN row: add that the 5 Gbps Large Bandwidth Tunnel requires a transit gateway or Cloud WAN attachment (not a virtual private gateway).
- MACsec bullet: the fetched page also lists partner interconnects as supported, and documents the must_encrypt / should_encrypt modes (should_encrypt default, falls back to unencrypted); the chapter could mention both.
- ALB: the chapter says slow start is "round robin only" — consistent with the page (least outstanding requests and weighted random are both incompatible). Weighted random is also incompatible with sticky sessions; not in the chapter.
