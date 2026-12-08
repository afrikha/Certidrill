# QZ-ccna-31-routing-table — report

File: `content/ccna/quizzes/31-routing-table.yaml` (10 questions, objective 3.1.1, English only). `npx tsx factory/check-quiz.ts ccna 31-routing-table`: 0 problem(s), 0 warning(s).

Formats: positions 1–5 single (difficulty 1, 1, 2, 2, 2); 6 ordering, 7 multi, 8 multi, 9 dragdrop, 10 single (difficulty 3).

## Pages fetched (all references point to them)

- Understand Administrative Distance (15986-admin-distance): AD table, 255 never installed, floating static, higher-AD route reinstalled when the primary is withdrawn. The EIGRP metric `[90/130816]` used in q1, q7 and q10 is copied from this page's own output.
- Configure Route Selection for Routers (8651-21): different prefix lengths are different destinations, longest match, equal-metric load balancing.
- IP Routing Configuration Guide, IOS XE 17.x, IPv6 Static Routing (used in q9 for the IPv6 display and longest match).

## Doubts and points not used

- The meaning of the `*` in front of a Routing Descriptor Block of `show ip route <address>` (which path the next process-switched packet uses) is not on any page fetched: kept out of the quiz.
- q6 (ordering) assumes every source keeps its route as a candidate while another source is installed (true for OSPF/EIGRP/BGP; the AD page says the router "reevaluates the remaining candidate routes"). RIP was left out on purpose because its candidate comes back only with the next update.
- Arithmetic double-checked: q3 (/27 = .64–.95, /26 = .128–.191), q7 (/18 = 128–191, /19 = 160–191, header 7 subnets / 5 masks), q8 (/18 = 64–127, /20 = 80–95), q9 (fourth hextet 0F00–0FFF, 0F40–0F4F, 0F4A; F000 outside the /56), q10 (/21 = 32–39, /22 = 36–39).

## Chapter and mock-exam remarks

- Chapter 31 is consistent with the fetched pages. Possible addition: the chapter's AD table stops at the CCNA sources; Cisco's table also lists IGRP 100, EGP 140, ODR 160 (history only, not needed).
- No mock-exam question found wrong for 3.1.1.
