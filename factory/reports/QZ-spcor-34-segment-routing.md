# QZ-spcor-34-segment-routing — end-of-chapter quiz, SPCOR, chapter 34

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/34-segment-routing.yaml`: 3.3.1 (01, 04, 06, 08, 10), 3.3.2 (02, 03, 05, 07, 09). Types: 6 single, 2 multi, 1 ordering, 1 dragdrop.

- Check: `npx tsx factory/check-quiz.ts spcor 34-segment-routing` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, a, d, b, d, c. The right answer is the longest option in 2 of 6.

## Calculations to check again

- 06: 20016 - 18000 (block of P5, the receiver) = 2016, PE2.
- 08: all metrics 10. R1 to R6 costs 30 by three paths; R2 divides its half, so R4-R6 = 25 + 50 = 75 % and R5-R6 = 25 %. R1 to R4 costs 20 by R2 and by R3. R1 to R5 costs 20 by R2, 40 by R3.
- 09: 30009, 16009, 30009, 24610, no label.
- 10: `16006`: R3 swaps for 20006. `16003, 16006`: the same. `16003, 16004`: R3 pops. `16004, 16006` and `16003, 24034, 16006`: R4 receives 16006.

## Doubts

- 03: the two output lines have the format of the extract in the chapter, with other values. The meaning of `N` is in the stem.
- 08: the equal division between next hops is a rule of the stem.
- 10: the stem says that R4 has no entry left for the old labels. The Cisco page only says that a change of the block is disruptive and may need a reload.

## Chapter to complete / correct

None beyond the additions already listed in Q-spcor-3c.

## Access and rules

- Every www.cisco.com WebFetch was alone in its message, except the one of `configure-sr-for-is-is-protocol.html`, sent with a local command on RFC files (one slip). No `curl` on that site. RFC texts downloaded from www.rfc-editor.org into the private scratch folder.
- No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
