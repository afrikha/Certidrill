# QZ-clhct-74-calling-events-apis: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/74-calling-events-apis.yaml`, 10 questions.

- Objectives: 7.3.3 six (1, 3, 4, 7, 8, 9), 7.3.5 four (2, 5, 6, 10).
- Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Exhibits in questions 5, 7, 8 and 10.
- The right answer is the longest option in 1 of the 6 `single` questions (by one character). Positions: c, a, d, b, d, c.
- Check: `npx tsx factory/check-quiz.ts clhct 74-calling-events-apis` gives 0 problem, 0 warning.
- Read first: the 9 `clhct-7b-call-*` and 9 `clhct-7b-evt-*` questions, `Q-clhct-7b.md`, `C-clhct-8.md`, the CLCOR question on the region of the call history.

## Pages read

`https://developer.webex.com/` with Playwright (shadow DOM), all 200: call controls (overview, dial, list, transfer, hold, call history), call controls members (overview, dial by member), call routing (test, create a dial plan, list of trunks), detailed call history (overview, get), events (overview, list, details), `compliance/docs/compliance-events`, admin audit events (list). No www.cisco.com page. No request was run against a real organization: the exhibits were written for the questions.

## Doubts

1. Question 7: a call to the public network can also use a premises trunk, and the answer then contains a trunk or a route group in `pstnNumber`. The question depends only on the missing pattern, which the exhibit shows.
2. Question 5: the identifiers are simplified (`E-481`, `M-935`). The guide says that the content is available to the compliance officer "for the duration of the default retention period"; the stem says that the period hasn't ended.
3. Question 4: the reference says "not applicable for users hosted on UCM, including Dedicated Instance users". It doesn't say which error these users receive.
4. Question 9: the page of the list of route groups wasn't read; the step says "Request the list of the route groups" without a path.
5. Neighbours to compare in the review: question 9 and `clhct-7b-call-dial-plan-needs`; question 6 and `clhct-7b-evt-needs-that-fit`; question 3 and `clhct-7b-call-test-caller-class`.

Not used: limits of the period and of the rate of `cdr_feed`, code received without the permission, complete list of event types.

## Chapter to complete / correct

Chapter `74-calling-events-apis`:

- Section `call-history`, "The administrator also needs a role that contains the permission **Webex Calling Detailed Call History API access** (chapter 22).": right, but add that it is given with a *custom role*, and that the older functional role with the same name is marked obsolete and works only until 31 December 2026. Source: https://developer.webex.com/calling/docs/api/v1/reports-detailed-call-history
- Section `test-routing`, "The trunk isn't the suspect: the call was never sent to it.": right for the trunk of the dial plan. Add that a call classified `PSTN_NUMBER` can still leave through a premises trunk, shown in `pstnNumber`, when the location uses premises-based PSTN. Source: https://developer.webex.com/calling/docs/api/v1/call-routing/test-call-routing
- Section `call-history`, table of the fields: optional, say which of the example reasons belongs to which outcome (`NoAnswer` in `Success`, `UnassignedNumber` in `Refusal`, `SIP503` in `Failure`). Question 8 tests this, and the chapter gives only the first one. Source: https://developer.webex.com/calling/docs/api/v1/reports-detailed-call-history/get-detailed-call-history
- The points of `Q-clhct-7b.md` for this chapter remain valid.

No instruction addressed to an AI was noticed in the pages.
