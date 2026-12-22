# QZ-ensld-51-yang-netconf-restconf — report

File: `content/ensld/quizzes/51-yang-netconf-restconf.yaml`. 10 questions, English only. Objective 5.1.1: 02, 03, 05, 07, 09. Objective 5.2.1: 01, 04, 06, 08, 10 (09 and 10 combine both).
Types: 6 single, 1 dragdrop (06), 1 ordering (08), 2 multi (07 with two answers, 10 with three). Difficulty: 1, 1, 2, 2, 2, then 3 for 06 to 10. Correct letters of the singles: a 1, b 1, c 2, d 2.
`npx tsx factory/check-quiz.ts ensld 51-yang-netconf-restconf`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 23 bank questions on 5.1.1 and 5.2.1 were read in full (`ensld-5a-ym-*`, `ensld-5a-nr-*`). Nearest pairs:

- 04 and `nr-conflict-409`: in the bank the lock is legitimate and the portal waits; here its owner hangs and the session must be ended.
- 05 and `ym-three-cisco-systems`: the bank chooses one family for three systems; here the learner finds which existing payloads survive a renewal.
- 07 and `ym-deviation-neighbor-limit`, `ym-promise-checks`: a limit of 16 neighbors appears in both, but here it is not reached. The decision is whether a deviation touches the payload.
- 08 and `nr-unattended-site`: the bank asks for the confirmed commit; here a confirmed commit fails because it is confirmed before the fault appears.
- 09 and `ym-common-plus-exception`: same split between OpenConfig and native in the correct design. The deciding points are the controller that owns the switches and the protocol.
- 10, element 1: the default timeout is tested against a limit of 8 minutes. The bank question asks for 300 seconds.

## Sources (fetched 2026-12-22, one www.cisco.com call per message, no refusal)

RFC 6241, 6242, 7950 and 8040 with WebFetch. The answers don't cover the whole pages, so the relevant sections of 6241 (7.5, 8.3, 8.4, 8.6, appendix E), 8040 (1.4, 3.4, 3.5) and 7950 (5.6.3, 7.20.3) were read in the text files of rfc-editor.org. Read as WebFetch extracts only: IOS XE 17.18.x NETCONF and RESTCONF chapters, white paper "Catalyst Programmability and Automation" (first 100,000 characters), OpenConfig data models page, Catalyst Center API introduction.

## Doubts

- 03: that OpenConfig is written by a working group of network operators comes from the Cisco white paper. The OpenConfig page read doesn't name the authors.
- 04: how the session is ended depends on the platform (`<kill-session>` in RFC 6241; the IOS XE page also names a CLI command to clear the lock if this fails). The question stays general.
- 07: the deviations are invented. The leaf names (`auth-password`, `passive-mode`, `hold-time`, `peer-as`, `description`, `neighbor-address`) exist in the OpenConfig BGP modules (github.com/openconfig/public, `release/models/bgp`).
- 08 and 10: RFC 6241 (8.4.1) restores the configuration at once if the session of a non-persistent confirmed commit ends. The rollback can therefore come before the 600 seconds. 08 says "at the latest", and the order doesn't change. 10 asks for "always".
- 08: all times are invented. That the running configuration isn't saved before the reload is stated in the exhibit.
- 09: that the next template deployment restores the VLAN of the template comes from the chapter. No Cisco page read says it in these words, and the exact API call for a port VLAN was not checked. The reference only supports the existence and the role of the API.
- 10, element 3: the IOS XE page says that other NETCONF sessions can still read during a lock. For RESTCONF, RFC 8040 only says that write access is refused; reads are deduced from this.

## Mock-exam questions

No error found in the 23 questions read.

## Chapter to complete / correct

Chapter `content/ensld/course/chapters/51-yang-netconf-restconf.en.md`. No wrong sentence found; points to add:

1. After "The device applies the candidate and starts a timer. If the change cut the management path, the confirmation never arrives and the device returns to the previous configuration by itself.": add that the end of the session that issued the commit triggers the return at once, unless the commit is persistent, and that the confirmation must be sent only after the slowest expected effect of the change (question 08; the second part is design judgment). Source: https://www.rfc-editor.org/rfc/rfc6241.html (8.4.1).
2. Table row "A client dies while holding a lock | Lock released when the session ends; other writers wait until then": add that only the session that holds the lock can release it with unlock, and that another session can end it with `<kill-session>` (question 04). Source: https://www.rfc-editor.org/rfc/rfc6241.html (7.5, 7.6).
3. Sentence "A NETCONF lock makes RESTCONF edits fail with a 409 conflict.": add that reads continue during a lock (question 10). Source: https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1718/b-1718-programmability-cg/netconf_protocol.html
4. Sentence "A device that cannot implement a standard node as written declares it in a **deviation**.": add that a deviation matters only if it touches a node or a value that the design sends (question 07), with the forms not-supported, limit and other default. Source: https://www.rfc-editor.org/rfc/rfc7950.html (7.20.3).
