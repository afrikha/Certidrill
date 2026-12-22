# QZ-enauto-52-ai-security-risks — report (2026-12-22)

10 questions, objective 5.3.1, English only, all `draft`. Positions 1–5: `single`. Positions 6–10: dragdrop, ordering, single, multi (three), multi (two). `check-quiz.ts enauto 52-ai-security-risks`: 0 problem(s), 0 warning(s).

## Checks

- Read as full pages: MCP "Tools" and "Security Best Practices", Requests "Authentication". Read with WebFetch extracts: OWASP LLM01, LLM02, LLM06 and LLM07, the OWASP cheat sheets on secrets, input validation and logging, and the Catalyst Center 3.1.x administrator guide (users, audit logs).
- Question 9: the tool was run against a local HTTPS server with a self-signed certificate. The credentials arrived there, and the path `Cisco-IOS-XE-native:native` was refused.
- Question 10: the Python extract was only parsed. Its result follows from reading the code. Nothing was run on a controller or a router.

## Doubts and unverified facts

- **Question 8**: both logs were written by hand. The guide says that the audit log records the events, the time, the place and the user who initiated them, and names the columns Description, User, Interface and Destination. It shows no text for a template deployment, so the exhibit is marked "simplified".
- **Question 3**: the OWASP page covers least privilege and redaction, not aggregation. The answer follows the chapter ("aggregate or pseudonymize") and the question itself.
- **Question 4**: the MCP page says that the model chooses tools from its understanding of the context, and that the definition contains a description. The effect of a changed description on another server is deduced from this and from the chapter.
- **Question 6**: the use of the provider's contract for training data comes from the chapter only.
- **Question 7**: the order is unique only because of the four rules in the exhibit. It isn't a published procedure.
- **OWASP references** are the 2025 pages, although a 2026 list exists. The questions use no risk number.
- The Requests page title contains a version number (2.34.2) that will change.

## Avoided

IOS XE privilege levels and NACM (doubt 7 of `C-enauto-6`): question 9 only says that the account can read and write. Also avoided: `trustCert`, the SD-WAN Manager webhook body, the approval step of the Meraki AI Assistant and its licenses, and the FastMCP `timeout`.

## Closest mock-exam questions, with a different decision

- Question 3: `enauto-5b-sr-hidden-fields-list` and `sr-running-config-tool` (selection of fields); here the choice is between aggregation and pseudonymization.
- Question 4: `sr-third-party-ise-server` (measures before installation); here the effect of a changed description on another server.
- Question 7: `sr-approved-by-parameter` (source of the approval); here the order of all the checks.
- Question 8: `sr-tool-call-log` (what to record); here the comparison of two logs.
- Question 9: `sr-show-prefix-filter` (one remaining risk, CLI); here an unchecked host, untrusted text and no limit on calls.
- Question 10: `sr-riskiest-agent` and `sr-template-blast-radius`; here the injection passes through a second agent, and the limit applies to each call.

## Chapter 52 (not modified)

No error found. Three additions would help, because questions 4, 8 and 10 ask the learner to deduce them:

- Free text that passes from a reading agent to a writing agent carries the injection with it, so the separation of tools isn't sufficient alone.
- A limit in a tool applies to each call. A limit per task is also necessary.
- An action in the controller's audit log without a matching tool call means that the credentials are used outside the server.

No mock-exam question of 5.3.1 was found wrong.
