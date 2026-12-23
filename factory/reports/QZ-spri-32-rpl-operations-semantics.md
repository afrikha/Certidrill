# QZ-spri-32-rpl-operations-semantics — end-of-chapter quiz, SPRI, chapter 32

Date: 2026-12-23. 10 questions in `content/spri/quizzes/32-rpl-operations-semantics.yaml`: 3.2.1 (4), 3.2.2 (6). Types: 7 single, 1 multi, 1 ordering, 1 dragdrop. Difficulty 1, 1, 1, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 32-rpl-operations-semantics` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, d, a, c, b, d, c. The right answer is the longest option in 1 of 7.

## Page read

- IOS XR routing guide 26.x (ASR 9000), chapter on routing policy, both halves (characters 0 to 196,157), as extracts returned by WebFetch: default drop, `pass`, `done`, `drop`, original values, precedence, the two commits for a policy in use, attach points.

## Doubts

- WebFetch returns extracts and short quotations: the sentences were not compared with the full page.
- Position 5: that only the first true branch of an `if … elseif` chain runs is the meaning of the structure in the guide ("a sequence of tests"). The extract doesn't say it in one sentence.
- Position 2: that no action changes the destination comes from the chapter and from the attribute tables of the guide, where `destination` is only matched. No sentence of the guide says "never".
- The results of positions 6 to 10 were worked out by hand from the documented rules, not on a router. The policies are composed for the quiz.

## Chapter to complete / correct

- Nothing wrong found.
- Optional precision in `32-rpl-operations-semantics`, sentence "Remove the reference and commit, then delete the object and commit.": the guide states the two commits for a set or policy that an attached policy uses. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html

## Access and rules

- Every www.cisco.com WebFetch was alone in its message. No refusal. No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
