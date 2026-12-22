# QZ-enauto-51-ai-controllers-assisted-code — quiz report (2026-12-22)

10 questions in `content/enauto/quizzes/51-ai-controllers-assisted-code.yaml`, all `draft`. Objectives: 5.1.1 (01, 03, 05, 07, 08) and 5.2.1 (02, 04, 06, 09, 10). Types: 5 single (01 to 05), 3 multi (06, 08, 10), 1 dragdrop (07), 1 ordering (09). Difficulty 1, 1, 2, 2, 2, then 3. `check-quiz.ts enauto 51-ai-controllers-assisted-code`: 0 problem(s), 0 warning(s).

## Checked by running (Requests, local HTTPS server, no real controller)

- 04: with `CA_BUNDLE` missing, the POST is sent with an `InsecureRequestWarning`; with a wrong CA file, `SSLError`.
- 10, part 1, on a shortened copy (loop limit of 2 seconds, slow reply of 8 seconds): `Template deployed` is printed when the task stays `PENDING`; `FAILURE` ends the loop; `s.timeout` has no effect on a slow reply.
- 10, part 2, was not run. The default `total_pages=1` was read in the source of the `meraki` package, the page size (1,000) and the state `offline` on the API page.

## Unverified facts and limits

- www.cisco.com and developer.cisco.com pages were read with WebFetch, which gives extracts. The documentation.meraki.com, OWASP, Requests and RFC pages were downloaded, and their relevant passages read.
- 06: the diff is written for the question. The IOS XE reply (`Cisco-IOS-XE-native:hostname`) follows the RESTCONF rules and was not captured. The package `restconf-xe-helper` is invented; PyPI answered 404 for this name today. Check the name again before publication, because anybody can register it.
- 07: the five events are written for the question. That Predictive Path Recommendations changes nothing without an administrator comes from the Analytics page: Apply, then activation of the policy.
- 08: that AI-Enhanced RRM doesn't ask for approval of each change comes from the chapter and the description in the deployment guide; no sentence of the guide says it in these words.
- 10: `requests` has no session timeout: observed in the test. The page cited says that a request has no timeout unless a value is given.

## Doubts avoided

No answer depends on the approval step of the Meraki AI Assistant, the AI-RRM license, the reply body of SD-WAN Manager jobs, beta functions, or the options of `cisco.catalystcenter`. 08 states "Advanced licenses" for Meraki, because AI Optimizations requires them.

## Chapter 51: points to correct (not edited)

- The corrections listed in `FIX-enauto-bank-ai.md` were not applied to the chapter when it was read. No answer depends on them.
- `catalyst-center-ai`: the AI Assistant needs a registration with the Cisco Catalyst Cloud. The "Cloud dependency" point names only AI Network Analytics and AI-Enhanced RRM.
- `two-families`: Cisco describes the Machine Reasoning Engine as a use of AI ("uses artificial intelligence (AI) to automate complex network operation workflows"). The chapter only says that it learns no baseline and generates no text, which is compatible; one sentence could say that Cisco classes it under AI.
- `review`: two additions would help: `requests` has no timeout for a session (`s.timeout` is ignored), and `os.environ.get(name, False)` for `verify` turns verification off without an error. 04 and 10 can be answered with general Python knowledge.
- `assisted-code`: add that an agent can make a pipeline green by weakening a test (OWASP, "Test Fabrication and Test Deletion"), used by 06.

## Mock-exam questions

The 52 questions `enauto-5a-*` were read (stems, exhibits and keys, not all the explanations); no error noticed. Closest pairs, with a different decision: 03 and `cc-assistant-no-write`; 06 and `agent-disables-host-key` (one line there, five changes to sort here); 07 and `dd-requirement-function` (events here, requirements there); 08 and `cc-no-cloud-connection` (two rules on three platforms here); 09 and `order-generated-template` (proof of a defect here, delivery there); 10 and `enauto-3f-cc-wait-function` (same defect after the time limit, but here the reader compares claims with the code).
