# QZ-wlsd-15-layer1-survey — quiz report (2026-12-23)

`content/wlsd/quizzes/15-layer1-survey.yaml`: 10 questions, objective 1.3.1, English only, all `draft`. Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3. Check: `npx tsx factory/check-quiz.ts wlsd 15-layer1-survey` → 0 problem, 0 warning. The correct option is the longest in 1 of 6 `single`.

## Rule slips
- **Two www.cisco.com WebFetch calls weren't alone in their message** (shared by the four quizzes of this group): the CleanAir chapter went out with a local command that read other sites with `curl`, and the design guide for large public networks went out with a local `ls`. The other three www.cisco.com fetches (survey guidelines, spectrum analysis, CW9176 guide) were alone. No `curl` on that site, no git command, no sub-agent.

## Sources read
- www.cisco.com (WebFetch extracts, check the wording before quoting): site survey guidelines (116057), CleanAir and Spectrum Analysis chapters (17.18).
- With `curl` and its own User-Agent, no refusal: Oscium (Chanalyzer), Meraki (channel planning), Ekahau (two articles on interferers, background only: `lib/vendors.ts` accepts `/products/` alone on this host).

## Doubts
- Question 3: the extract of the Cisco page describes the waterfall as the signals of a channel over time. The view of the whole band by frequency is what the chapter teaches. No answer depends on the axes.
- Question 5: the ranking uses the duty cycle and the noise limit of -92 dBm (-67 - 25). The effect of a duty cycle of 1 or 2 % on calls isn't on a Cisco page; the other source at 98 % makes the answer clear.
- Question 8: the order isn't on an official page. The stem gives the constraints that force it.
- Question 9: the limit of -92 dBm, the exclusion of radar channels and the list of channels are given in the stem and the exhibit.
- Neighbors: question 9 and `wlsd-1c-forty-mhz-channels-left` (here a choice of width, with a source below the limit); question 6 and `wlsd-1c-noise-limit-for-headsets` (here areas and two services).

## Chapter to complete / correct
None found in `15-layer1-survey`.
