# QZ-dccor-14-vxlan-evpn — end-of-chapter quiz, DCCOR, chapter 14-vxlan-evpn

File: `content/dccor/quizzes/14-vxlan-evpn.yaml`. It has 10 questions, `dccor-qz-14-01` to `-10`, all on objective 1.3.1. They are in English only and all `status: draft`.

- Types: single 6 (positions 1-5 and 8), ordering 1 (6), multi 2 (7 "Choose two.", 10 "Choose three."), dragdrop 1 (9). Everything is all or nothing, with no NOTE sentence.
- Difficulty: 1, 1, 2, 2, 2, then 3 for positions 6-10.
- Exhibits: 3 NX-OS configuration exhibits (Q4, Q7, Q8), each 15 lines or fewer, built from commands in the 10.6(x) guide examples. There is no command-output exhibit.
- Check: `npx tsx factory/check-quiz.ts dccor 14-vxlan-evpn` gives 0 problem(s), 0 warning(s), both after writing the file and after rereading it.
  - Two runs first crashed on YAML errors in another agent's in-progress files (`content/dccor/questions/security/dccor-5a-*.yaml`). They passed once those files were fixed.

## Sources fetched (2026-12-15)

The pages were read in full with curl and checked with WebFetch.

- Cisco Nexus 9000 Series NX-OS VXLAN Configuration Guide, Release 10.6(x):
  - Overview
  - Configure VXLAN
  - Configure VXLAN BGP EVPN
  - Configuring the Underlay
  - Configure vPC Multi-Homing
- RFC 9135, Integrated Routing and Bridging in EVPN.

## Overlap with the mock exam (25 questions dccor-1b-* on 1.3.1)

The quiz tests decisions that the bank does not test:

- the size of the VNI;
- `host-reachability protocol bgp`;
- the MTU arithmetic for jumbo frames;
- a global multicast group overridden per VNI;
- the duplicate host detection defaults;
- the symmetric IRB data path;
- the missing L3VNI binding;
- unique RDs on border leaves;
- PIP and VIP next hops by route type.

Q10 (eBGP with one AS per leaf) is the closest to the bank. Two of its three answers, `retain route-target all` and next-hop unchanged, match `dccor-1b-ebgp-spine-commands`, which uses one shared leaf AS. Here the trap is the other way round: `disable-peer-as-check` and `allowas-in` are not needed, and manual route targets are needed. A reviewer may judge this too close. If so, replace Q10.

## Doubts and inferred points

1. **Q8 symptom (identical RD gives a single path).** The guide only says unique RDs on border nodes are required, preferably with `rd auto`. The symptom, where the route reflector keeps one best path per RD and prefix so the leaves get one next hop, comes from standard BGP behavior. It is not described on the page.
2. **Q10 and the contradiction logged in the pipeline** (auto RT said to be iBGP-only, yet used in the guide's eBGP example).
   - The answer does not depend on that sentence. It rests on the documented derivation ASN:VNI: with one AS per leaf, the values differ (65101:10010 vs 65102:10010).
   - It also rests on the guide's notes "required for eBGP" for `retain route-target all` and next-hop unchanged.
   - It uses the guide's own conditions for `disable-peer-as-check` and `allowas-in` (leaves sharing one AS).
3. **Q9 (PIP and VIP).** Only next-hop addresses are tested. The vPC Multi-Homing page is inconsistent about router MACs: "system MAC with the PIP" in one place, "router MAC derived from the secondary IP" in another. It also has typos (`address-family 12vpn evpn`, "advertise-pip and advertise-pip"). No answer depends on the router MAC. The "before the change" target relies on "Layer-3 routes are typically advertised with the secondary IP address (VIP)".
4. **Q6 (symmetric IRB).** The steps follow RFC 9135 sections 5.4 and 5.5 (global VNI mode). The 10.6(x) VXLAN guide pages fetched do not describe the symmetric IRB data path. Chapter 14 teaches it with RFC 9135.
5. **Q3 (MTU).** The rule "overlay MTU + 50 bytes" is Cisco's (1500 gives 1550). It is applied to a 9000-byte overlay to get 9050. The guide gives no jumbo example.
6. **Q5 (duplicate hosts).** The guide gives more detail than the chapter: for IP, a lock up to 5 times in 24 hours, then a freeze; for MAC, 3 times. The options stay at the chapter's level of detail ("repeated hold-downs freeze it").
7. **Feature name.** No question depends on `feature vn-segment` vs `feature vn-segment-vlan-based`. The Enable VXLAN procedure in 10.6(x) still lists both.

## Chapter remarks (not edited)

- The chapter says duplicate detection applies to "an IP or MAC". It does not say that the number of allowed hold-downs differs (IP 5 per 24 h, MAC 3 per 24 h). This is not an error, but it is incomplete.
- The chapter mentions no other point that is wrong or out of date for this quiz.
