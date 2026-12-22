# QZ-enauto-44-model-driven-telemetry — quiz report (2026-12-22)

10 questions in `content/enauto/quizzes/44-model-driven-telemetry.yaml`, all on 4.5.1 (the only objective of the chapter): 6 single (01–04, 08, 10), 2 multi (05, 09), 1 dragdrop (06), 1 ordering (07). `check-quiz.ts enauto 44-model-driven-telemetry`: 0 problem(s), 0 warning(s).

## Sources

The four cited pages (17.18.x telemetry, NETCONF and RESTCONF chapters; tech note 217427) were read with WebFetch, which summarizes; quotes weren't compared with the original pages. www.cisco.com refuses a direct download. Nothing was run on a device.

## Points avoided

- `mdt-receivers` in a payload (deprecated, disabled by default from 17.18.1): 07 says only "the subscription and its receiver"; 10 shows only elements of `base`.
- Exact JSON of a RESTCONF body, `PUT` or `DELETE` on the subscriptions, dampening (doubts 1 to 3 of C-enauto-5).

## Unverified facts

- 06: the counts assume that updates leave exactly on time (stated in the stem). The guide says that the first update can be delayed on a busy device. The question counts sending times, not gRPC messages.
- 08: the state `Resolving` is a premise of the stem. The guide links it to the receiver, the network configuration and the interface state, and says that the default VRF is used if none is given; it has no example of a missing `source-vrf`.
- 10: the tree is shortened, and the on-change support of the leaves under `interface` is a premise. The guide has no example with `Cisco-IOS-XE-interfaces-oper`; the names come from questions already in the bank. The YANG file wasn't read.
- 05: the effect of `no netconf-yang` on running subscriptions is deduced from the prerequisite, not quoted.
- 07: `cisco-ia:save-config` is documented in the NETCONF chapter; its use with RESTCONF comes from chapter 23.

## Chapter 44: points to check (not edited; no answer depends on them)

- The corrections on `mdt-receivers` and `no-synch-on-start-v2` listed in FIX-enauto-bank-operations are still to be made.
- The 17.18.x guide uses two containers with the module `Cisco-IOS-XE-mdt-oper-v2`: `mdt-oper-data` in the subscription samples, as the chapter does, and `mdt-oper-v2-data` for named receivers and in the FQDN examples. The URI of the last section should be compared with the YANG file. The quiz names only the module.
- "Only one receiver per subscription is used" could add that the second one connects only if the first is deleted.

## Mock-exam questions

The 23 questions of 4.5.1 were read; no error noticed. Closest pairs, with different decisions: 05 and `netconf-remove-one` (method by type of subscription), 08 and `dd-receiver-symptoms` (dial-in works, dial-out needs the VRF), 09 and `tool-is-not-collector` (what remains after an unsaved change), 10 and `child-list-not-followed` / `netconf-on-change` (redesign with two policies).
