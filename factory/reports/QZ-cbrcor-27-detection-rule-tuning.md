# QZ-cbrcor-27-detection-rule-tuning: quiz of chapter 27 (objectives 2.15.1, 2.24.1)

10 questions: 6 single, 1 dragdrop (6), 2 multi (7, 10), 1 ordering (8). Difficulty 1, 1, 2, 2, 2, then 3. 2.15.1: questions 1, 4, 5, 8. 2.24.1: 2, 3, 6, 7, 9, 10. Correct letters of the single questions: c, a, b, d, c, b. The correct answer is the longest option in 0 of 6 single questions.
Check: `npx tsx factory/check-quiz.ts cbrcor 27-detection-rule-tuning`: 0 problem(s), 0 warning(s).

## Overlap with the mock exam

The 12 questions `cbrcor-2d-tu-*` and the 14 questions `cbrcor-2f-dr-*` were read. The second batch was written at the same time as this quiz: two quiz questions with the same decision (filter missing from the condition, throttle grouped on too few fields) were replaced, and question 10 was changed. Nearest pairs, with the difference:

- 01 and `2d-tu-pass-one-host`: here the effect of a Trust rule is asked. In the bank it is a wrong option.
- 03 and `2d-si-late-batch`: here the delay is constant (time zone error), not a real late arrival.
- 04 and `3a-ic-phish-aligned-pass`: here the conditions of an exception, not the reading of the headers.
- 05 and `2d-si-technique-choice`, `2d-si-risk-window`: here the risk score is a tuning choice for a noisy rule. No sum is asked.
- 07 and `cbrfir-3a-log-detection-filter` (other exam): here five traffic cases must be predicted.
- 08 and `2d-tu-pass-one-host`, `2d-tu-rules-to-disable`: here the cost of five changes is calculated from past data.
- 09 and `2d-si-late-batch`: the bank asks for the cause, the quiz for the period and the throttle to choose.
- 10 and `2d-tu-shared-source`, `2f-dr-throttle-missing-field`: here two faults hide each other. Counting by account and source, the answer in the bank, fails here because the test is distributed. The empty throttle field only explains why one option is wrong.

## Sources read

- Cisco "Options to Reduce False Positive Intrusions" (117909) and "DMARC Architecture - Identifier Alignment" (213946); RFC 9989 (first half).
- Snort `detection_filter`, `flow` and `README.filters`; Sigma rules, conditions and log sources.
- Splunk ES 8.6: create event-based detections, suppress detections or fields, schedule detections, tune detections, risk-based alerting. Splunk Enterprise: event indexing delay (10.0), time zones (10.4), throttle alerts (9.3).
- Microsoft event 4688. Read but not cited: NIST SP 800-94 (landing page, and part of section 3.2.3 in the text of the PDF).

## Doubts

- All tables, delays, counts and tests are invented. No search or Snort rule was run for this quiz: the results are calculated from the documentation.
- 03: "a constant delay close to 3,600 seconds means a time zone error" is a deduction, as in the chapter. The Splunk page on indexing delay asks to check the time zone, but doesn't give this rule.
- 06: the order of the checks is a synthesis of the chapter, not quoted from a source. The exhibit alone decides each answer.
- 07: the documentation gives `by_src` without saying that all the destinations are added together. The answer reads it literally (one count for each source address).
- 09: the minimum of 62 minutes (greatest delay plus interval) is arithmetic. Splunk recommends index time for late events, so the stem requires the date of the event.
- 10: the effect of a throttle field that is missing is documented for Splunk Enterprise Security, and the stem names Splunk.
- `AGENTS.md`, imported by `CLAUDE.md`, isn't in the repository folder: it could not be read.

## Chapter to complete / correct

No contradiction between the quiz and the chapter. All points are in `27-detection-rule-tuning`.

- Section `late-or-noisy`, sentence "**Next**: search a longer, overlapping window and throttle the duplicates, or search by index time; then repair the forwarder.": add "The window must cover the greatest delay plus the interval between two runs, and the throttle must last longer than the window." Deduced from https://help.splunk.com/en/splunk-enterprise-security-8/administer/8.6/detections/specify-the-time-to-run-detections-in-splunk-enterprise-security (question 9).
- Section `late-or-noisy`, same sentence: add the cost of index time, "it can slow the search and change its logic". Source: same URL.
- Section `late-or-noisy`, row "Silence for every host after the first alert": add "After `stats`, only the counted fields and the fields of `BY` remain, so a throttle on another field fails." The null field is documented at https://help.splunk.com/en/splunk-enterprise-security-8/administer/8.6/detections/create-event-based-detections-in-splunk-enterprise-security (question 10).
- Section `tuning-by-device`, row "SIEM", "a contribution to a risk score": add one sentence, "Each match adds a score to the entity, and one alert is raised when the total exceeds a limit." Source: https://help.splunk.com/en/splunk-enterprise-security-8/user-guide/8.6/mission-control/analyze-risk-with-risk-based-alerting-in-splunk-enterprise-security (question 5).
- Section `tuning-by-device`, row "Email security", "valid only when authentication passes": add "(DMARC: SPF or DKIM passes for a domain aligned with the visible From address)". Source: https://www.rfc-editor.org/rfc/rfc9989.html, which replaced RFC 7489 in May 2026 (question 4).
- Section `snort-thresholds`, sentence "It requires many matches (30 in 60 seconds here) from the same source before the rule generates an event.": the count must be exceeded, so write "more than 30 matches". Source: https://www.snort.org/faq/readme-filters ("a rate which must be exceeded").
