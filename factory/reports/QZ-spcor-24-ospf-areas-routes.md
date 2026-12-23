# QZ-spcor-24-ospf-areas-routes — end-of-chapter quiz, SPCOR, chapter 24

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/24-ospf-areas-routes.yaml`: 2.2.2 seven, 2.2.3 three. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spcor 24-ospf-areas-routes` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, d, b, c, a, d, c. The right answer is strictly the longest option in 1 of 7 (position 3).

## Rule slips

**Two.** The WebFetch of tech note 6208-nssa went out with an empty shell command (`true`), and the one of the XR 12000 reference at offset 190000 went out with a local `grep` in RFC texts. Every other www.cisco.com WebFetch of this chapter was alone in its message. No `curl` on that site.

## Figures recomputed

- Position 4: type 2 = 20; type 1 would be 20 + 45 = 65.
- Position 7: 10.10.32.0/20 = 10.10.32.0 to 10.10.47.255, so it contains 10.10.41.9.
- Position 8: at cost 4 from R3 and 300 from R2, type 1 gives 34 against 320.
- Position 10: 10 + 81 = 91 and 25 + 61 = 86; the other options are 10 + 41 = 51 and 25 + 51 = 76.

## Pages read

- www.cisco.com, with WebFetch (extracts): tech notes 6208 (NSSA) and 13703 (areas and virtual links), XR 12000 OSPF reference 4.0 (two parts, old), ASR 9000 OSPF command reference (second part, `max-metric` only).
- RFC 2328 (2.3, 11, 12.4.3, 16.4), RFC 3101 (2.x, 3.1, 3.2).

## Doubts

- The defaults of `redistribute` (metric 20, type 2) and the highest cost of a range on IOS XR were read in the release 4.0 reference only; RFC 2328, section 12.4.3, gives the same rule for the range.
- Position 6: the default route of a totally NSSA comes from "NSSA totally stub areas, which allow only summary default routes" (tech note 6208). The question doesn't ask for its LSA type.
- Position 9: a translated type 5 LSA carries a forwarding address, so R9 doesn't always follow the path to R1. The last event only says that R9 calculates its path.

## Chapter to complete / correct

No sentence found wrong.

## Access

No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
