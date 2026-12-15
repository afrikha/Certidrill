# QZ-dccor-31-fc-fabric-vsan-port-channels — end-of-chapter quiz, DCCOR chapter 31

File: `content/dccor/quizzes/31-fc-fabric-vsan-port-channels.yaml`, 10 questions `dccor-qz-31-01` to `-10`, English only, all `draft`.

- Types: single 6 (1–6, 8), multi 2 (7 "Choose two.", 10 "Choose three."), dragdrop 1 (9). Positions 6–10: single, multi, single, dragdrop, multi.
- Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. Objectives: 3.1.1 (5, 8), 3.1.2 (3, 6), 3.1.3 (1, 7), 3.1.6 (4, 10), 3.1.9 (2, 9).
- `npx tsx factory/check-quiz.ts dccor 31-fc-fabric-vsan-port-channels` → 0 problem(s), 0 warning(s).

## Sources fetched (2026-12-15; curl + local text conversion, key facts re-read with WebFetch)

MDS 9000 NX-OS 9.x: System Management "Configuring Domain Parameters"; Fabric "Managing FLOGI, Name Server, FDMI, and RSCN Databases", "Configuring and Managing VSANs"; Interfaces "Configuring Port Channels", "Configuring Trunking", "Configuring Fibre Channel Interfaces", "Configuring Interfaces". Nexus 5000 Troubleshooting Guide "Troubleshooting SAN Switching Issues" (T11 well-known address table, cited by Q1 for FFFFFC/FFFFFD/FFFFFE; an old Nexus page, used only for these standard addresses).

## Exhibits

- Q8 `show fcdomain vsan 10`: layout of the domain parameters page, abridged (Contiguous-allocation, Configured fabric name, Optimize Mode and the interface table removed), values changed.
- Q10 `show interface fc1/13` (TE layout of the trunking page, abridged: hardware, WWN, speed, credit and counter lines removed) and `show fcns database vsan 20` (layout of the name server page). Two separate outputs, each in its own seen layout.

## Contradictions avoided (pipeline notes)

- MDS port channel default mode (On vs Active): no answer depends on it. Q3 states On mode explicitly (`no channel mode active`), Q6 does not depend on the mode.
- Static domain ID and nondisruptive restart: the domain page says both "a disruptive restart is required to apply most configuration changes, including manually assigned domain IDs" and "static can be applied after a disruptive or nondisruptive restart". Q8 keeps the static domain equal to the runtime domain, so only the priority is applied (the page states priority applies on both restart types).
- "Any new switch can become the principal switch when it joins a stable fabric" (domain page): Q5 gives MDS1 priority 1 so that MDS3 (factory 128) cannot take the principal role.

## Doubts and inferences (for review)

- Q5: the subordinate's behaviour combines two sentences of the domain page (principal grants only IDs available in its own allowed list; a preferred switch accepts the assigned ID). Option d (no ID until the same list is configured or distributed) is wrong by inference from Cisco's wording "we recommend" (not a stated requirement).
- Q6: per-VSAN `loadbalancing src-dst-id` as the way to keep a source/destination pair on one port channel member links the VSAN page (per-VSAN attribute) and the port channel page (flow-based vs exchange-based); no page shows both in one example.
- Q7: "moving to another port of the same switch keeps the persistent FCID" rests on "A persistent FC ID assigned to an F port can be moved across interfaces"; it assumes the HBA is an N port (loop devices excluded, as the page says).
- Q10: option e (MDS2 is principal of its one-switch VSAN 20 fabric) is deduced from per-VSAN principal selection; option f relies on the VHBA/PRLI paragraph of the name server page.
- Q1: "FLOGI goes to the F_Port Controller FFFFFE" combines the chapter with the T11 table of the Nexus 5000 guide; no MDS 9.x page states the FLOGI destination address explicitly.

## Chapter remarks

- The chapter's statement that `show port-channel consistency` "explains why a member does not join" goes beyond the guide, which only says it "displays the consistency status"; not used in the quiz.
- The chapter says "With no configured value (default 0), the switch takes the ID the principal gives it"; the guide adds that the switch requests a random ID. Consistent, not used beyond Q5.
