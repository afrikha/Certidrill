# Q-cbrcor-2e: questions, CBRCOR domain `techniques` (2026-12-22)

53 questions, prefix `cbrcor-2e-`: 2.18.1 = 15 (`wf-`), 2.19.1 = 12 (`db-`), 2.20.1 = 14 (`ue-`), 2.21.1 = 12 (`na-`). Types: single 38, multi 9, dragdrop 4, ordering 2. Difficulty: 14 easy, 26 medium, 13 hard. Exhibits in 28, more than a third, because these objectives are about reading dashboards and timelines. Correct letters of the single questions: a 10, b 10, c 9, d 9. The correct answer is the longest option in 10 of 38 single questions, and tied for the longest in 6 more. Check: `CERT=cbrcor npx tsx factory/validate.ts --prefix cbrcor-2e-` gives 0 problem; `content:validate` gives 0 problem and 0 warning.

## Sources read

- NIST SP 800-61 Rev. 3 (2.2, DE.AE, RS.MA, RS.CO, RS.MI), SP 800-55 Vol. 1 (3.1.2, 3.3, 4) and Vol. 2 (measures communication), SP 800-53 Rev. 5 (AC-2(12), AC-2(13), IR-4(7), PM-12, PS-4). Text extracted from the PDF files.
- Splunk: SOAR blocks, approvals and debugger; Executive summary (8.3), SOC operations (8.7), Security posture (8.8) and UEBA (8.8) dashboards; UEBA overview (8.5), detection reference (8.5), review of findings (8.7), entity risk scoring (8.8), finding exclusions (8.7). WebFetch returned summaries of these pages, not their full text.
- Cisco: XDR automation rules, incident response rule, task activities; Secure Endpoint automated actions (rate limit).
- Microsoft: risk detections, investigate risk, risk feedback, revoke access, security operations for user and privileged accounts, on-premises service accounts, playbooks for password spray, token theft, app consent and phishing. AWS: "Contain".

## Refused access

- www.cisa.gov answered 403 to a direct download of the Insider Threat Mitigation Guide, 2026 edition. The guide was not read and is not cited. SP 800-53 Rev. 5 and SP 800-61 Rev. 3 replace it.

## Choices and doubts

- Exhibits are invented and condensed: dashboards, SOAR runs, rule tables, sign-in and audit logs. They are not the exact screen of a product. The stem or the exhibit defines the scoring, the thresholds and the metrics.
- Judgment, not a quoted standard: the first task to automate (`wf-first-automation`), the order of the rollout (`wf-rollout-order`, whose stem gives the three rules), the list of protected addresses (`wf-protected-addresses`), the verification in the firewall log (`wf-verify-block`), the choice of a view by audience (all `db-`).
- `na-resigned-employee`: no source read says "do not warn the person". SP 800-53 supports the coordination with HR and legal; the explanation gives the reason for discretion.
- `na-service-account-session`: the answer rests on the stem (short session, no other anomaly, four sites stop). With signs of active misuse, immediate containment could be right.
- `na-hybrid-containment-order`: order of the Microsoft page; the stem gives the rules that make it unique.
- `na-app-still-reads-mail`: the exhibit specifies an application permission. With a delegated permission, revoking the user's sessions could also end the access, so the question must not be simplified.
- `ue-learning-period` uses the 30 days of Splunk, given in the stem.
- Close to other batches, with a different decision: `cbrcor-1a-pb-approval-deputy` (`wf-approval-expired` asks for a redesign), `cbrcor-1a-pb-branches-true` (travel). The register-the-address decision appears in `ue-new-exit-address` and as one of the two answers of `na-exclusion-request`.
- Batch 2d (tuning, SIEM) was not finished when I compared the stems: check it against `db-suppression-effect`, `db-lost-log-source` and `ue-travel-time-zones`.

## Chapter to complete / correct

No error found that changes an answer. One sentence to confirm, and points that are tested but missing:

1. `29-soar-workflows-dashboards`, section `dashboard-pitfalls`: "In Splunk, suppressed findings are left out of these metrics by default". The extract of the 8.7 page that I obtained does not mention suppression. Confirm it on the page or write "Check whether suppressed findings are counted". Source: https://help.splunk.com/en/splunk-enterprise-security-8/user-guide/8.7/analytics/soc-operations-dashboard
2. `210-ueba-user-alerts`, section `next-action`, after the password spray rows. Add: "A sign-in interrupted at the MFA step means that the password was correct: reset that password first, even if no sign-in succeeded." Source: https://learn.microsoft.com/en-us/security/zero-trust/security-operations-playbook-password-spray
3. `210-ueba-user-alerts`, section `contain-account`. Add: "An application with its own permission does not depend on the user's password or sessions: disable the application in the directory, rather than delete it." Source: https://learn.microsoft.com/en-us/security/zero-trust/security-operations-playbook-app-consent
4. `210-ueba-user-alerts`, section `next-action`. Add two rows: "Any use of an emergency administrator account: high priority, call its holders now" and "Account created, used and deleted within hours: contain the account that created it, review its actions". Sources: https://learn.microsoft.com/en-us/entra/architecture/security-operations-privileged-accounts and https://learn.microsoft.com/en-us/entra/architecture/security-operations-user-accounts
5. `210-ueba-user-alerts`, section `impossible-travel`. Add: "Convert the times to UTC before computing the speed." (Arithmetic, no source needed.) Add also: "A non-interactive sign-in from an unknown device in an existing session suggests a stolen token." Source: https://learn.microsoft.com/en-us/entra/id-protection/concept-identity-protection-risks
