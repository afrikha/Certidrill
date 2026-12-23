# QZ-spri-113-lfa-ip-fast-reroute — end-of-chapter quiz

Date: 2026-12-23. `content/spri/quizzes/113-lfa-ip-fast-reroute.yaml`, 10 questions, draft, English only.

- Objective: 1.7.6 in all the questions.
- Types: 7 single, 1 ordering, 1 multi, 1 dragdrop. Right answers of the single questions: d b a c b d c; the right option is strictly the longest in none of them (3 ties).
- Check: `npx tsx factory/check-quiz.ts spri 113-lfa-ip-fast-reroute` → 0 problem, 0 warning.
- Shortest paths and the three inequalities of questions 08, 09 and 10 recalculated by script; question 03 by hand.

## Sources read

Cisco (WebFetch, extracts): IOS XR 26.x chapter on IP fast reroute LFA; IOS XE BFD chapter. RFC 5286, 5714, 7490 as text.

## Doubts

- Question 04: "the tunnel uses LDP" is in the IOS XR guide for MPLS traffic only. The stem says that all the routers run LDP. A router that can serve as the endpoint is stated in the stem.
- Question 07: the restrictions are those of the IOS XR page for IS-IS; the stem names both. The interface is protected only if a loop-free neighbor exists, which the table gives.
- Question 08: the meaning of per-link and per-prefix is in the stem, because the current IOS XR page describes per-prefix only.
- No question on the default order of the tiebreakers or on the 50 ms target.

## Chapter to complete / correct

- `113-lfa-ip-fast-reroute`: nothing wrong found.

## Access and rules

No refusal. No instruction addressed to an AI noticed. Each www.cisco.com WebFetch of this chapter was alone in its message.
