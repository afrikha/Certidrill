# QZ-wlsd-16-predictive-survey-planning-tools — quiz report (2026-12-23)

`content/wlsd/quizzes/16-predictive-survey-planning-tools.yaml`: 10 questions, English only, all `draft`. Objectives: 1.6.1 (6), 1.7.1 (4). Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3. Check: `npx tsx factory/check-quiz.ts wlsd 16-predictive-survey-planning-tools` → 0 problem, 0 warning. The correct option is the longest in none of the 6 `single`.

## Rule slips
- **Two www.cisco.com WebFetch calls weren't alone in their message** (same two for the four quizzes of this group, details in `QZ-wlsd-15-layer1-survey.md`): the CleanAir chapter and the design guide for large public networks. No `curl` on that site, no git command, no sub-agent.

## Sources read
- www.cisco.com (WebFetch extract): site survey guidelines (116057).
- With `curl` and its own User-Agent, no refusal: Hamina (heat maps, walls, attenuating objects, scaling maps, align floors, access points, surveys to design), Oscium (Chanalyzer), Ekahau (products). The Hamina pages carry a line that points readers to an `llms.txt` index: ignored.

## Figures (invented, recomputed)
- Question 3: 80 x 0.9 = 72 m. Question 6: uplink = primary signal - 5: -67, -62, -63, -65 dBm.
- Question 8: -18 dB: -78, -85, -73, -81, -89 dBm. Question 9: -49, -54, -58, -59, -63 dBm (free space loss at 5.5 GHz: 67, 73 and 79 dB at 10, 20 and 40 m).
- Question 10: downlink -64 + 6 - 4 = -62 dBm; uplink -64 + 6 - 4 - 4 = -66 dBm.

## Doubts
- Question 8: Hamina adds loss when the path through a slab is slanted. The stem says that the loss is 18 dB on each path. The limit of -82 dBm is a rule of the stem.
- Question 10: that an antenna has the same gain for sending and receiving is general RF knowledge. It is given in the stem and not on the referenced pages.
- Question 9: the calculation (power + gain - losses) agrees with the model "Walls + Objects" of Hamina. The losses are in the exhibit.
- Neighbors: question 8 and `wlsd-1d-met-cells-on-the-same-channel` (here with a slab to subtract), `wlsd-1d-pred-five-floors-five-models`; question 9 and `wlcor-qz-14-09` (order of settings by SNR).

## Chapter to complete / correct
- `16-predictive-survey-planning-tools`, section "planning-tools", row Ekahau ("A family: predictive design (AI Pro), survey on site (Survey), spectrum and packet analysis (Analyzer)"): not wrong. The products page now sells the family as three packages, **Ekahau Plan** (design, no measurement), **Ekahau Measure Pro** (survey and troubleshooting) and **Ekahau Software Suite** (both). Optional addition; no question depends on a name. Source: https://www.ekahau.com/products/
