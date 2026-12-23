# QZ-cbrcor-41-soar-automation-opportunities — quiz, CBRCOR chapter 41 (2026-12-22)

10 questions: single 6 (01, 02, 03, 04, 07, 09), multi 2 (05 choose two, 10 choose three), ordering 1 (06), dragdrop 1 (08). Difficulty 1, 1, 2, 2, 2, 3, 3, 3, 3, 3. Objectives: 4.1.1 in 01, 03, 05, 07, 10; 4.5.1 in 02, 04, 06, 08, 09. The correct answer is longer than every other option in 1 of the 6 single questions (02, by one character).

## Sources read

- Cisco: "What Is a Security Platform?", white paper "Designing Security Automation Playbooks". Cisco XDR: About Automation, Workflows, Incident Response Rule, Account Keys, Playbooks, Response, Getting Started with Incident Response.
- Splunk SOAR (Cloud): about, blocks, approvals, apps and assets, playbook settings. Splunk AI Toolkit: scoring metrics.
- RFC 3834 (sections 2 and 5), RFC 9110 (section 9.2.2, text file). OWASP Secrets Management Cheat Sheet. AWS Machine Learning Lens, MLPERF06-BP04.
- WebFetch returned extracts of most pages, not the full text. `Content/Automate/rules.htm` (Cisco XDR) answers 404: not used.

## Differences from the mock-exam questions and the other quizzes

- 03: the words playbook and workflow in the two products. `so-mechanism-names` matches mechanisms without a product.
- 04: value of a rare but urgent task. `opp-net-gain` ranks tasks by hours saved.
- 05: a stolen connector secret, used outside the platform. `so-approval-on-instance` places an approval.
- 06: life cycle of a model, up to automatic closing. `wf-rollout-order` orders the release of a workflow without a model.
- 07: a playbook that triggers itself through its receipt. No other question has this case.
- 08: five guardrails, one incident each. `opp-blocked-payroll` has one incident.
- 09: extrapolation from a review sample, by type of alert. `opp-closing-threshold` reads a threshold from complete test results.
- 10: trace of six cases, with the empty case (nothing to look up). `opp-outage-closed-cases` treats the error 503 only.

## Choices and doubts

- Judgment, not a quoted standard: the recommendation of 04, the guardrails of 08, the closing rule of 10 (given in the stem). The order of 06 rests on the four conditions of its stem.
- 09: the samples contain 1 to 4 incidents, so the estimates are rough. The stem imposes the calculation, and the key does not claim precision.
- 07: many automatic replies are sent only once per sender. The stem says that this mail program answers every message. The header values are those of RFC 3834.
- 03: an incident rule accepts only a non-atomic workflow (Incident Response Rule page). The question does not depend on it.
- All playbooks, histories and figures are invented.

## Mock-exam questions

- No error noticed in the 34 questions of 4.1.1 and 4.5.1.

## Chapter to complete / correct

No wrong sentence found in `41-soar-automation-opportunities`. Proposed additions, all optional:

- Section `mechanisms`, after "In Cisco XDR, the **playbook** is the list of tasks and the **workflow** is the automated sequence." (helps question 03): "A task can contain a workflow, but it runs only when somebody selects Execute; an automation rule starts a workflow without a click." Sources: https://docs.xdr.security.cisco.com/Content/Incidents/incident-response.htm and https://docs.xdr.security.cisco.com/Content/Automate/rules-incident.htm
- Section `read-playbook`, after "**"No result" has at least three meanings: harmless, unknown and failed.**" (helps question 10): add the empty case, a message with no URL and no file, for which no lookup runs. This is logic, with no source to cite.
- Section `guardrails`, table, new row (helps question 07): "The playbook sends a message that starts it again" / "Ignore automatic replies (Auto-Submitted field)". Source: https://datatracker.ietf.org/doc/html/rfc3834
- Section `guardrails`, row "The platform holds credentials for all tools", addition (helps question 05): an approval in the platform does not stop somebody who uses a stolen secret directly. This is reasoning; for the separation of secrets: https://cheatsheetseries.owasp.org/cheatsheets/Secrets_Management_Cheat_Sheet.html
- Section `machine-learning`, after "have analysts review a sample of the closed alerts" (helps question 09): apply the share of errors found in the sample to all the closed alerts. This is arithmetic, with no source to cite.
