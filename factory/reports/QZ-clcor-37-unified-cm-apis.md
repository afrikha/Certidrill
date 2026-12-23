# QZ-clcor-37-unified-cm-apis — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/37-unified-cm-apis.yaml`: 10 questions. Objectives: 3.5.1 (2), 3.5.2 (3), 3.5.3 (5). Types: 7 single, 2 multi, 1 dragdrop. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 1 of the 7 `single` questions.

## Sources read

`developer.cisco.com`, read with curl (complete text): AXL developer guide, authentication and FAQ; UDS developer guide, user, device and system resources, authentication, status codes; RisPort70, PerfMon, CDRonDemand, serviceability FAQ; WebDialer; JTAPI overview. No `www.cisco.com` page was needed.

The exhibits (requests, tables, RisPort70 elements) are constructed examples, not captures.

## Doubts and choices

- **Blank element in a UDS update** (04): the rule "blank restores the default, absent is unchanged" is written for the extension of a device, so the question uses this resource and not `user`.
- **Read-only AXL role** (03): the authentication page asks for two roles, **Standard AXL API Users** and **Standard AXL Read Only API Access**. The option says "the AXL roles for read-only access", without a count.
- **Counters of phones and calls** (06): the PerfMon page shows the counter `CallsActive` of a node. The counter for registered phones is in the RTMT 15 guide (see C-clcor-6); the page says that RTMT and the API give the same counters.
- **Schema versions** (09): both lists are in the exhibit and agree with the table of the AXL guide.
- Closest mock-exam questions: `clcor-3e-cap-axl-default-schema` (09 compares two releases for five applications), `clcor-3e-cap-risport-truncated` (08 is about two elements for one phone), `clcor-3e-auth-axl-update-refused` (03 and 07 choose the account before any fault).

## Access

- No refusal. A few guessed addresses on `developer.cisco.com` answered 404. No git, no sub-agent, no instruction addressed to an AI in the pages.

## Chapter to complete / correct

No error found. Optional additions:

- **37-unified-cm-apis**, section `serviceability`, after "Ask for many phones in one request, with the wildcard `*`, rather than one at a time.": one phone can appear several times in the answer, once for each node where it has registered; keep the most recent element. Source: https://developer.cisco.com/docs/sxml/risport70-api/
- **37-unified-cm-apis**, section `authentication`, the row of AXL: the read-only access needs two roles, **Standard AXL API Users** and **Standard AXL Read Only API Access**. Source: https://developer.cisco.com/docs/axl/authentication/
- **37-unified-cm-apis**, section `uds`, "find the home cluster of a user": this search needs no sign-in and works from any cluster. Source: https://developer.cisco.com/docs/user-data-services/system-resources/
- **37-unified-cm-apis**, section `call-control`: from release 15SU6, the WSDL address of WebDialer changes and the former addresses are no longer supported. Source: https://developer.cisco.com/docs/webdialer/
