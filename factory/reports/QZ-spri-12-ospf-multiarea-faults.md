# QZ-spri-12-ospf-multiarea-faults — end-of-chapter quiz, SPRI, chapter 12

Date: 2026-12-23. 10 questions in `content/spri/quizzes/12-ospf-multiarea-faults.yaml`: 1.2.1 (6), 1.2.2 (4). Types: 8 single, 1 multi, 1 dragdrop. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 12-ospf-multiarea-faults` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, d, a, b, d, c, c, b. The right answer is the longest option in 1 of 8.

## Figures recomputed

- 10.10.48.0/24 to 10.10.63.0/24 → 10.10.48.0/20 (48 = 3 x 16), mask 255.255.240.0.
- 10.10.64.0/24 to 10.10.71.0/24 → 10.10.64.0/21, mask 255.255.248.0.
- Summary costs: before, 50 + 10 = 60 (R1) and 30 + 10 = 40 (R2); after the failure, 15 + 10 = 25 and 25 + 10 = 35.
- 10.10.16.0/20 ends at 10.10.31.255; 10.10.16.0/21 ends at 10.10.23.255.

## Pages read

- IOS XR OSPF guide (26.x): LSA types, stub, NSSA, `no-summary`, `range`, `not-advertise`, virtual link. ASR 9000 OSPFv3 command reference: `router-id` and the message `%OSPFv3-4-NORTRID`, `range`.
- RFC 2328 (sections 11.1, 12.4.3 and 16.2) and RFC 3101 (sections 1.3 and 2.7), read as text.

## Doubts

- The highest cost of a summary is attributed to RFC 2328 in the stem of position 9.
- "The ABR sends no default route into an NSSA unless a keyword asks for it" (position 3, explanation of a wrong option) comes from the chapter. The part of the IOS XR guide that was read lists the keyword `default-information-originate` without a separate sentence on the default behavior. The answer doesn't rest on it alone: the default route of R5 is an inter-area route, and an NSSA default would be of type 7.
- Title of the OSPFv3 command reference: the extract didn't show it; it is built like the title of the BGP chapter of the same book. To check.
- Not tested, as asked: discard route of a range on IOS XR, default cost of `area range` on IOS XE.

## Chapter to complete / correct

None is wrong for these objectives. The optional additions of Q-spri-1a (translator of an NSSA, type 3 default with `nssa no-summary`) would help position 6.

## Access and rules

- Every www.cisco.com WebFetch of this quiz was alone in its message. (Two slips happened while chapter 11 was being written: see its report.)
- No refusal. No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
