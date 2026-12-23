# QZ-spri-36-igp-route-manipulation — end-of-chapter quiz, SPRI, chapter 36

Date: 2026-12-23. 10 questions in `content/spri/quizzes/36-igp-route-manipulation.yaml`: 3.3.1 (4), 3.3.2 (6). Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 36-igp-route-manipulation` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: d, a, b, c, d, d, c. The right answer is the only longest option in 0 of 7 (it shares the longest length in positions 1, 2 and 10).
- Metrics of position 6 recomputed: 10 + 30 = 40, 50 + 20 = 70; type 2 metrics 20 and 10 unchanged.

## Pages read

- IOS XR IS-IS chapter of the 26.x guide (ASR 9000): metric styles and maximum values, `distribute-list`.
- IS-IS command reference NCS 5000: `propagate level` (leaking from level 2 into level 1 disabled by default, level 1 into level 2 automatic).
- OSPF command reference XR 12000 4.0: `redistribute` (type 2, metric 20, 1 for BGP), `route-policy` under an area (type 3 LSAs).
- OSPF command reference NCS 5500: `distribute-list`.
- Routing policy chapter of the 26.x guide (read for the quizzes 32 to 34). RFC 2328, as text.

## Doubts

- WebFetch returns extracts and short quotations: the sentences were not compared with the full pages.
- The defaults of position 1 were read in an old reference (IOS XR 4.0). The chapter gives the same values.
- Position 8: that a summary on R8 replaces the /32 prefixes in level 2 is shown by the exhibit. The entry `summary-prefix` of the command references couldn't be read, because the pages are cut before it.
- Position 9: the chain of events is worked out from the distances given in the stem and from the rule that a router redistributes the routes of its routing table. No Cisco page read lists these events.
- Position 10: that the LSA stays in the database with `distribute-list in` comes from the sentence "does not affect the OSPF protocol itself". The loop is worked out from the routes in the exhibit, which are composed.
- Not tested, as the notes ask: `route-policy` against `policy` in `propagate`, a tag test at the leaking point on IOS XR, redistribution into IS-IS without a level.

## Chapter to complete / correct

- `36-igp-route-manipulation`, "The set contains one prefix, the /24 itself, and no loopback has this length. `(10.0.0.0/24 eq 32)` repairs it.": the routing policy chapter of the 26.x guide says that the minimum length must be less than 32 for IPv4, while its syntax accepts 0 to 32. To check on another page, or to write the example with another length. Details in the report of quiz 34. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html

## Access and rules

- **One slip, mine, the third of this group of quizzes, although the rule was in my instructions**: the WebFetch of the NCS 5500 OSPF command reference (www.cisco.com) was sent in the same message as a local grep in the RFC copies. The other www.cisco.com fetches of this quiz were alone in their message.
- Two fetches asked for an offset beyond the end of the page and returned nothing. No refusal. No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
