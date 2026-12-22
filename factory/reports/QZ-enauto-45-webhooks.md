# QZ-enauto-45-webhooks — report (2026-12-22)

10 questions, objective 4.6.1, English only, all `draft`. Positions 1–5: `single`. Positions 6–10: ordering, dragdrop, multi (two), single, multi (three). `check-quiz.ts enauto 45-webhooks`: 0 problem(s), 0 warning(s).

## Checks

- Every cited page was read with WebFetch (extracts and summaries, not the full text). Many developer.cisco.com requests timed out or returned the generic home page and were repeated. "Get Organization Webhooks Logs" loaded only with `?v=1` added to the URL; the reference gives the normal URL.
- Signatures and parameter descriptions compared with catalystcentersdk 3.2.3.0.5 and meraki 4.7.0 (installed from PyPI).
- Question 10: a simplified model of the receiver was run with every combination of one, two and three options. Only a, c and f together meet the requirements.
- Nothing was run on a controller, a dashboard or ThousandEyes. The exhibits were written by hand.

## Doubts and unverified facts

- **Question 3**: the guide says to choose "the alarm severity" and doesn't say if one rule accepts several. The option says "make the rule cover the severity Major", which holds in both cases. That the object, severity and type filters are combined is the natural reading, not a sentence of the guide.
- **Question 6**: the test request uses the secret of the HTTP server by default (documented). The order of the rotation is good practice, not a Cisco procedure.
- **Question 8**: the scenario is deduced from the documented fields. That `active` and the end of an issue share the same `instanceId` isn't needed for the answer. The number of records that `event-series` returns by default wasn't found, so the stem says that all of them are returned.
- **Question 9**: nine retries in two hours are documented, at about 5, 15, 30, 45, 60, 75, 90, 105 and 120 minutes. The page doesn't say that notifications are retried independently, so the stem states it. The times leave at least 30 minutes of margin.
- **Question 10**: the page doesn't say which HTTP codes ThousandEyes treats as failures, so the stem states that an error code causes another attempt.

## Closest mock-exam questions, with a different decision

- Question 5: `wh-cc-sdk-two-headers` (sender side); here the receiver reads the wrong place.
- Question 7: `wh-dd-platform-behavior` (characteristics); here problems and corrections. Two of its five pairs touch `wh-sdwan-threshold` and `wh-cc-after-receiver-outage`.
- Question 8: `wh-cc-duplicate-key` and `wh-cc-after-receiver-outage`; here the effects of a replay.
- Question 10: `wh-receiver-three-fixes` (secret, log, time); here the silent loss of notifications.

## Left out on purpose

SD-WAN Manager webhook body and rule API, `trustCert`, retries and severity numbers of Catalyst Center (doubts of C-enauto-6 and Q-enauto-4c).

## Chapter 45 (not modified)

- SD-WAN Manager: the alarm notification page read today mentions neither `/var/log/nms/vmanage-server.log` nor the Webex codes 204 and 404. Their source should be checked. No question uses them.
- SD-WAN Manager: the same page says that from 26.2.1 the VPN and VPN IP subnet fields are mandatory for tenant-managed rules with the source VPN 512, through the API. A short sentence would help.
- Catalyst Center: the event management page also lists `TELEMETRY-ADMIN-ROLE` among the roles that can write subscriptions. The chapter says "such as", so it isn't wrong.
- Receiver code: in `worker()`, an exception in `handle()` ends the thread and loses the event. A note or a `try` block would help.
- ThousandEyes: the connector type without authentication is named Custom; the chapter says "none".

No mock-exam question of 4.6.1 was found wrong.
