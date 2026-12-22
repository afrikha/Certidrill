# QZ-ensld-22-campus-layer2-stp-convergence — report

File: `content/ensld/quizzes/22-campus-layer2-stp-convergence.yaml`. 10 questions, English only.
Objectives: 2.2.1 = 01, 04, 09, 10; 2.2.2 = 03, 06, 08; 2.2.3 = 02, 05, 07. Types: 7 single, 1 ordering (07), 1 dragdrop (08), 1 multi (10). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10.
`npx tsx factory/check-quiz.ts ensld 22-campus-layer2-stp-convergence`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 24 bank questions on 2.2.1 to 2.2.3 (`ensld-2a-stp-*`, `mst-*`, `fc-*`, `lf-*`) were read first. The nearest pairs:

- 04 and `stp-dd-scale-action`, `stp-virtual-port-budget`: the bank asks for the change that solves a problem; the quiz asks which of four blocks gains from MST.
- 05 and `fc-order-designs`: the bank orders outages; the quiz chooses a design with two constraints.
- 06 and `fc-one-way-fiber`: the bank has a one-way fiber (loop guard and aggressive UDLD); the quiz has a software fault that UDLD doesn't see.
- 07 and `lf-link-between-distribution`, `fc-keep-distribution-link`: the bank chooses the link; the quiz orders the conversion.
- 09 and `stp-logical-pair-instances`: the bank answer is StackWise Virtual with MST; here it is two smaller blocks with Rapid PVST+.
- 10 and `mst-region-mismatch`: here the region is correct; the fault is a trunk pruned by hand inside an instance.

## Sources (fetched 2026-12-22)

- www.cisco.com pages read with WebFetch (extracts made by a small model), one call per message: tech notes 24248 (MST), 24062 (RSTP), 10596 (loop guard and UDLD), 10591 (UDLD), Catalyst 9500 STP guide 17.16, routed access guide (first 100,000 of 127,454 characters).
- Campus Network for High Availability Design Guide: PDF saved by WebFetch, sections on access tuning, STP and redundancy read as text.

## Doubts

- 08 is deduced from the exhibit and the design guide; no Cisco page lists these four events together. Not tested on a device.
- 07: the order of the conversion is deduced from the design guide (loop-free topology, effect of removing the distribution trunk). No Cisco page read gives this procedure.
- 05: figures of the routed access guide (less than 200 ms, 800 to 900 ms) are old; no newer ones were found.
- 03: the 6 seconds come from three hellos of 2 seconds (24062). The extract doesn't mention media converters; the case is deduced.
- 04: the limits are facts of the exhibit. The 300 instances match the Catalyst 9500 guide; the 13,000 virtual ports come from the chapter and were not checked again.
- No question depends on the maximum number of MST instances, listed as unsettled in `cisco8-pipeline.md`. The sources still disagree: 16 (24248), 64 (Catalyst 9500 guide).
- Titles of 24248, 10596 and 10591: "- Cisco" added after the title of the extract, as in the rest of the ENSLD bank.

## Chapter to complete / correct

Chapter `22-campus-layer2-stp-convergence`:

1. Section `worked-example`, sentence: "Trunks carry only the 12 common VLANs and those of the closet." Also section `stp-scalability`, sentence: "Both changes are needed." Add the rule for MST with two separate uplinks: a port is blocked for a whole instance, whatever VLANs the trunk allows. Cisco advises not to prune individual VLANs, and to remove all the VLANs of an instance together. Pruning per closet stays safe when the uplinks form one bundle, or when both uplinks allow the same VLANs (this second point is my deduction). Question 10 tests this trap, and the chapter doesn't teach it. Source: https://www.cisco.com/c/en/us/support/docs/lan-switching/spanning-tree-protocol/24248-147.html
2. Section `fast-convergence`, sentence: "UDLD sends messages every 15 seconds by default and expires after about three intervals, so it protects against a hidden fault; it is not a fast convergence tool." Add what separates it from loop guard: loop guard also covers a switch that stops sending BPDUs because of a software fault, acts per VLAN and recovers by itself; UDLD covers wiring errors and a link that is one-way from the start. Question 06 uses it. Source: https://www.cisco.com/c/en/us/support/docs/lan-switching/spanning-tree-protocol/10596-84.html
3. Section `fast-convergence`, sentence: "the RSTP handshake needs them, and a failure appears as a link-down event." Add the case where it doesn't: the switch waits for three missing hellos, 6 seconds with the default hello time. Question 03 uses it. Source: https://www.cisco.com/c/en/us/support/docs/lan-switching/spanning-tree-protocol/24062-146.html
4. Section `rapid-pvst-or-mst`: add that Cisco advises to leave no VLAN in instance 0, which is active on all the ports of the region. No question depends on it. Source: https://www.cisco.com/c/en/us/support/docs/lan-switching/spanning-tree-protocol/24248-147.html

No error noticed in the 24 mock-exam questions. They were read to avoid repetition; their facts were not checked again one by one.
