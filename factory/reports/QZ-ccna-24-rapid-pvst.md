# QZ-ccna-24-rapid-pvst — end-of-chapter quiz (2026-12-07/08)

File: `content/ccna/quizzes/24-rapid-pvst.yaml`, 10 questions `ccna-qz-24-01` to `-10`, English only, `status: draft`.

- Objectives: 2.5.1 (Q1, Q5, Q6, Q7, Q8), 2.5.2 (Q2, Q9), 2.5.3 (Q3), 2.5.4 (Q4, Q10).
- Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. Types: single 8, dragdrop 1 (Q6), multi 1 (Q10, "Choose three."). Q1 uses `shuffle: false` (ascending numbers).
- Check: `npx tsx factory/check-quiz.ts ccna 24-rapid-pvst` → 0 problem(s), 0 warning(s).
- Every port cost is stated in the stems (Q7, Q9); no question asks for the default path-cost method or a default cost.
- Mock-exam overlap (68 bank questions): new decisions are instance count (Q1), `portfast default` not covering a trunk to an AP (Q3), interface BPDU guard on a trunk uplink (Q4), automatic takeover by `root secondary` (Q5), per-VLAN roots with MAC tie-breaks (Q6), receiving-port cost with asymmetric costs (Q7), `root primary` failing against a priority-0 root (Q8), role change on the segment after a link failure (Q9), rogue switch through a PortFast port stopped by root guard upstream (Q10).

## Sources fetched
- Catalyst 9300 17.12 "Configuring Spanning Tree Protocol": one instance per VLAN, priority 0–61440 in steps of 4096, default 32768, extended system ID, `root primary` 24576 "if this value causes this switch to become the root", `root secondary` 28672, "fails if the value necessary to be the root device is less than 1".
- Catalyst 9300 17.12 "Configuring Optional Spanning-Tree Features": `portfast default` on nontrunking ports, `portfast trunk`, global BPDU guard only on PortFast-operational ports, interface BPDU guard regardless of PortFast (error-disabled, whole port), PortFast port loses its operational status on a BPDU, root guard root-inconsistent (blocked).
- Tech note 24062 "Understand Rapid Spanning Tree Protocol (802.1w)": roles, states, rapid transition only on edge and point-to-point ports, handling of inferior BPDUs.
- Tech note 10588 "Enhance STP with Root Guard": no traffic forwarded while root-inconsistent, automatic recovery when superior BPDUs stop.

## Doubts / unverified
1. Q7: "root path cost = advertised cost + cost of the receiving port" is standard 802.1D/802.1w and the chapter's exam trap, but no fetched page states it word for word (the 9300 guide only says "lowest cost"; the bank avoided asymmetric costs, see Q-ccna-2e doubt 1).
2. Q8: the macro failing is verified; the reading "needed value below 0 → fails" applies the documented rule to a root with priority 0. The "4096 below the current root" rule is not used.
3. Q10: root-inconsistent blocking per VLAN (VLAN 10 only) is not stated on the fetched pages (the root guard note's log refers to one VLAN). The stem makes the rogue port an access port in VLAN 10 to avoid a PVID inconsistency.
4. Q3: "about half a minute" for a trunk without PortFast assumes the AP never answers the proposal, so the port waits two forward delays (derived, not stated).

## Chapter
- The 9300 17.12 guide does not document `spanning-tree portfast disable` on the fetched optional-features page (chapter 24 table lists it); not used in the quiz.
- The chapter's `root primary` rule "4096 less than that switch's priority" is not on the fetched 17.12 page, which says only "24576 if this value causes this switch to become the root" and that the command fails below 1 (same as Q-ccna-2e doubt 2).
