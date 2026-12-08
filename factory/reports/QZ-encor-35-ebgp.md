# QZ-encor-35-ebgp — report

File: `content/encor/quizzes/35-ebgp.yaml`, 10 questions, all on 3.2.3 (the chapter's only objective). Types: 7 single, 1 multi (7), 1 ordering (5), 1 dragdrop (9); exhibits at positions 2, 6, 7, 8 and 10. Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. `npx tsx factory/check-quiz.ts encor 35-ebgp`: 0 problem(s), 0 warning(s).

## Not in the mock exam
The 28 bank questions on 3.2.3 (encor-3d-bgp-*) were read first. The quiz tests decisions they do not cover: the NOTIFICATION message, reading next hop 0.0.0.0 in `show ip bgp`, withdrawal when the exact route of a `network` statement disappears, AS_PATH length with prepending against a better origin, the FSM order of a successful session, `bgp bestpath compare-routerid` against the oldest-path step, RIB failure (`show ip bgp rib-failure`, floating static versus AD 1 and EIGRP summary AD 5), a neighbor weight above the 32768 of a locally sourced path, a dragdrop of the deciding step in four path pairs, and `bgp always-compare-med` with a missing MED (counted as 0) plus an AS_PATH trap.

## Sources fetched
- Select BGP Best-path Algorithm (13753-25): order of steps, missing MED = 0 unless `missing-as-worst`, `always-compare-med`, compare-routerid skips the oldest-path step.
- BGP Command Reference A through B (bgp-a1): exact syntax of `bgp bestpath compare-routerid`, `bgp always-compare-med`, `bgp bestpath med missing-as-worst` (default: a missing MED counts as 0).
- Catalyst 9300 IOS XE 17.17 Configuring BGP: `neighbor weight` range 0 to 65535, defaults 0 (learned) and 32768 (locally sourced).
- IOS XE 17.x Configuring a Basic BGP Network: `show ip bgp` layout (used for the exhibit of question 2, same column widths), `show ip bgp rib-failure` layout and the "Higher admin distance" reason (exhibit of question 7).
- Understand Administrative Distance (15986): AD table (static 1, EIGRP summary 5, eBGP 20, EIGRP 90, OSPF 110).
- Troubleshoot BGP Routes that Do Not Advertise (19345): exact route required for a masked `network` statement; `ip route ... null0 200` syntax with a distance.
- Examine BGP Case Studies (26634): prepended AS numbers counted in the AS_PATH; MED compared by default only between paths from the same AS.
- Understand Basic BGP Troubleshoot (220604): Idle, Connect, Active, OpenSent transitions.
- RFC 4271: message types, FSM transitions (Idle to Connect, Connect to OpenSent on TCP success, OpenSent to OpenConfirm with a KEEPALIVE, OpenConfirm to Established).

## Doubts and inferences
- Question 3 (withdrawal when the connected interface goes down) is inferred from 19345 ("BGP does not install an entry in the BGP table unless there is an exact match in the IP routing table"); no fetched page describes the withdrawal sequence itself.
- Question 7: that an EIGRP summary route for the exact prefix produces a "Higher admin distance" RIB failure is inferred from the AD table and the rib-failure description; no fetched page shows that exact case.
- Questions 4, 6 and 10 show the paths as a technician's note rather than `show ip bgp` output, because no fetched page showed the multi-path layout (second path line with an empty Network column).
- The 13753 tech note spells the command "bgp best path compare-routerid" (with a space); the command reference spells it `bgp bestpath compare-routerid`, which the quiz uses.

## Chapter remarks (for FIX-course)
- The chapter's NOTIFICATION log lines (`%BGP-3-NOTIFICATION: sent to neighbor ... 2/2 (peer in wrong AS) 2 bytes FE06`, `2/3 (BGP identifier wrong)`) were not found on any fetched Cisco page (220604 has no syslog examples); the quiz does not use them. Worth sourcing or rewording.
- Router ID: the chapter says "a loopback IPv4 address"; 13753 says the highest loopback address, the XE 17 guide "the IPv4 address of a loopback interface". Consistent enough, but "highest loopback" could be stated.
- The best-path table could say that step 10 (oldest path) is also skipped when the paths come from the same router ID, and that `network` paths beat `aggregate-address` paths at step 3 (13753); minor.
- Connect state: RFC 4271 moves Connect to Active on TCP failure only when the DelayOpenTimer is running, otherwise to Idle; Cisco's 220604 describes it as Connect to Active. The chapter follows Cisco; no question depends on it.
