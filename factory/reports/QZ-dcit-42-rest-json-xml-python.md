# QZ-dcit-42-rest-json-xml-python — end-of-chapter quiz, DCIT chapter 42 (2026-12-23)

`content/dcit/quizzes/42-rest-json-xml-python.yaml`: 10 questions (4.2.2: 5; 4.2.3: 2; 4.2.4: 3). `npx tsx factory/check-quiz.ts dcit 42-rest-json-xml-python`: 0 problem, 0 warning. Types: 6 single, 3 multi, 1 dragdrop. The right answer is the longest option in 2 of 6 `single` questions (one is a tie).

## Pages read

- www.cisco.com (WebFetch extracts, each fetch alone in its message): NX-OS 10.6(x) NX-API CLI (first 100,000 of 106,023 characters), Python API, Troubleshooting the Python API, Troubleshooting NX-API; APIC REST API guide 4.2(x) and later, Using the REST API (first 100,000 of 117,460 characters).
- docs.python.org: Built-in Types (two parts), Expressions.
- The Python logic of questions 3 and 9 was also run with a local Python, without a switch.

## Doubts

- Question 4: the exhibit is a summary of an answer, with the message "Input CLI command error" of the guide.
- Question 6: the names of the two 501 errors and of `PERM_DENY_ERR` were not in the extract of today; they come from the chapter and from C-dcit-6, which read the table.
- Question 8: the APIC guide says that the token changes at each refresh, and does not say that the old one is refused. The exhibit shows the refusal; no code or text of the error is given, as the notes ask.
- Question 9: the `ttl` values in quotes are as in the samples of the NX-API guide. The single row returned as an object is shown in the exhibit. A recent Python adds ", not 'str'" to the first message.
- Question 10: the effect of the three `rollback` values applies the three definitions of the guide to one request.

## Chapter to complete / correct

- `42-rest-json-xml-python`, section `nx-api-errors`. Sentence: "The answer has one `output` per show command, each with its own `code`": add that a `cli_conf` or `bash` request has a single output for all its commands, because they need a common context. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-nx-api-cli.html
- `42-rest-json-xml-python`, same section. Sentence: "The `rollback` field decides: `stop-on-error`, `continue-on-error` or `rollback-on-error`." Add one line of effect for each value: stops at the first failure; ignores it and continues; returns to the previous configuration. Same source.
- `42-rest-json-xml-python`, section `rest-objects`. Row "Refused just after a refresh": the guide says that the token changes, not that the old one is refused. Say "use the new token" as the rule and drop the refusal, or find its source. Source: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/apic-rest-api-configuration-guide/cisco-apic-rest-api-configuration-guide-42x-and-later/m_using_the_rest_api.html
- Mock-exam questions of these objectives: nothing wrong found.

## Access

No refusal, no page instruction addressed to an AI in the extracts read. No git command, no sub-agent.
