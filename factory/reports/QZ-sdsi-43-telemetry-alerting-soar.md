# QZ-sdsi-43-telemetry-alerting-soar — end-of-chapter quiz (2026-12-23)

`content/sdsi/quizzes/43-telemetry-alerting-soar.yaml`: 10 questions (7 single, 2 multi, 1 dragdrop), all on 4.2.3. Check: 0 problem, 0 warning. Single answers: a c d b c b d; the right option is the longest in 2 of 7.

## Sources

Read with curl and searched by keyword: NIST SP 800-92, SP 800-61 Rev. 3; RFC 5425, 5470, 5476, 7011; Splunk (risk-based alerting, prompt block); Cisco XDR (task activities). No `www.cisco.com` page was needed. No refusal. No instruction addressed to an AI was seen in the parts read.

## Doubts

- 01, 04: the questions ask what is missing in a situation, never which word defines what.
- 03: the stem gives the sampling rate. "Probably leaves no record" is arithmetic, not a quotation.
- 06: Splunk advises against unauthenticated prompts for sensitive actions; the behavior of the link is in the stem.
- 07, second target: the separate network comes from the chapter and from SP 800-92 (separate logging network), not from the two references of the question.
- 08: volumes and storage are invented; totals recomputed (28.6, 51.6, 31.1 and 39.6 TB).
- 09: the behavior of the platform (no step left, end) is in the stem. The syntax is invented and readable without a product.
- 10: scores are invented. Related question with another decision: `sdsi-3a-risk-sum-window` (which entity meets a given rule); here, the rule must be chosen.

## Chapter to complete / correct

- Chapter 43, no sentence found wrong. The points of `Q-sdsi-4b.md` stay open.
- To complete, chapter 43, playbook extract, after "Two lines matter most: what happens without an answer, and what happens with an unknown device.": say that an alert which meets no condition must also reach a person. Source for manual handling beside automation: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
- To complete, chapter 43, "**Combine signals** before alerting": the period of the sum must cover the time between the stages of an attack. Source: https://help.splunk.com/en/splunk-enterprise-security-8/user-guide/8.0/mission-control/analyze-risk-with-risk-based-alerting-in-splunk-enterprise-security
