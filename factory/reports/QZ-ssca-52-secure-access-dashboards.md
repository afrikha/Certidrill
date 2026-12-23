# QZ-ssca-52-secure-access-dashboards: end-of-chapter quiz

Quiz `content/ssca/quizzes/52-secure-access-dashboards.yaml`: 10 questions (5.3.1 = 10); 7 single, 2 multi, 1 dragdrop. `npx tsx factory/check-quiz.ts ssca 52-secure-access-dashboards`: 0 problems, 0 warnings. The right answer is the longest option in 2 of the 7 single questions (question 9 has one-digit options, `shuffle: false`).

## Sources (read 2026-12-22, with curl and its own User-Agent)

Secure Access help, `https://securitydocs.cisco.com/docs/csa/olh/<number>.dita`: 118747, 118959, 119335, 119339, 119342, 119375, 119380, 122032, 122091, 122092, 122104, 122369, 152901, 167253, 170143. No page of www.cisco.com was needed for this quiz. No access refused, no instruction addressed to an AI seen.

## Doubts

- Question 4: the page says that App Discovery data is processed once a day. "Activity Search doesn't depend on this processing" is the advice of chapter 52; the pages read give no delay for Activity Search.
- Question 8: the page describes the two entries for a Block rule on a private application. The exhibit shows only documented columns, and the stem gives the result of the download.
- Question 10: the wording of the audit log lines and of the block reason is illustrative.
- Limits and retention periods can change: questions 7 and 9 give them in the exhibit.
- Notes followed: no question depends on Security Insights, on the time zone of exports (corrected by Q-ssca-5b) or on fine distinctions between flow event names.

## Not repeated from the mock exam

The 15 `ssca-5b-` questions on 5.3.1 were read first. Close subjects with another decision: question 3 and `ssca-5b-zta-enrollment-history`; question 6 and `ssca-5b-web-block-firewall-event` and `ssca-5b-event-id-two-sessions`; question 7 and `ssca-5b-report-question-match` (here, the retention decides); question 10 and `ssca-4e-cb-associated-rule` (here, the cause is found with the audit log).

## Chapter to complete / correct

- Chapter 52, section "Analyzing Activity Search", "A file blocked while it was downloaded from a private application may appear on **two** lines, one allowed and one blocked: the access was allowed and the file was refused.": to correct. The page describes a rule with the action Block: the traffic is blocked, one request gives two entries, and the hit counter increases by 2. It doesn't say that the access was allowed (question 8). https://securitydocs.cisco.com/docs/csa/olh/122032.dita
- Chapter 52, section "Correlating with the Events report", "The flow ended before the evaluation was complete": add that the firewall permits the traffic during the evaluation and that Rule Name gives the rule under evaluation (question 6). https://securitydocs.cisco.com/docs/csa/olh/152901.dita
- Chapter 52, section "Analyzing Activity Search", "For a ZTA block, the details give the reason, the closest rule that would have allowed the access and its posture profile (chapter 49).": add the field names Block Reason, Associated Rule and Associated Posture (question 10). https://securitydocs.cisco.com/docs/csa/olh/122369.dita
- Chapter 52, section "Time, retention and export", "Admin Audit Log | Kept without limit": Third-Party Apps is also kept without limit, and Private Resource Discovery and Alert Rules for 30 days. https://securitydocs.cisco.com/docs/csa/olh/122091.dita
