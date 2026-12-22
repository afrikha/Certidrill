# QZ-dcaci-11-architecture-fabric-discovery — end-of-chapter quiz, DCACI chapter 11

File: `content/dcaci/quizzes/11-architecture-fabric-discovery.yaml`, 10 questions `dcaci-qz-11-01` to `-10`, English only, all `draft`.
Check (2026-12-22): `npx tsx factory/check-quiz.ts dcaci 11-architecture-fabric-discovery` → 1 quiz file, 0 problem(s), 0 warning(s), run again after the final reread.

## Layout

| # | Obj. | Diff. | Type | Decision tested |
|---|---|---|---|---|
| 1 | 1.1.1 | 1 | single | One spine between two leaf switches, APIC not in the path |
| 2 | 1.4.1 | 1 | single | The node name can be edited after registration, not the node ID |
| 3 | 1.1.2 | 2 | single | ESXi hosts behind a routed network: remotely attached, pod ID 0 |
| 4 | 1.1.1 | 2 | single | `acidiag setrole` before discovery on a switch that supports both roles |
| 5 | 1.4.1 | 2 | single | TEP pool and infra VLAN free of overlaps and reserved ranges |
| 6 | 1.1.1 | 3 | dragdrop | Effect of five failures on traffic and on the configuration (reuse) |
| 7 | 1.1.2 | 3 | ordering | Discovery cascade that starts at a spine, for remotely attached APICs |
| 8 | 1.1.2 | 3 | multi (2 of 5) | Unsupported elements in a virtual APIC plan: vSphere HA, mixed sizes |
| 9 | 1.4.1 | 3 | multi (2 of 5) | Setup values that keep APIC2 and APIC3 out of the cluster |
| 10 | 1.4.1 | 3 | single | `show discoveryissues` in a pod without an APIC: expected failure and real cause |

## Mock-exam overlap

All bank questions of 1.1.1, 1.1.2 and 1.4.1 were read. The closest ones, with the difference:

- 6 and `dcaci-1a-cluster-minority-state`, `dcaci-1a-five-apic-shards`: the quiz uses isolated controllers, the loss of the out-of-band network and of a spine; it does not repeat the case of two stopped APICs.
- 7 and `dcaci-1b-disc-order-first-leaf`: opposite starting point (spine through the IPN, not the first leaf). `dcaci-1a-vapic-ipn-dhcp-relay` asks for the missing relay command.
- 8 and `dcaci-1a-vapic-host-maintenance`, `dcaci-1a-vapic-aws-link`: HA and the 50 ms limit appear there too, but the quiz is a review of a complete ESXi plan.
- 9 and `dcaci-6a-relay-addresses-pod2`: same fact (the APICs use the pool of the first pod), other decision.
- 10 and `dcaci-1b-disc-node-id-not-configured`: here the registration and DHCP are correct.

## Sources

Read with WebFetch on 2026-12-22 (direct downloads with curl returned HTTP 403): Getting Started 6.2(x) (switch discovery; local serial connection and cluster bringup), Fundamentals 6.2(x) overview, virtual APIC on ESXi guide, tech note 218031, ACI Design Guide, Multi-Pod White Paper. WebFetch gives short extracts of long pages, so the exact wording and the page titles were also compared with the text copies of the same pages that the course and question tasks had downloaded.

## Not confirmed

- Question 9: the table is composed. The parameter names and the list of values that must match are those of tech note 218031; the values are invented.
- Question 10: the output is composed from the layouts of the Getting Started guide and of the tech note. The tech note says that too much difference between the clocks can make the discovery fail; it shows no example with this output. Check 09 (SSL) is among the omitted checks, because its result with a wrong clock is not documented.
- Question 6: the effect of the out-of-band failure and of three isolated APICs is deduced from documented rules (cluster over the infra network, minority replicas are read-only).
- Question 8: the ESXi guide relaxes the mixed-cluster rules from 6.2(1), but still says that an S1 node requires S1 everywhere. The question mixes S1 and M1, which is wrong under both rules.

## Doubtful points avoided

No answer depends on the default number of the infra VLAN, the minimum size of the TEP pool, the numbering advice for node IDs, warm standby, or mixed physical and virtual clusters.

## Chapter 11, points to check (not edited)

- The correction listed in `FIX-dcaci-bank-infrastructure.md` (serial number of a prepared switch must match) was still not applied.
- "Virtual APIC": the chapter names ESXi and AWS only. The 6.2(x) bringup page also mentions a virtual APIC on Nutanix. No question asks for the list of platforms.
- "All virtual APICs of a cluster use the same size": see question 8 for the change in 6.2(1).
- "Bringing up the cluster": the fabric ID is not mentioned, although it must match on all the APICs and needs a clean reload to change.
- `acidiag touch clean`: the 6.2(x) guide says that APIC clean reload is no longer supported and that the command will be deprecated. That text concerns controllers; the chapter uses the command on a switch.

## Process note

In the shared temporary directory, `py/t.py`, a small HTML-to-text script left by another task, was overwritten by mistake with an equivalent script. Nothing in the repository was affected.
