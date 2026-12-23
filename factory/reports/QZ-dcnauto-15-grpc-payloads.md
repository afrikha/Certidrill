# QZ-dcnauto-15-grpc-payloads — chapter quiz (2026-12-22)

10 questions, objective 1.5.1, English only, all draft: 7 single, 1 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3 for positions 6 to 10. `npx tsx factory/check-quiz.ts dcnauto 15-grpc-payloads`: 0 problem, 0 warning. The correct option is the longest in none of the 7 `single` questions.

## Run here

- pyang 2.7.1 on `Cisco-NX-OS-device` (10.6-1 for the trees, 10.6-4 for the types and defaults) and on `openconfig-interfaces`: the trees of the exhibits are extracts of the real output (lines removed, spacing tightened, typedefs resolved where the title says so).
- A script on the pyang library compared the JSON values with the module 10.6-4: the value of 15-05 has exactly the two wrong types of the answer, option c of 15-09 is the only valid one, and the values of 15-06 (native) and 15-10 are valid.
- The path and the value of 15-03 and 15-10 were built with the classes generated from `gnmi.proto`. Nothing was sent to a switch.

## Read

gNMI specification, path conventions and `gnmi.proto` (openconfig), RFC 7951, RFC 8340, pyang repository, YangModels directory `vendor/cisco/nx/10.6-4`, YANG Suite documentation on pubhub.devnetcloud.com (module set, download of the schemas, gNMI) and on developer.cisco.com (repository, NETCONF). No site refused access. One guessed YANG Suite address returned 404; the index page gave the right one.

## Doubts

- **15-07**: the statuses come from the specification, and the stem says so. NX-OS may return other codes. The specification also says that the status of the complete `SetResponse` should be `Aborted` when one operation of several fails; each request of the question has one operation only, to avoid this case.
- **15-08**: YANG Suite documentation 1.0.0 describes older screens than the current version. The order follows from what each step needs (the download needs the profile and the repository, the set needs the repository, the gNMI page needs the set). The page also requires that the device supports `ietf-netconf-monitoring` for the download; not checked for NX-OS.
- **15-10**: the result of `replace` is deduced from the specification and the defaults of the module, not from a test on NX-OS. The stem says "by the gNMI specification".
- **15-04**: "the module of `N9K-3` may differ" is given as the most likely explanation. No precise leaf or release difference is named.

## Chapter to complete / correct

No error found in `15-grpc-payloads`. Useful additions:

- Section `operation-encoding`, after "A `replace` one level higher, on the `bd-items` container, removes every VLAN that the value does not list.": add that an omitted leaf with a default goes back to it (for example `adminSt` to `up`, `accessVlan` to `vlan-1`), and that `replace` of a list entry with an empty object `{}` is invalid. Source: https://github.com/openconfig/reference/blob/master/rpc/gnmi/gnmi-specification.md
- Section `native-payload`, after "In the third form the list is inside the value, so it becomes a JSON **array**, and each entry carries its key.": add one example with two nested lists, which question 9 uses. Source: https://www.rfc-editor.org/rfc/rfc7951.html
- Section `yang-suite`, step 1: add that a device profile doesn't support gNMI until this is enabled in the profile. Source: https://pubhub.devnetcloud.com/media/yang-suite/docs/user/yangsuite-gnmi/index.html
- Section `send-and-diagnose`, before "One wrong update cancels the whole request": add that the status of the complete request should then be `Aborted`. Source: the gNMI specification, section 3.4.7.
