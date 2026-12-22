# QZ-enauto-11-yang-models-netconf-restconf — quiz report (2026-12-22)

10 questions: 1.1.1 ×3 (01, 04, 10), 1.2.1 ×4 (03, 06, 07, 08), 1.5.1 ×3 (02, 05, 09). Types: single 6, dragdrop 2, multi 1, ordering 1.

## Checked by running

- The modules `example-probe`, `example-port` and `example-tunnel` are fictional, written for this quiz. Their trees are the output of pyang 2.7.1 (PyPI package; the GitHub repository was not used).
- Question 09: the five entries were validated with `yangson` against the module without the feature `voice` and with the four interfaces of the stem; the four errors and the accepted entry match the key.
- Question 10: the four entries were validated with `yangson` against the published module and each deviation module (named E1/E2 in the quiz); all are valid as published, and only the key passes on both devices.

## Sources

RFC 6241, 7950, 8040, 8340: passages read in the full text. The NETCONF and RESTCONF pages of the IOS XE 17.18.x guide, the `openconfig-interfaces` schema page (partly) and the Catalyst white paper were read with WebFetch, which summarizes. RFC 8343 was downloaded, not reread: it is cited for the interface list, already verified for the chapter.

## Doubts and remarks

- Question 07 follows RFC 8040 on a generic device. It wasn't tested on IOS XE, and the stem says so ("follows RFC 8040").
- Question 08: the refusal to lock a modified candidate is in RFC 6241 (7.5) and in the Cisco guide. Chapter 11 doesn't state it: one sentence in its NETCONF section would help. The chapter does say that a commit takes along what another session left in the candidate, but only in the RESTCONF comparison.
- Question 06 doesn't name the trigger of the rollback (timeout or end of the session): both give the same order.
- Chapter 11 says that a NETCONF user "needs privilege level 15"; reports C-enauto-6 and chapter 26 say that NACM rules can open access to other levels. To align in the correction pass; no question of the quiz depends on it.
- Avoided: YANG Patch, RESTCONF edits during a NETCONF lock, PATCH on a missing resource, unqualified JSON names. The corrections in `FIX-enauto-bank-foundation.md` and `FIX-enauto-bank-device.md`, published while the quiz was written, were read: none affects a question (01 and 07 use only configuration leaves of `ietf-interfaces`, not its operational nodes).
- The bank tests nearby points under 2.2.1 and 2.3.1 (`enauto-2a-nc-candidate-lock-refused`, `enauto-2b-put-drops-siblings`, `enauto-2b-post-loop-conflict`); the decisions differ.
