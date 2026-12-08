# QZ-ccna-32-static-routing — report

File: `content/ccna/quizzes/32-static-routing.yaml` (10 questions; objectives 3.2.1 ×2, 3.2.2 ×3, 3.2.3 ×2, 3.2.4 ×3; English only). `npx tsx factory/check-quiz.ts ccna 32-static-routing`: 0 problem(s), 0 warning(s).

Formats: positions 1–5 single (difficulty 1, 1, 2, 2, 2); 6 dragdrop, 7 multi, 8 single, 9 ordering, 10 single (difficulty 3).

## Pages fetched (all references point to them)

- Configure a Next Hop IP Address for Static Routes (118263): recursion, primary kept by a less specific route, fully specified routes on Ethernet.
- IP Routing Configuration Guide, IOS XE 17.x, IPv6 Static Routing: directly attached / recursive / fully specified, floating AD, `::/0` not used for recursion by default.
- Understand Administrative Distance (15986).
- IP Routing Protocol-Independent Commands A–R (`ip route`): distance 1–255 (default 1), route on a broadcast interface installed only while the interface is up, removed when it goes down and restored when it comes back, `permanent`, `track`, recursive routes valid only while the next hop resolves.
- Configure Route Selection for Routers (8651-21).

## Doubts and choices

- Not verified, so avoided in every stem: whether an IPv4 recursive static route resolves its next hop through the default route on IOS XE (the pages fetched only show resolution through a less specific static route; IPv6 does not use `::/0` by default). Every quiz scenario with an unreachable next hop states "no default route", or uses a fully specified route.
- The command reference says IPv4 recursive static routes are re-checked at one-minute intervals: q6 and q10 say "a few minutes later" for that reason. The chapter does not mention this delay; worth one sentence in the troubleshooting section.
- q7 relies on the OSPF default (`O*E2`) being installed once the static default (AD 1) leaves the table; the OSPF default metric/type is not used in the options.

## Chapter and mock-exam remarks

- Chapter 32, floating-static table: "EIGRP internal / external … above the AD of the route actually installed" is incomplete when several dynamic sources offer the prefix. The backup must be above every source it must stay behind (q5: EIGRP 90 installed, OSPF 110 also present → AD above 110, not just above 90). Suggest rewording to "above the AD of every route source it must stay behind".
- The IPv6 static guide states that IPv6 static routes "do not support the tag and permanent keywords" while its syntax line shows `[tag tag]`: the chapter does not depend on it.
- Mock question `ccna-3b-def-interface-only-arp`: the command reference shows that IOS prints the warning "%Default routes, must specify a next hop IP address if not a point-to-point interface" for an interface-only default route on a non point-to-point interface. The question (route configured, works, ARP cache grows) is not contradicted, but its explanation could mention the warning. To be checked by the bank owner.
