# QZ-spcor-28-bgp-advertisement-redistribution — end-of-chapter quiz, SPCOR, chapter 28

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/28-bgp-advertisement-redistribution.yaml`: 2.4.2 (01, 03, 05, 06, 09), 2.4.6 (02, 04, 07, 08, 10). Types: 6 single, 2 multi, 1 ordering, 1 dragdrop.

- Check: `npx tsx factory/check-quiz.ts spcor 28-bgp-advertisement-redistribution` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: d, b, a, c, c, b. The right answer is never the longest option.

## Calculations to check again

- 01: 203.0.113.128/26 = .128 to .191, so .200 matches only the /24 to Null0 and the default route.
- 06: 203.0.113.128/25 = .128 to .255; inside: .128/26, .192/27, .240/28. Outside: .0/27 and .96/27 (.96 to .127).
- 10: with `set origin igp` on PE1: MED 0 and 0, both internal, IGP metric 10 against 40.

## Doubts

- 04 and 09: the default MED (IGP metric; 0 for connected and static), `metric`, and "default-originate doesn't require the presence of the default route" come from the XR 12000 5.1 command reference, an old one. The current references (ASR 9000, NCS 5500) are cut by WebFetch before these commands.
- 08: the stem says that the external OSPF routes are redistributed into BGP and that each router prefers the OSPF route, so no default of IOS XR decides.
- 10: `set origin` at the BGP redistribute attach point was read in the attribute table of the ASR 9000 26.x policy guide.
- 09, t2: the exact moment of the withdrawal of an aggregate isn't described on the pages read; the NCS 5500 reference says that the aggregate is created if a more specific BGP route is available.

## Chapter to complete / correct

None new. Q-spcor-2c and 2d already list the additions for this chapter.

## Access and rules

Each www.cisco.com WebFetch of this chapter was alone in its message; the pages were read as extracts. No `curl` on that site, no refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
