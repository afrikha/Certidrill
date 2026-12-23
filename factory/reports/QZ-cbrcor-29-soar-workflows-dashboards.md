# QZ-cbrcor-29-soar-workflows-dashboards — quiz, CBRCOR chapter 29 (2026-12-22)

10 questions: single 6 (01, 02, 03, 04, 05, 09), multi 2 (07, 10), dragdrop 1 (08), ordering 1 (06). Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. Objectives: 2.18.1 in 01, 03, 04, 06, 07, 09; 2.19.1 in 02, 05, 08, 10. The correct answer is the longest option in 2 of the 6 single questions (03 and 04, by two characters each).

## Sources read

- NIST SP 800-61 Rev. 3 (roles, RS.MA, RS.CO, RS.MI), SP 800-55 Vol. 1 (3.1.2, 3.3) and Vol. 2 (measures communication). WebFetch could not read these PDFs: the text comes from an extraction of the same files.
- Splunk SOAR (Cloud): blocks, approvals. Splunk Enterprise Security: SOC operations dashboard 8.6, 8.7 and 8.8, Executive summary dashboard 8.3. WebFetch returned extracts, not the full text.
- Cisco: "Identify Conditions to Trigger Automated Actions in Secure Endpoint" (rate limit). RFC 9110, section 9.2.2. Microsoft: "Revoke user access in an emergency in Microsoft Entra ID".
- Not reached: the address tried for the Cisco XDR automation rules page (404). No question depends on it.

## Differences from the mock-exam questions of 2.18.1 and 2.19.1

- 04: a step repeated after a lost answer. `wf-verify-block` asks for proof of the effect of an action.
- 05: effectiveness against implementation in a reply to a committee. `met-measure-types` only sorts measures into the four types.
- 06: recovery from a wrong mass isolation. `wf-isolation-cap` asks for the safeguard that limits it.
- 07 and 09: review of a complete draft, and worst-case time of four designs. `wf-approval-expired` asks for an approval in advance.
- 08: what the data support, contradict or leave open. `db-suppression-effect` isolates one suppressed rule.
- 10: open findings left out of a mean, with messages for three audiences.

## Choices and doubts

- Judgment, not a quoted standard: the investigation before the isolation (03), the order of 06 (its four conditions make it unique), the view or message suited to an audience (02, 10).
- 08: with the rounded mean of 45, the remaining mean stays below 30 minutes in all cases (28.2 with a mean of 45.5).
- 10: the definition of the mean time to resolution is in the stem. It matches the Splunk search, which keeps only findings with an end status.
- No question depends on the default approval times of Splunk SOAR.
- All dashboards, workflows and figures are invented.

## Mock-exam questions

- `cbrcor-2e-db-false-positive-causes`: the exhibit has a column "TP, expected". The 8.8 page names this disposition "Benign Positives - Suspicious, but Expected". The key is not affected. Source: https://help.splunk.com/en/splunk-enterprise-security-8/user-guide/8.8/analytics/soc-operations-dashboard
- No other error noticed in the 27 questions of these objectives.

## Chapter to complete / correct

- `29-soar-workflows-dashboards`, section `dashboard-pitfalls`, sentence "In Splunk, suppressed findings are left out of these metrics by default: a new suppression rule "improves" the numbers." The 8.6 and 8.7 pages do not mention suppression. The 8.8 page says "You have the option to include suppressed findings in this dashboard", which implies the default without stating it. Proposed wording: "In Splunk Enterprise Security 8.8, including suppressed findings in this dashboard is an option: check it, because a new suppression rule can "improve" the numbers." Source: https://help.splunk.com/en/splunk-enterprise-security-8/user-guide/8.8/analytics/soc-operations-dashboard
- Same section, same bullet, addition (helps question 10): "A mean time to resolution often counts only the findings that reached a final status: old open cases are not in it." Same source (the search keeps `status_end=true`).
- Section `escalation-approval`, sentence "By default, an approval has 60 minutes for high severity, 720 for medium and 1,440 for low.": the approvals page gives no value by severity and refers to the administration manual. Cite the page that gives the values, or remove them. Page read: https://help.splunk.com/en/splunk-soar/soar-cloud/use-soar-cloud/get-started-using-splunk-soar-cloud/approve-actions-before-they-run-in-splunk-soar-cloud
- Section `robust-automation`, row "A step runs twice after a retry", addition (helps question 04): a lost answer does not mean that the action failed. Source: https://www.rfc-editor.org/rfc/rfc9110.html (9.2.2)
- Section `escalation-approval`, addition (helps question 09): add up the limits of all the steps to get the worst case, and run independent lookups in parallel. This is arithmetic, with no source to cite.
- The figures of the chapter were recalculated (80 %, 1,210 of 1,260, mean of 258 minutes) and are right.
