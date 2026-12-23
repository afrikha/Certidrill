# QZ-spcor-37-srv6 — end-of-chapter quiz, SPCOR, chapter 37

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/37-srv6.yaml`, all on 3.3.7. Types: 7 single, 1 multi, 1 ordering, 1 dragdrop.

- Check: `npx tsx factory/check-quiz.ts spcor 37-srv6` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, a, d, b, a, c, d. The right answer is the longest option in 1 of 7. 09 has numeric options in ascending order (`shuffle: false`).

## Calculations to check again

- 06: P3 removes 33, then e01a, before it sends the packet to P5.
- 09: (128 - 32) / 16 = 6 identifiers in an address; eight need two; 40 + 8 + 16 = 64.
- 10: the routes of PE7 leave GW1 with 64500:21, and PE4 imports 64500:20 only.

## Doubts

- 06: the page describes the uN (shift and lookup) and the uA (shift and cross-connect) one by one. That P3 executes both before the packet leaves follows from RFC 9800; the result on the link is the same if the router handles them as one combined entry.
- 08: the queue in option f isn't a documented feature; it is a wrong option because P2 ignores segments (stem).
- 10: the two groups of route targets come from the configuration example of the Cisco page. The 30 other routers are there to exclude a change on the PE side.

## Chapter to complete / correct

None beyond the addition already listed in Q-spcor-3d.

## Access and rules

- The two www.cisco.com WebFetch calls of this chapter (the same page, two parts: characters 0 to 100,000 and 200,000 to 300,000) were alone in their messages. No `curl` on that site. RFC texts are in the private scratch folder.
- No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent.
