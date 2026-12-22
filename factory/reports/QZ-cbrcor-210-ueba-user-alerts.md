# QZ-cbrcor-210-ueba-user-alerts

Quiz `content/cbrcor/quizzes/210-ueba-user-alerts.yaml`: 10 questions, `check-quiz` 0 problem, 0 warning. Objectives: 2.20.1 (questions 1, 5, 9, 10), 2.21.1 (2, 3, 4, 6, 7, 8). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. The correct answer is the longest option in 1 of the 6 single questions (question 1).

## Doubts and unverified facts

- All exhibits, scores and limits are invented. The scoring model of question 10 and the two limits of question 9 are defined in the exhibits; they are not those of a product. Splunk documents that excluded findings leave the entity risk score and that an exclusion concerns one detection. The page, as returned by WebFetch, doesn't name the fields on which an exclusion can be based, so the exclusion by source address (question 10) belongs to the invented model.
- Question 7: no source read gives the order "stop the transfer, then preserve the evidence with HR and legal". It rests on the chapter and on the procedure in the stem. SP 800-61 Rev. 3 supports containment (RS.MI-01), the preservation of evidence (RS.AN-07) and the notification of HR (RS.CO).
- Question 8: the three rules are in the stem. They are a judgment, not a standard.
- Question 6: the four actions come from the chapter's table; Microsoft pages support those on password spray, compromised accounts and expected activity. The isolation of the computer (K2) rests on the facts of the exhibit.
- Question 2: Microsoft only says that email or Teams might be compromised. The directory number and the open question are the chapter's advice.
- Question 5: the page cited (Splunk Monitoring Console) supports the detection of a missing log source, not the effect of a gap on a baseline, which is a deduction.
- WebFetch returned summaries, not the full text, of the Splunk pages. SP 800-61 Rev. 3 was read as extracted text.
- Related bank questions, with a different decision: `cbrcor-2e-ue-peer-comparison` (question 9 tests a wrong peer group and calculated limits), `cbrcor-3a-ic-acct-second-priority` (question 8 uses closed and open accounts, not the results of a password spray), `cbrcor-2e-na-exclusion-request` (question 10 calculates the effect of an exclusion).

## Chapter to complete / correct

No error found in `210-ueba-user-alerts`. Points tested that the chapter could state more clearly:

- Section "How UEBA works", after "**With a peer group**: nobody else in accounting opens the source code repository." Add: "The group must come from current HR or directory data: a wrong group creates false alerts and also hides real ones." Source: https://help.splunk.com/en/splunk-enterprise-security-8/administer/8.5/user-and-entity-behavior-analytics/configure-asset-and-identity-data-for-ueba-in-splunk-enterprise-security (asset and identity fields support peer grouping; the data must be accurate).
- Section "The baseline and its weaknesses", row "Lost log source", "Monitor data quality first". Add: "Compare the number of events of each source with its usual number." Source: https://help.splunk.com/en/splunk-enterprise/administer/monitor/10.6/monitoring-console-dashboard-reference/forwarders
- Section "Containing a compromised account": "Changing the password alone leaves the attacker connected if a session already exists." Correct as a general rule. To complete: in some products the reset also ends the sessions; Microsoft Entra ID Protection says that its "Reset password" action "revokes user's current sessions". Check the product, then check the log. Source: https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-risk-feedback

## Mock-exam questions

No error found in the 26 questions of 2.20.1 and 2.21.1.
