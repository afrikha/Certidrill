# QZ-spri-44-sr-extensions-srgb-srlb — end-of-chapter quiz (2026-12-23)

10 questions in `content/spri/quizzes/44-sr-extensions-srgb-srlb.yaml`: single 7, multi 1, dragdrop 1, ordering 1. Objectives: 4.2.1 (4), 4.2.2 (6). `check-quiz.ts`: 0 problem, 0 warning. The correct answer is strictly the longest option in none of the 7 `single` questions (ties of equal length in 01, 02, 10); positions c, a, b, c, d, a, c.

## Sources read

- IOS XR segment routing guide, ASR 9000 26.x: pages SRGB and SRLB, IS-IS, BGP (first 100,000 of 100,555 characters).
- IOS XE segment routing guide: IS-IS node SID.
- RFC 8660 and RFC 8667 (`curl`).

The fetch tool returned a summary with quotations, not the whole text of the Cisco pages.

## Doubts

1. Question 04: the two lines of `show bgp` are composed with the fields of the guide (`Local Label`, `Label Index`); the value 24017 comes from the chapter. The restart of BGP after the change is in the explanation only.
2. Question 06: the log is shortened as in the chapter. That the labels of LDP cause the failure follows from the stem (labels from 24000 upward).
3. Question 07: "no outgoing label" on IOS XE for an index outside the block of the next router comes from the chapter and RFC 8660 section 2.10; it wasn't found on the IOS XE page read today. The finding about the traffic class is explained by RFC 8667 section 2.1.1.3.
4. Question 08: close to the bank question `spri-4a-sr-ospf-abr-no-php` (same rule, in OSPF). Here the candidate reads the IS-IS flags; the quiz follows RFC 8667.
5. Question 09: the flags P and E are in the stem, because the IOS XR page speaks only of the E flag and of the disabled pop. The labels were recomputed: 16045, 100045, 20045, 0.
6. Question 10: 20000 + 3, 30000 + 10, 40000 + 9. The third label is read first by R6, after R3 has removed the adjacency SID.
7. No question on which prefix wins when two have the same index, nor on the full `global-block` line of IOS XE.

## Chapter to complete / correct

No error found in `44-sr-extensions-srgb-srlb`. The three additions of report Q-spri-4a stay valid (manual adjacency SIDs on point-to-point interfaces only; `peer-node-sid index` from the SRLB; NP flag set by the ABR). Optional addition, section `flags-verification`, after "When P is 0, the E flag is ignored.": a router that propagates a prefix SID between IS-IS levels sets P and clears E, and sets R. Question 08 tests it. Source: https://www.rfc-editor.org/rfc/rfc8667.txt (sections 2.1.1.2 and 2.1.1.3)

## Access and rules

- Every www.cisco.com fetch of this quiz was alone in its message. No `curl` to www.cisco.com.
- No refusal (401, 403, 429). No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
