# QZ-dccor-21-ucs-rack-servers — end-of-chapter quiz, DCCOR chapter 21

File: `content/dccor/quizzes/21-ucs-rack-servers.yaml`, 10 questions `dccor-qz-21-01` to `-10`, objective 2.1.1, English only, all `draft`.
Types: single 6 (1-5, 7), dragdrop 1 (6), ordering 1 (8), multi 2 (9 Choose two, 10 Choose three). Difficulty 1,1,2,2,2,3,3,3,3,3.
Check: `npx tsx factory/check-quiz.ts dccor 21-ucs-rack-servers` gives 0 problems, 0 warnings.

## Sources fetched (2026-12-15, cisco.com)
- Cisco IMC GUI Configuration Guide, M7 and later, 6.0: Overview, Configuring Network-Related Settings, Managing Remote Presence, Server Utilities.
- C220 M7 Installation and Service Guide: Installing the Server (F8 utility steps, NIC mode and redundancy rules).
- C-Series Integration with UCS Manager 4.3: overview, Configuring Direct Connect.
- UCS Manager Infrastructure Management Guide 6.0: Equipment Policies (mixed cable speeds).
- Intersight Managed Mode Configuration Guide: About Intersight Managed Mode.

## Overlap with the mock exam
The 46 mock questions of 2.1.1 (dccor-2a) were read first. Decisions chosen here are not tested there: Cisco IMC architecture and interfaces, non-cluster setup, NIC mode + redundancy pair for a dedicated-port-only site, vKVM-mapped vs CIMC-mapped media for a laptop-only ISO, IMM rack-server generations, mode-to-requirement matching, factory reset of a reused standalone server (with a NIC-mode distractor), User Acknowledged integration order, dual-wire limits (VIC only, not on the 6536), and a plan review (port split, mixed cable speeds, BIOS from the service profile). Related mock decisions (mgmt-modes-no-fi, mgmt-conn-ack, rack-discovery-causes, rack-mixed-cable-speed, cimc-managed-mode) are reused only as distractors or as one item of a combined question.

## Doubts and notes for review
- **C220 M7 / C240 M7 and dual-wire.** The integration guide 4.3 server table lists C220 M7 and C240 M7 as "No" for dual-wire management. The chapter does not say this; Q9 therefore uses C220 M6 servers (listed Yes for all three modes). Chapter 21 could add this model limit (FIX-dccor-course).
- **Dual-wire on 6400 FIs.** The guide states only that the 6536 does not support dual-wire and that dual-wire needs a Cisco VIC; the 6400 table has no dual-wire column. Q9 does not make dual-wire on the 6454 a correct answer (its correct options are SingleConnect on DC1 and direct connect on DC2).
- **Shared OCP Extended redundancy.** The C220 M7 install guide says Shared OCP Extended must use active-active only; the chapter says only that it ships with active-active. Q3 uses it in a distractor explanation; the answer rests on "Dedicated requires None", which the chapter states.
- **X-Direct and rack servers.** The IMM page says the UCSX-S9108-100G (X-Direct) does not support rack servers or FEXes in IMM. Chapter 21 lists the S9108 among IMM fabric interconnects for C-Series servers without this restriction: FIX-dccor-course should add it. Not used in the quiz.
- **Q8 order.** The guide's cluster procedure is: configure server ports, cable the VIC (one port per FI), connect power (discovery begins). The acknowledgment step after power-on (User Acknowledged) and the service profile association after discovery are placed from the policy definition and the chapter, not from one numbered Cisco procedure.
- **Q7.** The fix (factory reset of a reused server) rests on the integration guide prerequisite and the chapter's exam tip; the guide does not describe the symptom of a non-default Cisco IMC explicitly.
- **Q6.** "Nexus Dashboard" is a distractor item; the explanation describes it in general terms (operates Nexus and ACI fabrics).
