# QZ-dccor-16-aci-fabric-access-policies — end-of-chapter quiz, DCCOR chapter 16

File: `content/dccor/quizzes/16-aci-fabric-access-policies.yaml`. It has 10 questions, `dccor-qz-16-01` to `-10`. They are in English only and all have `status: draft`.

- Objectives: 1.4.1 is tested by Q1, Q3, Q6 and Q8. 1.4.2 is tested by Q2, Q4, Q5, Q7, Q9 and Q10.
- Types: 6 single, 2 multi (Q8 "Choose two.", Q10 "Choose three."), 1 ordering (Q6), 1 dragdrop (Q7). There is no scoring NOTE.
- Difficulty: 1, 1, 2, 2, 2, then 3 for positions 6 to 10.
- Check: `npx tsx factory/check-quiz.ts dccor 16-aci-fabric-access-policies` gives 0 problem(s) and 0 warning(s), before and after the reread. `npm run content:validate -- --cert dccor` reports nothing for this file.

## Sources (downloaded from www.cisco.com on 2026-12-15 and read as text)

- Cisco APIC Getting Started Guide 6.2(x), "Local serial connection for basic configuration". It covers the Cluster Bringup GUI: cluster sizes, GiPo /15, pod 0 for remote APICs, pod range 1 to 128, infra VLAN 0 to 4093, the Next button and Select Workflow from 6.1(3).
- Cisco APIC Getting Started Guide 6.2(x), "Switch discovery with the APIC". It covers Create Fabric Node Member, the Undiscovered and Discovered statuses, and the rule that the infrastructure range must not overlap in-band or out-of-band addresses.
- The 6.1(x) versions of both pages say the same things.
- Cisco APIC Layer 2 Networking Configuration Guide 6.2(x):
  - Access interfaces: the multinode selector rule;
  - Virtual port channels in Cisco ACI: the workflow and protection groups;
  - Networking domains;
  - Configure a Physical Domain;
  - Deploy an application EPG through an AEP;
  - Deploy an EPG through an AEP using the GUI: modes and immediacy default;
  - Deploy an EPG on a specific node or port using the GUI.
- The 6.1(x) single-page L2 chapters were also read: Access Interfaces, Networking Domains and EPGs.
- ACI Fundamentals 6.1(x):
  - ACI Policy Model: the AEP does not provision VLANs, and static binding needs a static VLAN pool;
  - Virtual Machine Manager Domains: the definitions of Immediate and On Demand, and static or dynamic blocks;
  - Fabric Provisioning;
  - Networking and Management Connectivity.

## Mock-exam overlap

I read all 18 bank questions for 1.4.1 and 1.4.2 (`dccor-1b-*`). The quiz avoids the decisions they test, which include:

- node ID greater than 100, discovery order, `show discoveryissues`, TEP by DHCP, route reflectors, setrole, standby APICs, cluster contraction;
- which setup values are immutable, one pool per domain, static binding needing a static pool, a VLAN outside the pool, Suspend Individual Port;
- the object-to-role dragdrop, fabric vs access policies, ZMQ and no peer link.

Q10 combines the static-allocation rule with two other faults, inside a multi-fault plan with a different stem and different distractors. Q8 checks values as valid or invalid; it does not ask which values are immutable.

## Doubts and choices

- **Facts beyond the chapter text.** These facts are in the 1.4.2 scope but are not in chapter 16:
  - Q7: a physical domain may also be used for statically mapped port groups of virtualized hosts (L2 guide, Configure a Physical Domain);
  - Q9: the multinode-selector validation failure when migrating to per-port configuration (L2 guide, Access interfaces);
  - Q8 distractors: pod 0 for remotely attached APICs, and the infra VLAN range 0 to 4093.

  Each one is stated on a fetched page.
- **Static port mode names.** The guides are not consistent: the AEP association note says "Trunk, Access (Tagged) or Access (Untagged)", while the AEP tables say "Trunk (Native)" for 802.1p-tagged traffic. Chapter 16 uses "Access (Tagged)". The quiz uses only "Trunk" and "Access (Untagged)", whose meanings are the same on every page.
- **Deployment immediacy definitions.** Immediate and On Demand are defined on the Fundamentals VMM page. The static port and AEP GUI pages use the same field (default On Demand) but do not define it again. Q4 assumes that the definition applies to static ports.
- **vPC protection group (Q10).** No fetched page states what happens to a vPC policy group used on two leaves without an explicit protection group. The answer rests on Cisco's vPC workflow, which has a "Configure the vPC switch pairs" step before "Configure the vPC interfaces", and on the per-port dialog, which requires a vPC leaf switch pair. The stem presents a plan to fix, not an observed symptom.
- **Known contradictions.** The APIC fabric initialization page gives two numbering recommendations and two accounts of automatic role conversion (pipeline note). No question uses them. Q3 relies only on the rule that a node ID cannot be updated after it is assigned and on the Create Fabric Node Member procedure.
- **TEP pool size.** The ambiguous "minimum subnet mask of /19 is recommended" note was not used. Q8 rests only on overlap: 10.0.0.0/16 contains 10.0.128.0/24, and 10.1.0.0/16 overlaps neither 10.0.128.0/24 nor 172.16.20.0/24.
- **Chapter remarks (no edit made).**
  - Chapter 16 names the static port modes "Trunk, Access (Tagged), Access (Untagged)". The current GUI pages also show "Trunk (Native)" (802.1p) and "Access (802.1P)", so the naming is uncertain.
  - Chapter 16 places the physical domain under "Physical and External Domains". The 6.2 "Configure a Physical Domain" page still says "External Access Policies" in its procedure.
  - As Q-dccor-1b already reported, "First Time Setup" and "System > System Settings > BGP Route Reflector" were not checked here.
