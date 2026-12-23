SPRI is the routing concentration exam of CCNP Service Provider. It is about the routing of a carrier network: OSPF, IS-IS and BGP at scale, multicast, routing policy, MPLS and segment routing, mostly on IOS XR. It assumes the knowledge of the core exam, 350-501 SPCOR, and asks you to configure and to repair. This chapter explains the format, how to read and commit an IOS XR configuration, how to read a question, the answers that the exam sets against each other, and a study plan.

<!-- section: exam-format -->
## How the exam works

| Item | Value |
| --- | --- |
| Exam | Implementing Cisco Service Provider Advanced Routing Solutions v1.1 (300-510 SPRI) |
| Version | v1.1, live since September 20, 2024, the only version; no later one announced in December 2026 |
| Duration | 90 minutes |
| Questions | Not published by Cisco; Certidrill mock exams have 55 to 65 |
| Formats | Cisco names performance-based questions and doesn't list the other formats |
| Result | Pass or fail, within 48 hours; Cisco publishes no passing score |
| Certidrill pass mark | 80 % on mock exams |
| Price and language | US$300 or Cisco Learning Credits; English only |
| Validity | 3 years; the exam also counts toward recertification |
| Prerequisites | None |
| What it earns | Cisco Certified Specialist - Service Provider Advanced Routing Implementation; with 350-501 SPCOR, the CCNP Service Provider certification |

| Section of the exam topics | Weight | Course chapters |
| --- | --- | --- |
| 1.0 Unicast Routing | 35 % | 11 to 19, then 110 to 114 |
| 2.0 Multicast Routing | 15 % | 21 to 25 |
| 3.0 Routing Policy and Manipulation | 25 % | 31 to 37 |
| 4.0 MPLS and Segment Routing | 25 % | 41 to 49 |

Certidrill questions come in four types: one answer among four; several answers, with "(Choose two.)" or "(Choose three.)"; matching by drag and drop; and steps to put in order. Every type is scored all or nothing, because Cisco publishes no partial credit. Performance-based items become exhibits here: a configuration, a `show` output, a route policy or a table of links and metrics, then the question.

> **Exam tip.** The topics name no operating system, but route policies, prefix sets and `sr-prefer` belong to IOS XR. This course writes IOS XR first and IOS XE second. Every question that shows a command or an output says which system runs it.

<!-- section: read-ios-xr -->
## Reading an IOS XR configuration

An IOS XE reader is used to find routing commands in two places: under the interface and under the process. IOS XR puts them all under the protocol. The interface itself keeps its address, its description and its MTU.

```text
router isis CORE
 is-type level-2-only
 net 49.0001.0100.0000.0001.00
 address-family ipv4 unicast
  metric-style wide
 !
 interface Loopback0
  passive
  address-family ipv4 unicast
  !
 !
 interface GigabitEthernet0/0/0/0
  point-to-point
  address-family ipv4 unicast
   metric 20
  !
 !
!
```

Four habits help you to read such an extract:

- **The indentation is the meaning.** `metric 20` belongs to IPv4, on this interface, in this instance. Another address family needs its own block.
- **The narrowest level wins.** For OSPF, Cisco's guide gives the order for the hello interval: the interface, then the area, then the process, then the default.
- **The prompt shows the depth.** `RP/0/RP0/CPU0:R1(config-isis-if-af)#` means IS-IS, then an interface, then an address family. `RP/0/RP0/CPU0` is the route processor that runs the session, and `R1` is the router.
- **The interface name has four numbers.** `GigabitEthernet0/0/0/0` is on IOS XR, `GigabitEthernet0/0/0` on IOS XE.

One default surprises everybody. On IOS XR, an eBGP neighbor without a route policy accepts no route and advertises none. On this point, an IOS XE configuration copied line by line doesn't work (chapter 15).

<!-- section: commit-model -->
## Committing, checking and undoing

