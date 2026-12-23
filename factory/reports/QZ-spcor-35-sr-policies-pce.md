# QZ-spcor-35-sr-policies-pce — end-of-chapter quiz, SPCOR, chapter 35

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/35-sr-policies-pce.yaml`: 3.3.3 (01, 03, 05, 06, 08, 10), 3.3.5 (02, 04, 07, 09). Types: 6 single, 2 multi, 1 ordering, 1 dragdrop.

- Check: `npx tsx factory/check-quiz.ts spcor 35-sr-policies-pce` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, d, a, c, d, b. The right answer is the longest option in 1 of 6.

## Calculations to check again

- 08: delays PE1-B-C-PE2 = 7 ms; PE1-B-A-PE2 = 15; PE1-B-A-C-PE2 = 15; PE1-A-PE2 = 16; PE1-A-C-PE2 = 16. IGP: PE1 to B 10; B to C 20 through A against 40; C to PE2 10.
- 10: after the first failure, the path through P3 (18 ms) is the only one without the leased link. After the second, only PE1, P1, PE2 is left.

## Doubts

- 06: "the traffic returns to the IGP path when the policy is down" is the default of RFC 9256; the stem says that nothing is configured for this case.
- 08: the adjacency segment of B in second position. The first segment of the list is reachable from PE1.
- 09: the need for a second PCE "with the same sources and clients" is a design rule. The Cisco page says that another PCE can take control when the headend loses one.
- 10: the behavior follows RFC 9256, sections 2.9, 5.1 and 5.2; the stem names it.

## Chapter to complete / correct

None beyond the additions already listed in Q-spcor-3c and Q-spcor-3d.

## Access and rules

- The two www.cisco.com WebFetch calls of this chapter were alone in their messages (the SR-TE page is long: only its first 100,000 characters were read). No `curl` on that site. RFC texts are in the private scratch folder.
- No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent.
