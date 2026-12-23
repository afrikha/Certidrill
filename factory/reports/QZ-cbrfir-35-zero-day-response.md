# QZ-cbrfir-35-zero-day-response — 10 questions, objective 3.6.1

Types: 6 single (1 to 5, 10), 1 dragdrop (6), 2 multi (7, 9), 1 ordering (8). Difficulty: 1, 1, 2, 2, 2, then 3. `npx tsx factory/check-quiz.ts cbrfir 35-zero-day-response`: 0 problem(s), 0 warning(s). The correct answer is the longest option in 1 of 6 single questions (question 2, by one character).

## Checks

- Question 4: 20 × 0.2 + 150 × 0.02 + 500 × 0.002 = 4 + 3 + 1 = 8. Wrong value 50 = 670 × 0.074 (simple average of the three scores). FIRST ("Using EPSS") states that the expected number is the sum of the probabilities.
- SP 800-40 Rev. 4 was read as PDF text; the FIRST, CISA, ATT&CK, Splunk and Cisco pages with WebFetch.
- The 19 mock-exam questions of 3.6.1 were read. No decision is reused. Nearest pairs: question 9 / `cbrfir-3c-siem-blind-site` (here the data stops suddenly, there it never arrived) and question 6 / `cbrfir-3c-zd-match-scenarios` (here an action per system, there the name of the NIST scenario).

## Doubts

- Question 5 cites the 7.7 guide: the page tried for the same chapter in the 10.x guide returned 404, and the 10.x overview page contains only titles. That a drop rule creates an event when it matches was not read again on a page.
- Question 3: the search period (first known attack to workaround) is a deduction from the facts in the exhibit. The CISA guidance asks for a compromise analysis but gives no look-back period.
- Question 8: the order comes from the fields of the exhibit, not from a published procedure. The inventory and firewall records are simplified, with invented values.
- Questions 6, 7, 9 and 10: the exhibits are invented summaries, not the output of a product.
- No question depends on a point listed as unsettled in `factory/cisco9-pipeline.md` (no directive deadline, no order between isolation and power off).

## Chapter to complete / correct

Chapter `35-zero-day-response`: no error found. Optional additions:

- Section `exploitation-prediction`, table, "KEV takes precedence: treat as exploited": FIRST says that a recent KEV entry is a strong reason to act whatever the EPSS score, and that this signal weakens with time. Source: https://www.first.org/epss/using-epss.html
- Section `risk-assessment`, "switching the feature or the product off is avoidance": SP 800-40 Rev. 4 also gives "deactivating system functionality" as an example of emergency mitigation (section 3.5.3). One sentence could say that the same action has both names, one for the risk response and one for the scenario. Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-40r4.pdf
- Section `siem-data`, "What AI doesn't do": add that known benign activity, such as the company's own vulnerability scan, must be excluded, and that an analyst can go down to the raw logs to verify an anomaly (used by question 9). Source: https://help.splunk.com/en/splunk-enterprise-security-8/administer/8.5/user-and-entity-behavior-analytics/user-and-entity-behavior-analytics-ueba-overview-in-splunk-enterprise-security

Mock-exam questions of 3.6.1: read, nothing wrong found.
