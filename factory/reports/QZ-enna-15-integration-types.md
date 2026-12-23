# QZ-enna-15-integration-types — end-of-chapter quiz (2026-12-23)

`content/enna/quizzes/15-integration-types.yaml`: 10 questions on 1.7.1 (6 single, 2 multi, 1 dragdrop, 1 ordering). Check: 0 problem, 0 warning. Single answers: c a b d c b; the right option is never the longest.

## Sources

Read with curl: `docs.thousandeyes.com` (Alert Notifications, Custom Webhooks, Incident Management for ServiceNow, OpenTelemetry overview, URL Target Requirements, Support and Limitations, Automatic Disabling); developer.cisco.com (Rate Limits, Authentication; the first request for Rate Limits returned a 503, the same address answered a few seconds later); RFC 9110. No refusal, no `www.cisco.com` page needed. Pointers for AI tools: ignored.

## Doubts

- 01, 06, 09: 401 and 403 have the general meaning of RFC 9110. Only 429 is described on a ThousandEyes API page read here.
- 06: the limit of 240 requests is in the stem, because the page says that it can change. The page counts the minute from the first request of a batch; spreading the requests is the answer in any case.
- 07: "early in the maintenance" keeps the case certain: the retries end two hours after the first failure, and the stop lasts four hours.
- 08: the retries of 30 seconds concern errors that can be retried, so the stem says that the error is of this kind. Close to the mock-exam question enna-1c-int-stream-stays-silent (which asks only what to do); here, the order of the events is tested.
- 09, target 1: the likely cause follows from the direction of the connections.

## Chapter to complete / correct

- Chapter 15, sentence "After 12 more hours of failure, the integration is **disabled**, and somebody must enable it again." To complete: one successful export resets the failure counter. Source: https://docs.thousandeyes.com/product-documentation/integration-guides/opentelemetry/automatic-disabling
- Already noted in Q-enna-1c, still open: after "use an API key with only the permissions it needs", add one key for each integration (https://docs.thousandeyes.com/product-documentation/user-management/authorization/api-keys); after "that integration covers only Cloud and Enterprise Agent alerts and BGP alerts, not Endpoint Agent alerts.", add that Event Detection notifications support e-mail and custom webhooks only (https://docs.thousandeyes.com/product-documentation/event-detection). These two pages weren't read again for this quiz.
- No sentence found wrong.
