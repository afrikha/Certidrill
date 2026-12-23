# QZ-wlsd-13-access-points-antennas-for-a-place — quiz report (2026-12-23)

`content/wlsd/quizzes/13-access-points-antennas-for-a-place.yaml`: 10 questions on 1.1.3. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 1 of the 7 `single`; positions b, d, a, c, c, c, d. Every calculation was done again (EIRP of 05, widths and levels of 08, five levels of 09).

## Sources read

- www.cisco.com with WebFetch (extracts): RF reference guide (characters 0 to 100,000), CW9174 deployment guide, large public networks guide (0 to 100,000), AFC FAQ.
- documentation.meraki.com, full text with curl: high density, antenna FAQ, outdoor access points, AFC.

## Choices

- Heights are clear cases only (12, 13 and 14 m). Nothing between 3 and 8 m, and no comparison between a patch above an aisle and a patch at its end.
- Limits, gains, path losses, clients per radio and beam formula are in the stem or the exhibit.

## Doubts

1. 10: the approval of integrated patch models in 6 GHz in Germany wasn't checked for a real model. The stem says that all the models are approved in both countries. "Germany doesn't offer standard power" follows R-cisco-35 and the chapter.
2. 04: rests on the CW9174 guide (standard power only, United States and Canada). Read it again before publishing.
3. 06: the ceiling model turned by 90 degrees on a wall and the flat beam of a high-gain omnidirectional antenna are the teaching of the chapter. The pages read give the principle (more gain, narrower angle; care with omnidirectional models on a wall), not these two cases in one sentence.
4. 08: the width inside the 3 dB beam is geometry, not a limit of coverage. The stem gives the formula and the two limits.

## Neighbors in the bank

- 08 and `wlsd-1a-sports-hall-patches` (same formula): here two requirements choose the antenna.
- 09 and `wlsd-1a-antenna-kits-uplink`: here the path loss changes, and the transmit power is a trap.
- 10 and `wlsd-1a-spain-external-antennas`: here one design must be valid in two countries without AFC.

## Chapter to complete / correct

- Section `by-height`, table row "3 to 8 m | External omnidirectional antenna with downtilt": already reported by Q-wlsd-1a (Cisco's guide excludes omnidirectional antennas above 6 m, except high-gain outdoor units). Seen again today: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html
- Section `internal-external`, sentence "the CW9174E accepts an omnidirectional antenna or a patch with a beam of 75 by 75 degrees and a gain of 6 dBi": correct for the text of the guide, but its table prints 6.6, 5.7 and 5.7 dBi for the three bands. "About 6 dBi" would cover both. https://www.cisco.com/c/en/us/td/docs/wireless/access_point/technical-reference/cw9174-dg.html

## Access and rules

Each www.cisco.com WebFetch was alone in its message; no curl on that site. No refusal, no git command, no sub-agent, no page saved in the repository. No instruction addressed to an AI on these pages.
