# QZ-dccor-23-ucs-network-management report

## Result

- File: `content/dccor/quizzes/23-ucs-network-management.yaml`, 10 questions `dccor-qz-23-01` to `-10`, all objective 2.2.3, all `status: draft`, English only.
- Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. Types: single 6 (Q1-Q5, Q8), ordering 1 (Q6), dragdrop 1 (Q7), multi 2 (Q9 choose three, Q10 choose two).
- `npx tsx factory/check-quiz.ts dccor 23-ucs-network-management`: 0 problem(s), 0 warning(s).

## Sources (fetched 2026-12-15, WebFetch and full page text from www.cisco.com)

Cisco UCS Manager Network Management Guide, Release 4.3 (GUI): MAC Pools, VLANs, Network-Related Policies, Quality of Service, Upstream Disjointed Layer-2 Networks, LAN Connectivity, LAN Uplinks Manager. Cisco UCS Manager Network Management Guide Using the CLI, Release 4.3: Quality of Service, Network-Related Policies. The CLI sessions in the Q8 and Q10 exhibits use only commands and prompts from the CLI guide's procedures and examples. They are configuration sessions, not command output.

## Mock-exam overlap

The 9 bank questions for 2.2.3 (dccor-2b-net-*) test: soft-pinning VIF down, the jumbo class MTU, disjoint L2 requirements, renumbering a named VLAN, settings not shared in a redundancy pair, reserved VLAN 4000, a hard-pinned uplink going down, initial templates, and forged transmit for ESXi. The quiz tests other decisions:
- Q1 MAC pool Default assignment order
- Q2 VLAN group exclusion
- Q3 host CoS control
- Q4 a LAN connectivity policy erasing local vNICs
- Q5 binding a vNIC to a template (reboot)
- Q6 CLI order to create a QoS policy
- Q7 which object defines a setting
- Q8 disabling a class: fallback to Best Effort, then an MTU mismatch
- Q9 hard-pinning VLAN mismatch
- Q10 NIC teaming needs link-down and forged-transmit allow

Q9 uses the same disjoint-L2 context as dccor-2b-net-softpin-vif-down. It tests the opposite case (hard pinning: a Warning fault and only one VLAN dropped), and the soft-pinning results are its distractors. Q10 is the reverse of the IMM question dccor-2c-uplink-fail-warning (objective 2.3.1, which picks Warning). Here the UCS Manager answer is link-down, combined with MAC security.

## Cisco self-contradictions (no correct answer depends on them)

1. **Fallback when a system class is disabled.** The CLI guide says the system class configured with CoS 0 is used, or Best Effort if no class has CoS 0. The GUI guide says the policies default to Best Effort or, *if the disabled class* has CoS 0, to the CoS 0 class. Chapter 23 (exam trap in the QoS section) follows the CLI wording. Q8 is built so that both readings give Best Effort: no class has CoS 0, and the disabled Gold class has CoS 4. **For FIX-dccor-course:** reword the chapter trap so it does not assert either version.
2. **MAC Registration Mode.** The GUI guide recommends All VLANs when a trunking driver runs on the host *in promiscuous mode*. The CLI guide recommends All Host Vlans when the VLANs use trunking but are *not* running in promiscuous mode. Chapter 23 follows the GUI. In Q10 this mode is only a distractor, and its explanation says only what the setting does, which both guides agree on. **For FIX-dccor-course:** check the chapter's network control policy table.
3. **Where the vNIC MTU is set.** The CLI QoS chapter says "The vNIC MTU is configured through the adapter policy", while the GUI vNIC template has an MTU field (1500-9000), which the chapter teaches. Q8 gives the template MTU as a fact of the stem. No answer depends on where the MTU is configured.

## Other notes

- The chapter writes "Host control full / none", and the CLI keyword is `set host-cos-control {full | none}` (used in Q3). The chapter could add the keyword.
- The CLI guide's QoS policy example uses the prompt `Switch-A` instead of `UCS-A`. Q6 lists commands without prompts.
- The chapter's LACP policy timers (rate-fast/rate-normal) and VLAN port count figures were not re-checked and are not used.
- The QoS chapter's sentence that the subordinate fabric interconnect reboots on a QoS system class change is in the 6300 Series section only. It is not used.
