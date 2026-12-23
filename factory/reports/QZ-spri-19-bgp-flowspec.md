# QZ-spri-19-bgp-flowspec — end-of-chapter quiz, SPRI, chapter 19

Date: 2026-12-23. 10 questions in `content/spri/quizzes/19-bgp-flowspec.yaml`, all 1.5.10. Types: 8 single, 1 multi, 1 dragdrop. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 19-bgp-flowspec` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: a, c, b, d, c, a, d, b. The right answer is the longest option in 2 of 8.
- Recomputed: 203.0.113.0/28 ends at .15 (position 6); the order of the rules by component type (position 9).

## Pages read

- IOS XR FlowSpec chapter 26.x and IOS XE "BGP Flow Specification Client" (extracts by WebFetch).
- RFC 8955 (sections 4.2.2.4, 4.2.2.10, 5.1, 6, 7, 7.3, 7.4) and RFC 9117 (section 4.1), read as text.

## Doubts

- Validation (positions 3 and 10): the stems name the RFCs, because the IOS XR guide writes that any one of four conditions is enough.
- Position 9: the stem gives the rules that decide (order of RFC 8955, first match only, no action = accept), so the answer depends on no product.
- Position 10: the fact that R5 becomes the originator on R1 applies the RFC definition (originator = source address of the BGP peer, without a route reflector). The direct iBGP session is in the stem.
- Position 5: the withdrawal of the rules with the session is ordinary BGP behavior, taught in the chapter. No Cisco sentence was found for it; graceful restart is excluded in the stem.
- Position 7: the counters and the list of interfaces are read on the IOS XR page; the evidence is described in words, no output is invented.
- Position 8: the VRF configuration is composed. The rule "the VRF that imports the route target" is in RFC 8955 section 7.4 and on the IOS XR page.
- Not tested, as asked: whether `local-install` is required, the terminal bit on IOS XR.

## Chapter to complete / correct

- Nothing wrong.
- Optional addition to `19-bgp-flowspec`, section `match-and-actions`, after the table of the order: with the same type 1 prefix, the next component is compared, so destination + source comes before destination + protocol. This is how an exception is written (position 9). Source: https://www.rfc-editor.org/rfc/rfc8955.txt (section 5.1)

## Access and rules

- Every www.cisco.com WebFetch of this quiz was alone in its message. (Three slips happened while chapters 16 and 17 were being written: see their reports.)
- No refusal. No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
