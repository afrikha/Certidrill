# QZ-spcor-36-ti-lfa-flexible-algorithm — end-of-chapter quiz, SPCOR, chapter 36

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/36-ti-lfa-flexible-algorithm.yaml`: 3.3.4 (01, 03, 06, 09), 3.3.6 (02, 04, 05, 07, 08, 10). Types: 6 single, 2 multi, 1 ordering, 1 dragdrop.

- Check: `npx tsx factory/check-quiz.ts spcor 36-ti-lfa-flexible-algorithm` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, d, a, c, b, d. The right answer is never the longest option.

## Calculations to check again

- 06: ring of six, metric 10. R6 to R3: 30 both ways (shared). R6 to R5: 10; R5 to R3: 20 against 40. R6 to R4: 20 against 40; R4 to R3: 10. R6 to R2: 20 through R1 against 40.
- 08: algorithm 0: A 20, B 30, C 40. 128: C-B 7 ms, B 8, A 10, C-B-A 9. 129: B 30, A-B 35, C 40. 130: C 40. 131: B 8 ms, A 10, A-B 10.
- 09: without the link: P3-P2 30, P4 60, P3 70. Without P2: P4 60, P3 70.
- 10: algorithm 0 takes PE1, P1, PE5 (20). Algorithm 129: 30 through P1 and P2; through P3, 80, only if P3 takes part.

## Doubts

- 05: a transit router needs no prefix segment of its own for the algorithm. This follows from RFC 9350 (the prefix segment is for a destination, the participation is per router); no option proposes this segment, so nothing depends on it.
- 07: the order "routers, then links" isn't asked: the two are in one step.
- 09: on IOS XR, node protection is a preference added to link protection. The stem speaks only of what the backup must avoid.

## Chapter to complete / correct

None beyond the additions already listed in Q-spcor-3d.

## Access and rules

- The two www.cisco.com WebFetch calls of this chapter were alone in their messages. No `curl` on that site. RFC texts are in the private scratch folder.
- No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent.
