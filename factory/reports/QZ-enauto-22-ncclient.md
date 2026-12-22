# QZ-enauto-22-ncclient — quiz report (2026-12-22)

10 questions, all 2.2.1. Types: single 6 (01–05, 07), dragdrop 2 (06, 09), ordering 1 (08), multi 1 (10, three answers). `check-quiz.ts enauto 22-ncclient`: 0 problem(s), 0 warning(s).

## Checked by running

ncclient 0.7.2 (PyPI), without a device:

- 01: `data_ele` is an lxml element, `data_xml` a string, `xml` the whole `rpc-reply`, `ok` a Boolean.
- 03: `err.tag` and `err.info` on a hand-written `lock-denied` error. The layout of the exhibit is simplified (ncclient adds an XML declaration and keeps the line breaks of the device).
- 04: connection to a closed port raises `SSHError` ("Could not open socket"). `AuthenticationError` is not a subclass of `SSHError`.
- Read in the source: the end of the `with` block calls `close_session()` (02); `save_config()` of the `iosxe` handler sends the `cisco-ia` RPC (08, 10).

## Sources

RFC 6241, sections 6.2.5, 7.2, 7.5, 8.3, 8.4 and 8.6 read in the full text. NETCONF page of the IOS XE 17.18.x guide, and manager, operations and transport pages of the ncclient documentation. The value `if-oper-state-no-pass` was read in a 17.18.1 copy of `Cisco-IOS-XE-interfaces-oper` already present in the scratch folder.

## Doubts

- No question was tested on IOS XE. The results of 05, 06, 07, 09 and 10 follow RFC 6241; the stems of 05, 06, 09 and 10 say so. For 07, the Cisco guide confirms that the candidate is shared and that a discard removes the changes of other sessions.
- 05: a content match on a leaf that isn't the list key is standard in RFC 6241; its support by the operational datastore of IOS XE isn't documented.
- 09: the restart of the timer by a new confirmed commit is in RFC 6241 (8.4.1) and in the Cisco guide, but not in the chapter, so the stem gives the rule. The candidate only has to know the default of 600 seconds.
- 04: the ncclient documentation lists `SSHError` without saying when it is raised; the behaviour comes from the test above.
- 08, 10: `save_config()` isn't in the ncclient documentation (source only), as already noted in `FIX-enauto-bank-device.md`.
- The titles of the ncclient pages contain a development version and will change.
- Avoided: `hostkey_verify` with the `iosxe` handler, the error returned when running is edited while the candidate is enabled, the fate of candidate edits when a lock is released, privilege level 15.

## For the course task (chapter 22 not edited)

- Table "What each step protects against", `discard_changes()`: "Your rejected edits stay in the candidate, and the next session cannot lock it". In the function shown, the candidate is locked, and RFC 6241 (8.3.5.2) and the Cisco guide say that outstanding changes are discarded when the lock is released. The sentence is right only for a script that doesn't lock the candidate.
- Optional: add that a new `commit(confirmed=True)` before the deadline restarts the timer (600 seconds if no timeout is given) and doesn't confirm the change.

## Mock-exam questions

No error found in the 2.2.1 questions. Closest pairs, with different decisions: 03 and `nc-in-use-session-zero` (lock refused by a NETCONF session; commit blocked by a CLI lock), 05 and `nc-subtree-content-match` (choice of a filter on a non-key leaf; reply to a filter on the key), 06 and `nc-default-operation-none` (result of mixed operations; choice of the default operation), 08 and `nc-order-candidate-workflow` (safety net, test and save; locks and simple commit), 10 and `nc-cancel-commit` (one of the three corrections uses the same call).
