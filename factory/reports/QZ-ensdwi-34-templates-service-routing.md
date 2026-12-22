# QZ-ensdwi-34-templates-service-routing — report

File: `content/ensdwi/quizzes/34-templates-service-routing.yaml`, 10 questions, all `status: draft`, English only.

- Types: 6 single, 1 multi (6), 1 ordering (7), 2 dragdrop (8, 10).
- Objectives: 3.5.1 × 3 (3, 6, 7); 3.5.2 × 3 (1, 5, 8); 3.5.3 × 2 (4, 10); 3.5.4 × 2 (2, 9).
- Difficulty: 1, 1, 2, 2, 2, then 3 for positions 6 to 10.
- Check: `npx tsx factory/check-quiz.ts ensdwi 34-templates-service-routing` → 0 problem(s), 0 warning(s).

All referenced pages were downloaded and read on 2026-12-22 (full HTML through the proxy). Reference titles are the HTML `<title>`.

## Doubts for the reviewer

- **Question 6**: the Design Guide says that VRRP becomes inactive when tracking fails, and that tracking on both routers can disable both gateways. From 17.18.1a, Track OMP renders as `vrrp track omp decrement 10` instead of `shutdown`, so on such a release the described incident may not occur. The stem therefore states the symptom as observed and gives no release. The priorities (105 and 100) keep the failover valid with a decrement of 10. No fetched page shows the CLI that Track Prefix List renders.
- **Question 7**: no single Cisco page lists the five events. The sequence combines the VRRP command reference (`track … decrement`, `tloc-change increase-preference`: the preference increases when a node becomes primary) with the use-case page (VRRP notifies the overlay through OMP).
- **Question 8**: the exhibit is a design sheet, not a command output. The answers use the 26.x best-path order (OMP preference, then TLOC preference, origin type, origin metric). Load sharing for equal paths assumes the default path limits, as the stem says.
- **Question 9**: the exhibit follows the `show ip route vrf 1` sample of the EIGRP verification page, reduced to two lines, with other addresses. The page does not show a route with distance 252. That value comes from the Design Guide.
- **Question 10**: the AS paths follow cases 1, 2.1.b and 2.2.b of tech note 215992, with other AS numbers. The rule that the edge does not add its own AS toward OMP is not in the chapter, so the stem states it.
- **Avoided contradictions**: VRRP timer default and tie-break, BGP local distance, default advertisement of OSPF external routes into OMP. No answer depends on them.

## Chapter 34: points to consider (FIX-ensdwi-course)

1. **`overlay-as` without `propagate-aspath`**: tech note 215992 says that the two commands depend on each other. In its case 1 (`overlay-as` everywhere, `propagate-aspath` nowhere), the overlay AS does not appear in the AS path. The chapter presents them as independent mechanisms. It should also say that `propagate-aspath` is needed on the receiving router, and that the edge does not add its own AS toward OMP.
2. **Track OMP**: the chapter does not mention the change to `decrement 10` in 17.18.1a. The priority gap between the two routers must then be less than 10 for the failover to happen.
3. **Key points**: "Into OMP by default: OSPF intra- and inter-area only" omits connected and static routes (already in FIX-ensdwi-bank-routers).
4. **VRRP CLI example**: object 100 tracks GigabitEthernet2, which is also the LAN interface carrying the VRRP group. The chapter calls the tracked objects WAN interfaces, so the example should use another interface for the LAN.

## Mock-exam questions

- `ensdwi-3b-multi-omp-overlay-as`: answer c (the overlay AS is added when OMP routes enter BGP) follows the configuration guide, but tech note 215992, case 1, shows that it does not appear without `propagate-aspath`. Adding `propagate-aspath` to the stem would remove the doubt.
- Close topics with another decision: `ensdwi-3c-ospf-dn-bit-vrf-lite` (the fix; question 1 asks for the marker), `ensdwi-3b-omp-ad-local-bgp` (iBGP against OMP; question 9 separates ordinary EIGRP routes from those that came from OMP), `ensdwi-3b-vrrp-track-list-and` (track list state; question 7 follows the chain up to the return traffic).
