# QZ-spri-34-prefixes-tags-route-types — end-of-chapter quiz, SPRI, chapter 34

Date: 2026-12-23. 10 questions in `content/spri/quizzes/34-prefixes-tags-route-types.yaml`: 3.2.5 (2), 3.2.6 (2), 3.2.7 (4), 3.2.8 (2). Types: 8 single, 1 multi, 1 dragdrop. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 34-prefixes-tags-route-types` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, b, d, a, c, b, d, a. The right answer is the longest option in 2 of 8, by one to three characters.
- The prefix ranges of position 6 were recomputed with a script.

## Pages read

- IOS XR routing guide 26.x (ASR 9000), chapter on routing policy: prefix sets and invalid entries.
- RPL command reference 5.1 (XR 12000), entries `route-type is`, `prefix-set`, `set tag`, `set metric-type`.
- Tech notes 13750 (access lists and prefix lists on a BGP neighbor), 49111 (route maps with redistribution), 23602 (wildcard masks).
- IOS XE 17.x, IS-IS support for route tags. RFC 2328 (external route tag) and RFC 5130, as text.

## Doubts

- WebFetch returns extracts and short quotations: the sentences were not compared with the full pages. The entry `route-type is` was read in the 5.1 reference only; its values are in the exhibit of position 4 and in the stem of position 9.
- Position 8: the rule of the bits 0 and 1 is on page 23602, but no Cisco page read shows a wildcard with a gap such as 0.0.254.255. Tech note 13750 only says that access lists can select odd and even networks. The answer applies the rule.
- Position 7: "with narrow metrics, there is no place for the tag" comes from RFC 5130 (sub-TLV of the TLVs 135, 235, 236, 237) and from the IOS XE page (`metric-style wide` is required).
- Configurations are composed for the quiz, not captured on a router.

## Chapter to complete / correct

- `eq 32`: the routing policy chapter of the 26.x guide and the 5.1 command reference both say that, for IPv4, the minimum length "must be less than 32", while the syntax of the same guide accepts 0 to 32. The invalid example is `ge 33`, and no example with `ge 32` or `eq 32` was found. `eq` sets the minimum and the maximum, so the sentence would exclude `eq 32`. It is used in `36-igp-route-manipulation`, "`(10.0.0.0/24 eq 32)` repairs it.", and in the mock-exam question `spri-3c-isis-leak-mask-length` (right answer `10.255.0.0/16 eq 32`). To settle on another Cisco page, or to replace by an example that doesn't depend on it. This quiz doesn't use the form. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html
- `34-prefixes-tags-route-types`, table "Tags: a note left for another router": the row on BGP is right for the updates. The tag can still be set on the BGP routes in the local routing table, at `table-policy` (already noted by Q-spri-3b).

## Access and rules

- Every www.cisco.com WebFetch of this quiz was alone in its message. No refusal. No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository (RFC texts are in the private folder).
