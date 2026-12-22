# QZ-dcaci-13-access-fabric-policies — end-of-chapter quiz, DCACI chapter 13

File: `content/dcaci/quizzes/13-access-fabric-policies.yaml`, 10 questions `dcaci-qz-13-01` to `-10`, English only, all `draft`. Objectives: 1.5.1 = 7, 1.5.2 = 3.
Check (2026-12-22): `npx tsx factory/check-quiz.ts dcaci 13-access-fabric-policies` → 1 quiz file, 0 problem(s), 0 warning(s), run again after the final reread. The JSON exhibit parses; no exhibit has more than 15 lines.

## Layout

| # | Diff. | Type | Obj. | Decision tested |
|---|---|---|---|---|
| 1 | 1 | single | 1.5.2 | Interface policies of the fabric menu apply to leaf-to-spine ports |
| 2 | 1 | single | 1.5.1 | Hypervisor without VMM integration: physical domain, static pool |
| 3 | 2 | multi (2 of 5) | 1.5.2 | What the BGP Route Reflector setting contains |
| 4 | 2 | single | 1.5.1 | Per-port method: change the port, not the read-only profile |
| 5 | 2 | single | 1.5.1 | Aggregation without LACP: Static Channel - Mode On |
| 6 | 3 | ordering (5 of 7) | 1.5.1 | First vPC on a new pair of leafs |
| 7 | 3 | dragdrop (reuse) | 1.5.1 | Policy group decision for five devices |
| 8 | 3 | multi (3 of 6) | 1.5.2 | Another NTP server for one pod, without losing SNMP |
| 9 | 3 | single | 1.5.1 | Wrong interface profile in a switch profile |
| 10 | 3 | multi (3 of 6) | 1.5.1 | Three corrections in a payload: pool DN, domain in the AAEP, LACP mode |

## Mock-exam overlap

The 24 bank questions of 1.5.1 and 1.5.2 were read, and the stems and answers of the other DCACI questions and quizzes on the same objects. Closest ones:

- 3 and `dcaci-3d-rr-*`, `dcaci-qz-33-01`: content of the setting, against its attachment, its placement per pod or the place of the AS number.
- 5 and `dcaci-1b-acc-pxe-suspended-ports`: no LACP at all, against no LACP before the operating system starts.
- 6 and `dcaci-3b-order-static-binding`: vPC on a new pair with an existing AAEP, against a single port with no access policy.
- 7 and `dcaci-1b-acc-reuse-access-group`, `-second-pair`: the type is deduced for five devices; NAS1 alone is close to `-second-pair`.
- 8 and `dcaci-1b-fab-ntp-order`, `dcaci-5a-snmp-policy-pod-group`: separation of two pods, against a first deployment or a missing selection.
- 9 and `dcaci-3b-selector-without-group`: wrong association of a profile, against a selector without a group.
- 10 and `dcaci-1b-acc-lag-type-task`, `-payload-no-aaep`: `lagT` and the AAEP relation are correct here; `link` is a wrong answer.

## Sources

Read with WebFetch on 2026-12-22, which returns extracts, not the raw page: Fundamentals 6.2(x) (provisioning), Layer 2 guide 6.2(x) (access interfaces, physical ports, port channels, vPC), Basic Configuration 6.2(x) (route reflector), ACI Design Guide, tech notes 218029, 218039 and 225710, HyperFlex 4.0 Multi-Pod design, REST API guide 4.0(x) (Layer 2), Layer 3 guide 4.2(x) (REST appendix), Ansible `aci_interface_policy_port_channel`.

## Doubts for the reviewer

1. **Reference titles.** curl gets HTTP 403 from www.cisco.com, so the raw `<title>` could not be compared. The long form used by the bank was kept. For "Physical ports configuration", "Access interfaces" and the NTP tech note, it was built on the same pattern.
2. **Nothing was run on a fabric.** The exhibits are composed tables. The payload of question 10 transposes documented XML to JSON; the DN `uni/l3dom-...` in an AAEP is shown in the REST appendix of the Layer 3 guide 4.2(x), which is not cited.
3. **Question 8.** One pod policy group and one pod selector per pod come from a Cisco validated design for ACI 4.2; no 6.2(x) page with this example was found. The state of the SNMP policy `default` is given in the exhibit, so the answer does not depend on the product default.
4. **Question 2.** The Design Guide says that hosts with static bindings are equivalent to physical hosts and need a physical domain.
5. **Question 9.** The effect on S7 and S8 is deduced from the relations between profiles, selectors and groups.
6. **Question 7.** The Design Guide says that the same vPC policy group on another vPC pair is not the same bundle, but advises against it. All the vPC cases are therefore on the pair that already uses `vPC-FW1`.

## Doubtful points avoided

No answer depends on: the text of F0467 (`invalid-vlan` or `invalid-path`), whether traffic stops with F0467, port tracking with vPC, the default type of the COOP policy, or a fabric AS equal to the external AS (question 3 uses OSPF).

## Chapter and mock exam

No new error found. The correction of the F0467 table and of the last key point, already listed in `FIX-dcaci-bank-infrastructure.md`, is still to be made in the chapter. Possible addition: the per-pod selectors of the pod profile, which the chapter mentions only as "Select the policy group in the pod profile" (question 8 shows them in its exhibit).
