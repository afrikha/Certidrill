# QZ-spcor-27-bgp-attributes-path-selection — end-of-chapter quiz, SPCOR, chapter 27

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/27-bgp-attributes-path-selection.yaml`: 2.4.5 (01, 03, 09), 2.3.1 (02, 05, 07, 08), 2.4.4 (04, 06, 10). Types: 6 single, 2 multi, 1 ordering, 1 dragdrop.

- Check: `npx tsx factory/check-quiz.ts spcor 27-bgp-attributes-path-selection` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, a, a, d, b, c. The right answer is the longest option in 1 of 6.

## Calculations to check again

- 07: today C wins (B eliminates A on MED 10 < 30, then C against B on IGP metric 15 < 40). Without B: A external against C internal. Without C: B. MED of A at 20: no change. Metric of C at 60: B.
- 08: C (local preference), A (length 3), B (origin), D (MED 50 against 20), E (internal). F remains.
- 10: path 4 out (origin), path 1 out (missing MED is the worst), 2 against 3 on the IGP metric. Default settings, or without `missing-as-worst`: path 1.

## Doubts

- 04: the default drop and "a modified route is accepted" come from the ASR 9000 26.x policy guide. The count of 399 is arithmetic on the invented 400.
- 06: the local preferences of AS 64511 and the community 64511:80 are given in the stem; they are an invented provider policy.
- 09: `neighbor ... send-community` on IOS XE was confirmed after the quiz was written, on the page read for chapter 28 (https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/26634-bgp-toc.html). RFC 4271 covers the MED and the local preference.

## Chapter to complete / correct

None beyond the additions already listed in Q-spcor-2b, 2c and 2d.

## Access and rules

- **One slip**: the WebFetch of the tech note 217097 (www.cisco.com) went out in the same message as a shell command (download of RFC texts from www.rfc-editor.org). The other www.cisco.com fetches of this chapter were alone. No `curl` on that site.
- Pages of www.cisco.com were read as extracts. No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
