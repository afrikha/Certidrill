# QZ-wlsd-18-post-deployment-survey-metrics — quiz report (2026-12-23)

`content/wlsd/quizzes/18-post-deployment-survey-metrics.yaml`: 10 questions, English only, all `draft`. Objectives: 1.5.1 (5), 1.7.2 (5). Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3. Check: `npx tsx factory/check-quiz.ts wlsd 18-post-deployment-survey-metrics` → 0 problem, 0 warning. The correct option is the longest in none of the 6 `single`.

## Rule slips
- **Two www.cisco.com WebFetch calls weren't alone in their message** (same two for the four quizzes of this group, details in `QZ-wlsd-15-layer1-survey.md`): the CleanAir chapter and the design guide for large public networks. No `curl` on that site, no git command, no sub-agent.

## Sources read
- www.cisco.com (WebFetch extracts): site survey guidelines (116057); design guide for large public networks (first 100,000 characters, background only, not cited).
- With `curl` and its own User-Agent, no refusal: Meraki (channel planning), Hamina (heat maps, site surveys).

## Figures (invented, recomputed)
- Question 4: 40 % of 255 = 102, so 101 at most (39.6 %); 39 = 15 %, 128 = 50 %, 153 = 60 %.
- Question 9: path loss 23 + 62 = 85 dB; uplink 10 - 85 = -75 dBm; with 10 dBm at the access point, downlink -75 dBm too.

## Doubts
- All the thresholds (40 %, 10 % of retries, -67 and -70 dBm, 25 dB) are requirements of the customer, written in the stems.
- Question 3: no page read describes the history of a controller hour by hour. The option says "utilization history of the access points"; the sources only say that access points report the utilization in their beacons.
- Question 8: "installation first" and "one change at a time" aren't on an official page (doubt of C-wlsd-3). The four rules of the stem force the order.
- Question 10: the cause in the lounge (shared airtime) rests on the facts of the stem: same channel, access points that hear each other, no other change.
- Neighbors: question 9 and `wlsd-1c-callers-lose-their-words` (here the repair, there the limit of the validation); question 4 and `wlsd-1d-met-load-value-of-four-aps` (same scale, here the limit value); question 7 and `wlsd-1c-dd-need-to-survey` (here the proof of a contract point).

## Chapter to complete / correct
None found in `18-post-deployment-survey-metrics`.