IOS XE applies each line as soon as you press Enter. IOS XR works in two stages. Your lines go into a **target configuration**, a draft that belongs to your session. The router uses them only after `commit`.

```text
RP/0/RP0/CPU0:R1# configure
RP/0/RP0/CPU0:R1(config)# router isis CORE
RP/0/RP0/CPU0:R1(config-isis)# interface GigabitEthernet0/0/0/0
RP/0/RP0/CPU0:R1(config-isis-if)# address-family ipv4 unicast
RP/0/RP0/CPU0:R1(config-isis-if-af)# metric 200
RP/0/RP0/CPU0:R1(config-isis-if-af)# show configuration
RP/0/RP0/CPU0:R1(config-isis-if-af)# commit confirmed 120
RP/0/RP0/CPU0:R1(config-isis-if-af)# commit
```

| Need | Command | What it does |
| --- | --- | --- |
| See the draft | `show configuration` | Lists the changes that aren't committed |
| See the draft and the running configuration together | `show configuration merge` | Shows the result before the commit |
| Apply | `commit` | All the changes are accepted, or none of them |
| Apply only the valid lines | `commit best-effort` | Commits what is valid and leaves out the rest |
| Try a risky change | `commit confirmed 120` | Goes back by itself unless a second `commit` arrives within 120 seconds |
| Understand a refusal | `show configuration failed` | Shows the refused lines and the reason |
| Drop the draft | `abort` | Leaves configuration mode and loses the draft |
| Keep others out | `configure exclusive` | Locks the configuration for your session |
| See the history | `show configuration commit list` | Lists the commits that you can undo |
| See one change | `show configuration commit changes last 1` | Shows what the last commit changed |
| Undo | `rollback configuration last 1` | Returns to the state before the last commit |

Because a commit is all or nothing, one bad line blocks the good ones. It also checks the whole draft: you can't remove a prefix set while a route policy uses it. Remove the reference first and commit, then remove the set and commit again (chapter 33).

> **Exam trap.** `commit replace` isn't a stronger `commit`. It replaces the **whole** running configuration with the draft. A draft of five lines would leave a router with five lines.

> **Exam trap.** "The engineer entered the command, but nothing changed." On IOS XR, look for the missing `commit` before you look for a routing problem. `show running-config` doesn't contain the draft.

<!-- section: reading-questions -->
## Reading a question

The verb of each topic announces the shape of its questions:

| Verb | Topics | What you are given | What you must find |
| --- | --- | --- | --- |
| Compare, Describe | 1.1, 1.4, 1.6, 2.1, 2.2, 3.1, 3.2 | A need or a behavior | The mechanism, the rule or the result of a policy |
| Implement | 1.7, 2.3, 4.2 to 4.4 | A requirement and a partial configuration | The missing line, the prerequisite or the check |
| Troubleshoot | 1.2, 1.3, 1.5, 2.4, 3.3, 3.4, 4.1 | A symptom and evidence | The cause, or the narrowest fix |

Here is a short case. Router R1, on IOS XR, has a new eBGP session with a customer. The session is up. R1 receives no prefix, and the customer sees nothing from R1.

```text
router bgp 64496
 address-family ipv4 unicast
 !
 neighbor 192.0.2.2
  remote-as 64511
  address-family ipv4 unicast
  !
 !
!
```

Work in this order:

1. **Name the stage that fails.** Neighbor, database or table, best route, forwarding, return path. Here the neighbor stage is fine.
2. **Remove what the evidence excludes.** The session is up, so a wrong AS number, a wrong key or a TTL problem can't be the cause.
3. **Look for what is missing.** Both directions fail, and the neighbor has no `route-policy`. On IOS XR, this is enough to explain both.
4. **Choose the narrowest fix.** Attach one policy inbound and one outbound to this neighbor. Restarting BGP changes nothing.

