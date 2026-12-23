# QZ-wlsd-17-pre-deployment-survey — quiz report (2026-12-23)

`content/wlsd/quizzes/17-pre-deployment-survey.yaml`: 10 questions, objective 1.4.1, English only, all `draft`. Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3. Check: `npx tsx factory/check-quiz.ts wlsd 17-pre-deployment-survey` → 0 problem, 0 warning. The correct option is the longest in 1 of 6 `single`.

## Rule slips
- **Two www.cisco.com WebFetch calls weren't alone in their message** (same two for the four quizzes of this group, details in `QZ-wlsd-15-layer1-survey.md`): the CleanAir chapter and the design guide for large public networks. No `curl` on that site, no git command, no sub-agent.

## Sources read
- www.cisco.com (WebFetch extracts): site survey guidelines (116057), CW9176 deployment guide (country code kept from the controller, used in one explanation; not cited).
- With `curl` and its own User-Agent, no refusal: Meraki (site surveys), Hamina (site surveys, AP on a stick, surveys to design, attenuating objects), Ekahau (three articles, background only: `lib/vendors.ts` accepts `/products/` alone on this host).

## Figures (invented, recomputed)
- Question 4: -67 + 7 = -60 dBm. Question 8: uplink = downlink - 5: -60, -64, -67, -70, -72, -75 dBm.
- Question 10: error 5 dB for one row, 10 dB for two; 5 + 5 = 10 dB per row; P3 on the scanner -64 - 4 = -68 dBm.

## Doubts
- Questions 3, 4 and 10: the difference between a survey receiver and a client is reasoning, as said in C-wlsd-2. The stems give the measurements that decide. Meraki's page only asks to survey for the "worst" clients.
- Question 6: the rule on corrected models belongs to the company of the stem, not to Cisco.
- Question 9: the order isn't on one official page; the three rules of the stem force it. The value of -82 dBm comes from Hamina and is written in the action.
- Neighbors: question 8 and `wlsd-1c-largest-distance-in-the-corridor` (here the limit is the uplink); question 7 and `wlsd-1c-survey-set-up-review` (here the consequence of each mistake); question 10 and `wlsd-1c-loss-of-wall-type-b`, chapter 17 "compare" (here with the offset of the scanner).

## Chapter to complete / correct
None found in `17-pre-deployment-survey`.
