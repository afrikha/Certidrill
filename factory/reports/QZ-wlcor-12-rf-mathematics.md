# QZ-wlcor-12-rf-mathematics — quiz report (2026-12-23)

`content/wlcor/quizzes/12-rf-mathematics.yaml`: 10 questions, objective 1.3.1. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The correct answer is never strictly the longest option of a `single`; positions b, d, a, c, b, c, d. Link budgets (10) and densities (09) recomputed with a script; the shorter sums were done by hand.

## Sources

www.cisco.com with WebFetch (extracts): RF Power Values (23231), RF reference guide (characters 0 to 100,000), Wi-Fi 6E white paper.

## Doubts

1. The page 23231 rounds the gain of a dipole to 2.2 dBi, the RF guide gives 2.14. Question 03 gives 2.14 in the stem.
2. 04 and 09: the white paper gives 3 dB more of total power for each doubling of the width at constant density, and the totals 18, 21, 24 and 27 dBm for 5 dBm/MHz. The formula itself isn't in the extracts read; 09 gives the values of 10 x log10(width). Both limits are project rules, not legal limits.
3. No stem mentions streams or beamforming, so Meraki's fourth term of the EIRP doesn't matter.
4. 08 (error seen in both directions): general consequence of the link budget, no page states the diagnosis word for word.

## Access

No refusal, no instruction addressed to an AI, no git, no sub-agent. The three www.cisco.com pages were each fetched alone.

## Chapter to complete / correct

None found in chapter 12.
