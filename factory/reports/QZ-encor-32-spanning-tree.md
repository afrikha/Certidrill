# QZ-encor-32-spanning-tree — end-of-chapter quiz, ENCOR chapter 32 (2026-12-08)

## Output
- `content/encor/quizzes/32-spanning-tree.yaml`: 10 questions, `encor-qz-32-01` to `-10`, all objective 3.1.3, English only, `status: draft`.
- Types: single 6 (1, 2, 3, 4, 6, 10), multi 2 (5, 8), ordering 1 (7), dragdrop 1 (9). Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3.
- Check: `npx tsx factory/check-quiz.ts encor 32-spanning-tree` → 0 problem(s), 0 warning(s), before and after the candidate reread.

## Avoiding the mock exam (37 questions `encor-3c-*` on 3.1.3, all read)
Decisions tested here that the bank does not test: RSTP state list (1), three-missed-hello aging (2), per-VLAN uplink roles under Rapid PVST+ root primary/secondary (3), effect of the mode change to MST (4), global BPDU guard on `portfast default` vs `portfast trunk` ports (5), topology changes from a non-edge host port read in `show spanning-tree detail` (6), incremental `instance vlan` mapping on one switch (8), per-instance role computation (9), moving one VLAN out of an MST instance (10).
Closest overlap: 7 (ordering of the full proposal/agreement handshake) and `encor-3c-rstp-sync` (which single action comes before the agreement). Different format, different scenario and different distractors (per-link handshake, where the agreement is sent); flag it if FIX-bank considers it the same decision.

## Sources fetched (2026-12-08)
- Tech note 24062 "Understand Rapid Spanning Tree Protocol (802.1w)": three missed BPDUs, proposal/agreement sequence (sync, root port unblocked then agreement, designated port forwards), edge ports and TC.
- Catalyst 9300 IOS XE 17.12 Layer 2 guide: Configuring Spanning Tree Protocol (Rapid PVST+ default, root primary 24576 / secondary 28672, default costs), Configuring Multiple Spanning-Tree Protocol (incremental mapping, one instance per VLAN, `exit` applies, mode change stops all instances, MST and Rapid PVST+ not at the same time), Configuring Optional Spanning-Tree Features (global BPDU guard and filter only on PortFast-operational ports, `portfast default` on nontrunking ports, `portfast trunk`, boundary port definition).
- Catalyst 9300 17.12 command reference, Layer 2/3 commands: `show spanning-tree detail` example output (layout of the Q6 exhibit).
- Tech note 10588-74 (root guard), read but not cited.

## Doubts and inferences (please review)
1. Q5: that a trunk with `spanning-tree portfast trunk` counts as "PortFast operational" for the global `spanning-tree portfast bpduguard default` is an inference from the two documented sentences (global BPDU guard acts on PortFast-operational ports; `portfast trunk` enables PortFast on a trunk), not a sentence of the guide.
2. Q6 exhibit: lines taken from the 17.12 command-reference `show spanning-tree detail` example (root bridge case), with values changed and lines left out (exhibit titled "extract"). The "last change occurred 2d14h ago" format follows the "4d19h ago" seen on the page; the stem explains why the last change is two days old.
3. Q7: the tech note gives "unblock the new root port and send an agreement" as one moment; the quiz merges both in one step so that their order is not tested.
4. Q10 (correct answer): the guide says the mapping is incremental and that a VLAN belongs to one instance at a time, but no fetched page says in so many words that `instance 2 vlan 15` removes VLAN 15 from instance 1. The option only says "map VLAN 15 to instance 2" on every switch.
5. Q9 and Q10 rely on standard MST role computation (same internal root path cost, lower designated bridge ID wins); the guide describes this only in general terms.
6. Q8 and Q10 explanations say that only the CIST runs on boundary ports: from the chapter and the root guard text of the optional features guide ("blocked in all MST instances"); the MST guide also notes that "the boundary role is no longer in the final MST standard".

## Chapter remarks (no change made)
- The chapter says MST interoperation with PVST+ needs the IST root to be the CST root; the 17.12 MST guide states it as a load-balancing prerequisite and adds that all VLAN-to-instance mappings must match. Consistent.
- The MST guide's text does not state "place the root inside the MST region" as such: it says boundary ports must forward, which happens when the IST root is also the CST root (the chapter's wording is a fair summary).
- `abort` in MST configuration mode is not on the fetched 17.12 guide; not used.
- The 17.12 STP guide says the short path cost method is the default yet lists 2000 for 10 Gbps and 20000 for 1 Gbps (long-method-like values); the quiz states costs only as "default" with link speeds, and Q10's 8000 compares to 2000 + 2000.
