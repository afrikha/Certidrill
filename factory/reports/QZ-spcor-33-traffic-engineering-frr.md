# QZ-spcor-33-traffic-engineering-frr — end-of-chapter quiz, SPCOR, chapter 33

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/33-traffic-engineering-frr.yaml`. 3.2.1: positions 2, 7. 3.2.2: 1, 3, 6, 8. 3.2.3: 4, 5, 9, 10. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spcor 33-traffic-engineering-frr` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: d, a, b, c, a, b, c. The right answer is never strictly the longest option. It ties in 4 of 7, all of them numbers or paths.

## Pages read

- www.cisco.com, with WebFetch (extracts): ASR 9000 26.x Implementing MPLS Traffic Engineering (first 100,000 of 253,968 characters); IOS XE Fast Reroute Link and Node Protection (first 100,000 of 109,442).
- RFC text, relevant sections: 3209 (2.4.3, 2.5), 3630 (2.5.7, 2.5.8), 4090 (abstract, 3.2), 5286 (abstract).

## Calculations

- Position 3: 20 × 19 = 380.
- Position 7: T1 fails (R2–R4 2, R3–R4 4, for 5). T2 fails (from R2: 2 and 3, for 4). T3 passes by R1–R2–R3–R4 (5, 3, 4, for 3). T4 passes by R1–R3–R4 (9, 8, for 7). T5 fails (from R2: 6 and 3, for 7).
- Position 8: free + 3 = 5, 4.5 and 7 Gb/s; minimum 4.5.
- Position 9: 2.5 + 2 + 4 = 8.5 Gb/s. Wrong options: 4.5 (without T4), 8 (reservations 2 + 3 + 3), 10 (with T3).

## Doubts

- All the exhibits are composed tables of facts, not device outputs.
- Position 8 rests on RFC 3209, section 2.5 (the old and the new reservation aren't counted twice). No Cisco extract read gives a figure for it.
- Position 6: the order of the Path and Resv messages comes from the chapter and RFC 3209. The question doesn't ask which message makes the reservation (doubt of `C-spcor-7.md`).
- Position 5: the explanation doesn't say that an LFA needs no support from the neighbors. RFC 5286 says it in its abstract ("does not require any support from other routers"), which can settle that doubt of `C-spcor-7.md`.
- Position 10: the bank question `spcor-3b-frr-protection-flags` is the nearest one. It reads flags; this one works from the paths of the backup tunnels.
- Not tested: 50 ms, setup priority better than the holding one, SRLG.

## Chapter to complete / correct

None.

## Access and rules

- For this chapter, every www.cisco.com WebFetch was alone in its message. No `curl` on that site. The one slip of this batch is in the report of chapter 32.
- No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