> **Exam tip.** Do the arithmetic on paper: an IGP metric, the range of a summary, a label (base plus index). The wrong options are usually the results of the classic mistakes, so a guess finds one of them.

<!-- section: confusing-pairs -->
## Answers the exam sets against each other

Read this table once now, then again after each module.

| Don't confuse | With | Difference | Chapter |
| --- | --- | --- | --- |
| OSPF area | IS-IS area | The border is inside the router; or it is on a link between two routers | 11 |
| `range` | `summary-prefix` | On IOS XR OSPF, internal routes on an ABR; redistributed routes on an ASBR | 12 |
| Attached bit | Route leaking | A default toward the nearest exit; or exact prefixes with their metrics | 13 |
| Cluster list | Confederation segments | Two loop protections: reflectors; member systems | 14 |
| NSF | NSR | With the IETF method, the neighbors help during the restart; with NSR, the router needs no help | 112 |
| BFD | LFA | One detects a failure; the other has a repair path ready | 112, 113 |
| PIC core | PIC edge | The path to the next hop changes; or the next hop itself is lost | 114 |
| ASM | SSM | The receiver names a group, and an RP is needed; or it names the source too | 22 |
| `pass` | `done` | The policy goes on; or it stops with the route accepted | 32 |
| `le` | `ge` | The longest mask accepted; the shortest one | 34 |
| LDP | RSVP-TE | Labels along the IGP path; or a signaled path with reserved bandwidth | 41, 43 |
| SRGB | SRLB | Global labels, for prefix SIDs; local labels, for this router only | 44 |
| `sr-prefer` | Mapping server | Which label this router uses; or prefix SIDs advertised for LDP-only routers | 45 |
| Route color | Policy color | Traffic is steered when the color **and** the endpoint match | 46 |
| Locator | Function | The part of an SRv6 SID that is routed; the part that says what to do | 48 |

> **Exam trap.** Two subjects of the exam are outdated in practice: 6to4 tunnels, whose public relays are deprecated, and any-source multicast between domains. The exam can still ask how they work. It is not a reason to choose them for a new network.

<!-- section: study-plan -->
## A study plan that works

1. Check your base. If "area border router", "best path" or "label swap" needs an explanation, begin with the SPCOR course.
2. Read chapter 11 slowly. IS-IS returns in fast reroute, segment routing, Flexible Algorithm and SRv6.
3. Then read section 3.0 early. A route policy decides what BGP, OSPF and IS-IS exchange, so chapters 31 to 34 make chapters 15, 16 and 36 easier.
4. For each protocol, keep one sheet with four lines: how the neighbor forms, where the route is stored, what chooses the best one, and which command shows each stage.
5. Practise on virtual IOS XR routers if you can. Build a small core with two areas, then break one thing at a time: a metric style, a policy, a summary, a router ID. Write the symptom before you repair.
6. Without a lab, read configurations aloud: "in this instance, on this interface, for this address family…".
7. After each module, take a mock exam. For every question, even a correct one, say which fact excludes each wrong option.
8. Book the exam when three full mock exams in a row reach 80 % or more within 90 minutes, on questions that you haven't seen before.

With 55 to 65 questions in 90 minutes, you have about a minute and a half for each. Answer the "Describe" questions quickly, and keep the time for outputs and policies.

<!-- section: key-points -->
## Key points

- 300-510 SPRI v1.1: 90 minutes, English only, pass or fail, no published question count or passing score.
- Unicast routing weighs 35 %, policy 25 %, MPLS and segment routing 25 %, multicast 15 %.
- IOS XR keeps the routing configuration under the protocol, one block for each interface and address family.
- Nothing is active before `commit`; `commit confirmed` protects a risky change, `rollback configuration last 1` undoes the last one.
- `show configuration failed` explains a refused commit.
- An IOS XR eBGP neighbor without a route policy exchanges no route.
- Name the stage that fails, remove what the evidence excludes, then choose the narrowest fix.
