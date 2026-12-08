# QZ-encor-21-virtualization-lisp-vxlan — report

File: `content/encor/quizzes/21-virtualization-lisp-vxlan.yaml`, 10 questions, English only, `npx tsx factory/check-quiz.ts encor 21-virtualization-lisp-vxlan` → 0 problem(s), 0 warning(s).

## Layout

| Pos | Objective | Difficulty | Type | Decision tested |
|---|---|---|---|---|
| 1 | 2.1.1 | 1 | single | Hypervisor type decided by where it runs, not by the number of VMs (VirtualBox on Linux vs ESXi) |
| 2 | 2.1.2 | 1 | single | A VM's resources come from the hypervisor: the router VM moves to other supported x86 hardware |
| 3 | 2.3.1 | 2 | single | PETR for LISP-site traffic to non-LISP destinations when the provider's uRPF drops EID sources |
| 4 | 2.3.2 | 2 | single | VTEP in the hypervisor so that the physical network only routes IP |
| 5 | 2.1.3 | 2 | single | VM moved to another host: its VLAN missing from the uplink trunk (`switchport trunk allowed vlan add`) |
| 6 | 2.3.2 | 3 | dragdrop (reuse) | LISP vs VXLAN vs BGP EVPN (GRE, PIM as distractors) |
| 7 | 2.3.1 | 3 | ordering | Proxy ITR resolution and delivery for a non-LISP sender, ETR without proxy reply |
| 8 | 2.3.2 | 3 | multi (2 of 5) | Flood-and-learn underlay needs: multicast routing and a larger MTU |
| 9 | 2.1.3 | 3 | multi (2 of 5) | Which VM flows cross the physical switch: same-host inter-VLAN traffic hairpins through the SVI gateway |
| 10 | 2.3.1 | 3 | single | Stateful firewall drops Map-Replies because the ETR answers the ITR directly (source port 4342) |

Every chapter objective is covered (2.1.1, 2.1.2, 2.1.3 ×2, 2.3.1 ×3, 2.3.2 ×3). Positions 6–10 use dragdrop, ordering and multi.

## Overlap with the mock exam (72 questions on 2.1.x and 2.3.x read)

- Pos 3 (PETR) is the reverse decision of `encor-2b-lisp-pitr` (answer PITR, PETR as a distractor).
- Pos 7 is an ordering like `encor-2b-order-lisp-resolution`, but it starts from a proxy ITR and a non-LISP sender, has no registration step and ends with decapsulation.
- Pos 8 tests the underlay requirements (multicast, MTU without a number), not the 1550-byte arithmetic of `encor-2b-vxlan-underlay-mtu` or the learning of `encor-2b-vxlan-flood-learn`.
- Pos 9 uses the vSwitch fact of `encor-2a-vsw-span-blind`, but the answers are the flows that do cross the switch, and the trap is same-host inter-VLAN hairpinning.

## Sources fetched (2026-12-08)

RFC 6832, RFC 7348, RFC 9300, RFC 9301 (rfc-editor.org); IOS XRv 9000 appendix (hypervisors, VM, vSwitch); Catalyst 8000V overview; Catalyst 9300 17.15 VLAN trunks; Catalyst 9300 17.18 BGP EVPN VXLAN overview; Catalyst 9000 17.9 LISP VXLAN fabric overview.

## Doubts and unverified points

- Pos 5: the replacement behaviour of `switchport trunk allowed vlan <list>` without `add` (used in an explanation) is not spelled out on the fetched 17.15 page, which only gives the syntax `{ word | add | all | except | none | remove }`. It is standard IOS behaviour.
- Pos 10: RFC 9301 gives source port 4342 for Map-Replies. The destination port (the Map-Request's source port) was not quoted from the page, so the question does not rely on it. The stateful-firewall reasoning is general networking, not from a Cisco page.
- Pos 2: no fetched Cisco page states VM isolation (a crash in one VM not affecting the others). The question uses only the Catalyst 8000V overview statements: it runs on any x86 hardware that the virtualization platform supports, its resources are managed by the hypervisor, and VMs can move between servers.
- Chapter 21: no errors found. The chapter cites RFC 9300/9301 for PITR/PETR, but the uRPF reason for a PETR and the PITR advertising EID prefixes come from RFC 6832, which the chapter does not cite (a FIX-course could add it).
