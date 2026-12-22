# QZ-enauto-23-python-restconf — report (2026-12-22)

10 questions, all 2.3.1. Difficulty 1, 1, 2, 2, 2, then 3 for positions 6 to 10. Types: single 6, multi 2 (07, 10), dragdrop 1 (08), ordering 1 (09). `check-quiz.ts`: 0 problem, 0 warning.

## Checked by running

The Python code of questions 03, 06, 07 and 10 and the requests of question 08 were run against a small in-memory simulator that I wrote from the rules of RFC 8040. The results agree with the keys. The simulator only repeats those rules: it is not evidence about IOS XE. Question 09 was reasoned, not run. Nothing was sent to a device.

## Sources

- RFC 8040, 5789 and 7951: the passages used in RFC 8040 (4.4 to 4.8, 7, B.3.2) and RFC 5789 (section 2) were read in the text versions; RFC 7951 6.1 with WebFetch.
- The NETCONF and RESTCONF pages of the 17.18.x guide and the Python page were read with WebFetch, which summarizes.
- `Cisco-IOS-XE-interfaces` (key of `Loopback`: `uint32`) and `Cisco-IOS-XE-interfaces-oper` (states, `uint64` counters): 17.18.1 modules already in the scratch folder.

## Doubts

- Status code of a DELETE on a missing resource: chapter 23 treats it as 404. RFC 8040 only requires that the DELETE fail; its table also maps `data-missing` to 409, and the Cisco RESTCONF page gives no code. Questions 03 and 10 therefore state the 404 in the stem. To confirm on a device.
- Question 05: "all or none" for one plain PATCH comes from RFC 5789. The Cisco guide doesn't state it.
- Questions 04 and 10: the 409 `in-use` during a lock comes from RFC 8040, and the stems say that the routers follow it.
- Questions 09 and 10: `save-config` through RESTCONF follows the RFC 8040 rule for RPCs; Cisco shows only the NETCONF form (same doubt as `enauto-2b-save-config`).
- Avoided: YANG Patch, candidate datastore, confirmed commit, `If-Match`/412, unqualified names. `depth` appears only as a wrong option of 07. Question 09 only uses the rule that PATCH never creates its target, not a status code.

## Chapter 23, to make more precise

- **Section `reading`, query parameter table** (precision, not an error): the row gives the range `depth=1` to `65535` and the use "to list what exists under a container", without a value. A reader can conclude that `depth=1` does it. In RFC 8040 (4.8.2 and B.3.2), level 1 is the target itself and the example of `depth=1` returns an empty object; listing the children needs `depth=2`.
- **Section `delete-save`**: `allow=(404,)` deserves a note on the doubt above.

## Mock exam

No error found in the stems and keys of the 25 bank questions of 2.3.1 (explanations not reread). Closest pairs, with different decisions: 05 with `enauto-2b-ensure-loopback` and `enauto-1a-three-patches`; 07 with `enauto-2b-put-drops-siblings`; 09 with `enauto-1b-json-put-rename-key` (there, the new entry is created first; here, the address rule reverses the order).
