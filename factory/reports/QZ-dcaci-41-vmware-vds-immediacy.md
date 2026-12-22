# QZ-dcaci-41-vmware-vds-immediacy — end-of-chapter quiz, DCACI chapter 41

File: `content/dcaci/quizzes/41-vmware-vds-immediacy.yaml`, 10 questions `dcaci-qz-41-01` to `-10`, English only, all `draft`.
Check (2026-12-22): `npx tsx factory/check-quiz.ts dcaci 41-vmware-vds-immediacy` → 0 problem(s), 0 warning(s).

## Layout

| # | Diff. | Type | Objective | Decision tested |
|---|---|---|---|---|
| 1 | 1 | single | 4.1.1 | One domain = one VDS, one port group per EPG |
| 2 | 1 | single | 4.2.1 | On Demand: the event of each of the two fields |
| 3 | 2 | single | 4.1.1 | EPG on a Read Only domain: no port group, no fault |
| 4 | 2 | single | 4.1.1 | Deletion of a domain starts on the APIC |
| 5 | 2 | single | 4.2.1 | Pre-provision reaches too many ports: separate AAEP |
| 6 | 3 | ordering | 4.2.1 | Move vmk0 to the VDS: static block, Pre-provision, check, migration |
| 7 | 3 | single | 4.1.1 | VLANs used in a pool shared by two domains (45 × 2 + 8 + 6 = 104) |
| 8 | 3 | dragdrop | 4.2.1 | Number of VLANs on four leaves (47, 10, 35, 0) |
| 9 | 3 | multi (2 of 5) | 4.1.1 | Teaming derived from an unused vPC policy group |
| 10 | 3 | multi (3 of 6) | 4.2.1 | State of two leaves when CDP and LLDP differ on one of them |

## Mock-exam overlap

All the bank questions of 4.1.1 and 4.2.1 were read (51). The closest ones, with the difference:

- 5 and `imm-preprovision-scope`: the bank asks where the VLAN is; the quiz asks how to remove it from some ports without a dependency on LLDP or CDP.
- 7 and `vds-epg-two-domains-vlan`, `vds-static-vlan-in-pool`: the same two rules, here combined in a calculation.
- 8 and `imm-leaf-state-match`, `imm-lldp-loss-effect`, `imm-count-leaves`: here a count over the three resolution values, with an adjacency loss.
- 9 and `vds-blade-teaming-override`: the vSwitch policy is one answer in both, but the cause (unused policy group on the AAEP) is not in the bank.
- 10 and `vds-discovery-protocol-mismatch`: the bank asks for the correction; the quiz asks for the state of each EPG, and the global change of protocol is a wrong answer.

## Sources downloaded on 2026-12-22 (with curl, read in full text for the parts used)

- ACI Virtualization Guide 6.2(x): Virtual Machine Networking; VMware VDS Integration; Managing Uplinks; REST API tasks.
- ACI Design Guide: VMM integration, immediacy, teaming with VMM integration.
- Tech notes 218032 and 214111.

## Not confirmed

- Question 6: the static block, Pre-provision, the port encapsulation and the migration are in the 6.2(x) guide, in this order. The check with `show vlan encap-id` before the migration comes from tech note 218032 and is placed there by logic.
- Question 7: "each domain-to-EPG association deploys a different VLAN ID" is documented. The total is calculated from this rule.
- Question 8 and question 10: the results are deduced from the documented rules of each setting. The exhibits are summaries written for the questions, not device outputs.
- Question 9: the influence of an unused vPC policy group in mode on is documented in the Design Guide, which says that it "may" influence the teaming, then that it causes IP hash. The stem states the result (IP hash), so the answer does not depend on this nuance.
- Question 3: the Read Only behavior is documented. The fault for missing privileges is documented in tech note 218032, without a code.

## Doubtful points avoided

- Changes made in vCenter: the 6.2(x) guide says in one place that the APIC may overwrite them, and in another that it does not try to. Question 9 only says that they are not supported and can be overwritten when the port group is updated.
- CDP and LLDP enabled together on a leaf port: the Design Guide says that both can run, and also that CDP needs LLDP disabled. In question 10, each port has one protocol only.
- Not used: port mirroring, cluster-aware deployment, enhanced LACP with service graphs, fault F606347 (not found in the pages read).

## Chapter 41, points to check (not edited)

- "Teaming": the chapter does not say that a policy group applied to no port can still influence the teaming through the AAEP. A sentence would help for question 9. Source: Design Guide, "Configuring Teaming using the Cisco ACI VMM Integration".
- "Teaming": the option Explicit Failover Order is missing from the table. Same source.
- "Resolution immediacy": the procedure to move vmk0 (static block, Pre-provision, VLAN in the port encapsulation) is not described. Source: 6.2(x) guide, "Guidelines for Migrating a vCenter Hypervisor VMK0 to an ACI Inband VLAN".
- The gaps listed for chapter 41 in `FIX-dcaci-bank-integrations.md` are still open. No answer depends on them.

No error was found in the chapter or in the bank questions of 4.1.1 and 4.2.1 for the points used here.
