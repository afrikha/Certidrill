# QZ-ssca-33-ai-defense-access-guardrails: end-of-chapter quiz

Quiz `content/ssca/quizzes/33-ai-defense-access-guardrails.yaml`: 10 questions, 5 on 3.3.1 and 5 on 3.4.1 (6 single, 2 multi, 1 dragdrop, 1 ordering). `npx tsx factory/check-quiz.ts ssca 33-ai-defense-access-guardrails`: 0 problems, 0 warnings. The right answer is the longest option in 0 of the 6 single questions; positions a, b, c and d are all used.

`CSA` = `https://www.cisco.com/c/en/us/td/docs/security/secure-access/secure-access-help/CiscoSecureAccessHelp/`

## Sources (read 2026-12-22)

- WebFetch (extracts, not raw pages): `CSA`data-loss-prevention-intro/add_an_ai_guardrails_rule_to_the_data_loss_prevention_policy.html, ai-guardrails-data-classification-intro/manage-ai-guardrail-classifications.html, data-classifications-intro/create_a_data_classification.html, ai-related-reports-intro/get-started-with-mcp-semantic-agent.html and ai_supply_chain_report.html; the AI Defense data sheet.
- curl with its own User-Agent: introductions of the AI Defense Inspection API and Management API (developer.cisco.com).
- Rule not respected once: the fetch of the AI Defense data sheet was sent in the same message as a shell command. The other www.cisco.com fetches were alone in their message.
- The AI Defense user guide wasn't tried again: other agents found only its menu.

## Not repeated from the mock exam

The 14 `ssca-3a-aid-` and 17 `ssca-3b-` questions of these objectives were read first. Closest pairs: question 9 and `ssca-3a-aid-api-verdict-ignored` (there, the result is ignored; here, the answer is never submitted), question 10 and `ssca-3b-copilot-direction` with `ssca-3b-mcp-inspected-flow` (two facts combined in a design), question 3 and `ssca-3a-aid-component-match`.

## Doubts

- Question 8: the order application, connection, policy is on the Management API page. Moving the traffic after the policy is a requirement of the stem, not a product rule.
- Question 5: "alert, and block if configured" is on the Management API page. The name of the setting isn't given, because the user guide can't be read.
- Question 10: "Microsoft Copilot" is named because the Cisco page names it, as in chapter 33. The limit is worded "at this time" on the page: check it again before publication.
- No question on the precedence between `enabled_rules` and the policy, as the pipeline notes ask.

## Chapter to complete / correct

- Chapter 33, section "Runtime protection: gateway or API": no error found in the parts used. Add that the client must submit every turn to scan, because AI Defense retrieves no history in API mode. Source: https://developer.cisco.com/docs/ai-defense-inspection/inspect-model-response-request-or-output/
- Chapter 33, section "AI Guardrails rules", row "AI guardrails data classifications": say what to do when a custom identifier is needed, a Real Time DLP rule (question 4). Source: `CSA`data-classifications-intro/create_a_data_classification.html
- Chapter 33, section "What AI Defense does": the enforcement points listed by Cisco also include Multicloud Defense; the profile keeps it out of scope. Source: https://developer.cisco.com/docs/ai-defense-management/introduction/
