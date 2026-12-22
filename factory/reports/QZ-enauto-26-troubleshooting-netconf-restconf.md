# QZ-enauto-26-troubleshooting-netconf-restconf — quiz report (2026-12-22)

10 questions, all 2.6.1. Difficulty 1, 1, 2, 2, 2, then 3 for positions 6 to 10. Types: single 7 (01–05, 07, 08), ordering 1 (06), multi 1 (09, three answers), dragdrop 1 (10). `check-quiz.ts`: 0 problem(s), 0 warning(s).

## Sources

- IOS XE 17.18.x guide (NETCONF, RESTCONF, Model Based AAA) and tech note 200933: fetched with WebFetch, which summarizes; the exact wording was checked in full-text copies of the same pages already in the scratch folder.
- RFC 6241, 7951, 8040, 8340, 8341, 8343: downloaded; the passages used in 8040 (4.4.1, 4.6, 7), 8341 (3.2.4, 3.4.4, 3.4.5) and 8340 (`ro`) were read.
- `Cisco-IOS-XE-interfaces-oper` 17.18.1 (question 05): tree produced with pyang from a copy already in the scratch folder; the excerpt is shortened.

## Checked by running

- Question 10: the three entries (`Loopback40`, `Loopback41`, and `Loopback10` with `ietf-ip:ipv4`) convert with `json2xml` against the IETF modules. With `ipv4` not qualified, the tool rejects the node. Nothing was sent to a device.

## Doubts

- No question was tested on IOS XE. 08 and 10 follow the RFCs, and their stems say so. The IOS XE guide refers to RFC 6536, which RFC 8341 replaces.
- 10: the status codes are given in the stem (404 for the `PATCH` on a missing entry, for example), because Cisco doesn't document them. The key depends on the requests, not on the codes.
- 03 and 05: the errors returned by IOS XE (edit of `running` with the candidate enabled, write to a state node) aren't documented, so the stems only say that the request is refused.
- 07: the guide says that the privilege level comes from the servers of `aaa authorization exec default` and that the default level is 1. The exact case (RADIUS answers without a level, then `access-denied`) is deduced from these two rules and from the initial NACM configuration. Chapter 26 teaches it.
- 09: the tech note shows `in-use`, `config-locked` and session ID 0, and separately the synchronization messages. The link between them is the reading of chapter 26. The log lines are abridged from the formats of the tech note, not captured.
- 06: the need to wait for `SYNC_COMPLETE` before the read follows the chapter and the tech note; Cisco gives no delay.

Avoided: `hostkey_verify` with the `iosxe` handler, YANG Patch, unqualified top-level names, nginx at boot, the reason why `nginx` runs, access of privilege levels other than 15 without a NACM rule.

## Chapter 26, for the course task

- **`service-state`, nginx**: already reported in `FIX-enauto-bank-device.md`. The RESTCONF page says both that nginx runs when the device boots with its startup configuration and that it is up because of the HTTP configuration; the correction proposed there agrees with the second sentence.
- **`namespace-model`**: "Compare with `m.server_capabilities`" and the code that searches the `hello` are not enough for Cisco modules. Since 17.10.1 they are in YANG 1.1 and are announced through `ietf-yang-library`, not in the `hello` (NETCONF page; chapters 11 and 22 say it). A module missing from `server_capabilities` can therefore be supported. The code of the chapter works for `ietf-interfaces`.
- **`namespace-model` or `access-problems`**: add a cause of the empty `<data/>`: NACM silently omits the nodes that the user can't read (RFC 8341, 3.2.4). The tech note adds another one: a request for a model that the device doesn't have. Question 08 tests the first cause; its exhibits give the information needed.

## Mock-exam questions

No error found in the stems and keys of the 24 bank questions of 2.6.1. Closest pairs, with different decisions: 02 and `ts-process-list` (one process stopped; all stopped), 04 and `ts-restconf-locked` / `1a-lock-kill-session` (CLI command to release; reading of the outputs, NETCONF operation), 07 and `ts-aaa-exec-authorization` (level not returned by RADIUS; list missing), 08 and `ts-empty-data-namespace` (access rule; wrong namespace), 10 and `ts-dd-http-status` (faults read in the requests; meaning of the codes).
