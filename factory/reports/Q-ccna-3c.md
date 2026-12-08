# Q-ccna-3c — questions, CCNA, routing, objectives 3.3.1–3.3.3 (2026-12-07)

## Output
- 60 questions in `content/ccna/questions/routing/ccna-3c-*.yaml`, `status: draft`, English only (no `fr` key).
- Per objective: 3.3.1 = 20 (`ccna-3c-adj-*`), 3.3.2 = 20 (`ccna-3c-p2p-*`), 3.3.3 = 20 (`ccna-3c-dr-*`).
- Types: single 44, multi 10 (9 "Choose two.", 1 "Choose three."), dragdrop 4, ordering 2. Difficulty: 17 easy / 31 medium / 12 hard.
- Exhibits (```` ```text ```` blocks): 22 of 60 stems. Four stems evaluate an AI assistant's recommendation (mtu-ignore, process ID vs mask mismatch, priority 0 on both ends of a two-router link, DR "highest router ID").
- Check: `CERT=ccna npx tsx factory/validate.ts --prefix ccna-3c-` → `60 files, 0 problem(s)`; `npm run content:validate -- --cert ccna --prefix ccna-3c-` → `0 problem(s), 0 warning(s)`.
- Grep before writing: no OSPF adjacency, network type or DR/BDR question existed in `content/ccna/questions/` (only the 3a routing-table items, which read OSPF routes). Router ID selection (3.3.4, batch 3d) is used only as a tie-breaker or as a distractor; no 3c question has duplicate router IDs or router-ID selection as its answer.

## What is tested
- 3.3.1: INIT meaning (one-way hellos), EXSTART with MTU mismatch, mtu-ignore vs matching MTU, area mismatch (with different process IDs as red herring), hello/dead fix, passive-interface default, network wildcard ranges (/27 miss, /29 single interface), `ip ospf 1 area 0` vs network statements, OSPFv3 per-link adjacency with different global prefixes, OSPFv3 hello source/destination, state order, symptom-to-cause matching, hello fields that must match, OSPFv3 statements, causes of "no entry", mask mismatch on broadcast (AI blames process ID), FULL, `show ip ospf neighbor`, dead-time countdown.
- 3.3.2: `ip ospf network point-to-point`, `FULL/  -`, network type on one side only, results of p2p, timers 10/40, serial default p2p, `P2P` in interface brief, adjacent neighbor count, network-type and command matching, priority 0 on both ends (stuck in 2-WAY), `ipv6 ospf network point-to-point`, mask ignored on p2p, verification commands, OSPFv3 neighbor table, priority without effect on p2p, hellos to 224.0.0.5, two required fixes, Ethernet default broadcast with DR/BDR, p2p on a shared segment.
- 3.3.3: election per segment, priority 0, non-preemption, forcing an election (reset DR and BDR), BDR takeover and new BDR, 2WAY/DROTHER normal, AI says "highest router ID", roles matching, preference order (10.0.0.10 > 10.0.0.9), purpose of the DR (vs FHRP), 224.0.0.6, `ipv6 ospf priority 0`, `show ip ospf interface` as BDR, default priority and tie-break, commands to set the DR, commands that show the DR, deducing own role from FULL/DROTHER entries, late joiners keep the existing DR, wait timer = dead interval, DROTHER neighbor counts.

## Sources fetched (2026-12-07)
- Understand OSPF Neighbor States (tech note 13685-13): states, 2-Way on broadcast with DR/BDR, FULL/DROTHER on DR/BDR.
- What Does the show ip ospf interface Command Reveal (13689-17): output lines, network types, priority default 1 / tie highest router ID / 0 never, hello 10 (30 NBMA), dead 4 × hello, wait = dead, adjacent neighbor count.
- Troubleshoot OSPF Neighbors Stuck in Exstart/Exchange State (13684-12): MTU in DBD, lower-MTU router stuck in EXSTART, mtu-ignore as rare workaround, `EXSTART/  -` output format.
- Troubleshoot OSPF Neighbor Problems (13699-29): no-entry causes (passive, area, mask, timers, not enabled), INIT, 2-way normal, network type mismatch.
- OSPF Command Reference: ip ospf fast-reroute per-prefix through R (hello-interval, mtu-ignore, network types, priority 0–255 default 1); A through ip ospf demand-circuit (ip ospf area syntax and precedence); show ip ospf through T (show ip ospf neighbor / interface brief columns).
- Configuring OSPF and IPv6 Routing: OSPFv3 (ASR 1000 IOS XE configuration guides): default network types per media, passive-interface, network area, OSPFv3 enabled per interface, `show ospfv3 neighbor` columns with Interface ID.
- RFC 2328 (hello fields that must match, mask ignored on point-to-point, adjacency rules, DR/BDR calculation, existing DR accepted, AllSPFRouters/AllDRouters use, master by higher router ID); RFC 5340 (per-link processing, link-local sources, no mask in hello, 32-bit router ID).

## Doubts and deviations
- **Mask ignored on point-to-point** (`ccna-3c-p2p-mask-ignored`): from RFC 2328 §10.5; IOS XE behaviour (FULL with /30 vs /29 on `ip ospf network point-to-point`) matches common lab experience but was not confirmed on a Cisco page. Drop the question if the orchestrator wants Cisco-page confirmation only.
- **Network type mismatch "FULL but routes missing"** (`ccna-3c-p2p-one-side-only`): Cisco 13699 lists the mismatch as a cause; the exact symptom (FULL, routes not installed) comes from the course chapter 33 and well-known behaviour, not from a fetched sentence.
- **`Pri` 0 for point-to-point neighbors** in exhibits (current IOS XE display); the old serial example in tech note 13684 shows 1. Never the deciding detail.
- **OSPFv3 classic commands** `ipv6 ospf network point-to-point` and `ipv6 ospf priority` were not on a fetched page (the fetched OSPFv3 guide uses `ospfv3` syntax); they are the classic forms used in chapter 33. `show ipv6 ospf neighbor` header line "OSPFv3 Router with ID (…) (Process ID 1)" is the classic format, not copied from a fetched page.
- **FF02::5 / FF02::6** values: RFC 5340 names AllSPFRouters/AllDRouters; the numeric values were not in the fetched excerpt (they are in its appendix) — well established.
- **`show ip ospf interface` p2p exhibit** (`ccna-3c-p2p-adjacent-count`): "State POINT_TO_POINT" and the Wait 40 field on a p2p interface follow IOS output from experience; the fetched sample is a broadcast interface.
- The hello-mismatch items avoid relying on IOS automatically setting the dead interval to 4 × a new hello interval (not verified): `ccna-3c-adj-hello-fix` sets both timers explicitly, and `ccna-3c-p2p-m-config-fix` removes the custom hello.
- `ccna-3c-p2p-shared-segment` and `ccna-3c-dr-ospfv3-priority` (option d) state that point-to-point on one router of a multi-router segment does not work; the exact failure mode is not described, only the network-type mismatch.
- Exhibits: 22 of 60 (task asked about a third, i.e. ~20).
