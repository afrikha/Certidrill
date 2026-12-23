# QZ-spri-33-sets-hierarchical-policies — end-of-chapter quiz, SPRI, chapter 33

Date: 2026-12-23. 10 questions in `content/spri/quizzes/33-sets-hierarchical-policies.yaml`: 3.2.4 (3), 3.2.10 (7). Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 33-sets-hierarchical-policies` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: a, c, b, d, c, d, b. The right answer is the longest option in 1 of 7.

## Pages read

- IOS XR routing guide 26.x (ASR 9000), chapter on routing policy, both halves: sets, `apply`, parameters, wildcard, conditions with `apply`.
- RPL command reference of the Cisco 8000 series: `show rpl prefix-set … attachpoints`, `references`, `show rpl route-policy … uses`, `states`, `inline`.

## Doubts

- WebFetch returns extracts and short quotations: the sentences were not compared with the full pages.
- Position 10: the guide's table gives `pass` then `done` = true, `done` without `pass` or change = false, `drop` = route refused. Two points are combined from the chapter and from the example of the guide: a child that ends without `pass` or change answers false, and a `drop` that comes after `pass` in a child used as a condition still refuses the route.
- Position 8: R1 "evaluates the received routes again" is given in the stem, so the question doesn't depend on route refresh or soft reconfiguration.
- The policies and the results were composed and worked out by hand from the documented rules, not on a router.

## Chapter to complete / correct

- Nothing wrong found.

## Access and rules

- **One slip, mine, although the rule was in my instructions**: two www.cisco.com WebFetch calls (second half of the ASR 9000 routing policy chapter, and the Cisco 8000 RPL command reference) were sent in the same message. Both answered normally. The other www.cisco.com fetches of this quiz were alone in their message.
- No refusal. No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
