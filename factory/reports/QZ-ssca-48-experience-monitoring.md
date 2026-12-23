# QZ-ssca-48-experience-monitoring — 10 questions, objective 4.6.2, English only

Check: `npx tsx factory/check-quiz.ts ssca 48-experience-monitoring` → 0 problem(s), 0 warning(s).

- Types: single 6, multi 2, dragdrop 1, ordering 1. Exhibits: 3 questions. The correct option is the longest in 2 of the 6 `single`; positions c, a, d, b, a, c.
- `shuffle: false` on question 10 (proposals 1 to 6 of the exhibit).

## Sources (read 2026-12-22)

- Secure Access help, full text read with curl, `https://securitydocs.cisco.com/docs/csa/olh/<number>.dita`: 119148, 119169, 119153, 119156, 119179, 169348, 169360 (onboarding, account groups, registration); 119196, 119197, 119199, 169710, 119195, 119198, 119177, 170374 (views and score); 119147, 119166, 119159, 119160, 119155, 119165, 119163, 121852, 121849, 121850, 121846, 121853 (tests).
- No access refused. No instruction addressed to an AI seen.

## Doubts

- Question 2: the Secure Access help says that the agent is included with Secure Client, ThousandEyes says that it isn't installed by default. The stem says that the module is installed.
- Question 5: the page says to turn off the interval globally and for the specific test. The option speaks of the tested resource only.
- Questions 6 and 9: the limits are the documented values and are given in the exhibit or in the stem. The reading of the measures is method; each conclusion rests on the exhibit.
- Question 7: the page lists the login account group among the prerequisites, before the wizard. The step on the collaboration application isn't in the list.
- Question 8: the behavior of automatic registration is given in the stem, because the chapter doesn't teach it.

## Close pairs to compare

- Question 7 with `ssca-4d-wrong-login-account-group` and `ssca-4d-onboarding-prerequisites`: here the order of the whole onboarding.
- Question 8 with `ssca-4d-back-to-default-account-group`: opposite change.
- Question 10, proposals 1 and 4, with `ssca-4d-measurement-need-match`.

## Chapter to complete / correct

- Chapter 48, "**Registration.** An agent registers automatically once its endpoint connects to Secure Access": add that automatic registration uses the default account group, and that each account group has its own script for manual registration. https://securitydocs.cisco.com/docs/csa/olh/119153.dita
- Chapter 48, table of thresholds, row "Application, network measures": add the dynamic test, whose limits differ (latency 300 ms, jitter 50 ms). https://securitydocs.cisco.com/docs/csa/olh/169710.dita
- Chapter 48, "Cisco also recommends disabling the user authentication interval (chapter 49) for the tested resource": the page says globally and for the specific test. https://securitydocs.cisco.com/docs/csa/olh/121849.dita
- Chapter 48, segments: add the zero trust access segment of the user dashboard, which needs version 5.17 or later of the module according to the page. https://securitydocs.cisco.com/docs/csa/olh/119198.dita
- The other additions are in `factory/reports/Q-ssca-4d.md`.
