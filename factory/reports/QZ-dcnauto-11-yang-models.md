# QZ-dcnauto-11-yang-models — quiz report (2026-12-22)

10 questions, `dcnauto-qz-11-01` to `-10`, objective 1.1.1. Types: single 5, multi 3, dragdrop 1, ordering 1 (positions 6–10: dragdrop, multi, ordering, single, multi). `check-quiz.ts`: 0 problem, 0 warning.

## Checked by running

- pyang 2.7.1 on the modules published for NX-OS 10.5(3) and 10.6(4) (`YangModels/yang`, `vendor/cisco/nx`): trees of `System/ipv4-items`, `System/intf-items/svi-items`, `openconfig-interfaces` with its deviations, `openconfig-acl`. The extracts of question 9 are real (column spacing and type prefixes shortened); the revisions come from the two `netconf-capabilities.xml` files.
- Question 10: the entry was checked with yangson 1.7.9 against the 10.6(4) modules and the interface deviations. The corrected entry is valid, and each of the three errors alone makes it invalid. For this check, the prefix `ianaift:` in the `when` conditions of a copy of `openconfig-if-ethernet` was replaced by the module name, because the tool compares it as text.
- Nothing was sent to a switch.

## Doubts

- Questions 3 and 8: the guide gives the DME-to-YANG rule; the relative names `svi-[…]`, `dom-…` and `if-[…]` come from the definition files of the `CiscoDevNet/nxos` provider, because developer.cisco.com doesn't answer its NX-API REST pages. The DN in the exhibit of question 8 was composed from them.
- Question 9: Cisco says that a release supports one version of the models. That a request with an unknown node is refused is the general YANG and NETCONF rule; the error text isn't given.
- `hold-time` avoided: in `openconfig-interfaces` 10.6(4), this container has a `when` condition on leaves of `penalty-based-aied` that Cisco's deviation module marks `not-supported`. Read strictly, the condition is never true. What the switch does isn't known.
- RFC 7950 was read in three parts (sections 5.6.5 and 7.20.3 included).

## Chapter to complete / correct

- `11-yang-models`, section `deviations`, "Load it with the public module to see the tree that the switch really offers" and its `hold-time` example: the output is correct, but `hold-time` is the container with the `when` condition described above, which `pyang -f tree` doesn't print. Consider the leaf `state/counters/last-clear` as example. Source: https://github.com/YangModels/yang/tree/main/vendor/cisco/nx/10.6-4
- Same section, "Before an upgrade, compare the two directories: paths can be added, change type or disappear.": add the real example `tcp-flags`, replaced by `explicit-tcp-flags` (with `detail-mode`) in `openconfig-acl` from 10.6(3)F. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-yang.html
- Mock-exam questions of 1.1.1: nothing to correct.
