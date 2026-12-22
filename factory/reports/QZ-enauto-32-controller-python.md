# QZ-enauto-32-controller-python — report (2026-12-22)

10 questions, all 3.2.1, all `draft`. Difficulty 1, 1, 2, 2, 2, then 3 for positions 6 to 10. Types: single 6 (01 to 06), dragdrop 1 (07), ordering 1 (08), multi 2 (09 choose two, 10 choose three). Platforms: Catalyst Center 01, 03, 07, 08; SD-WAN Manager 04, 09; Meraki 02, 05, 06; all three 10. `check-quiz.ts enauto 32-controller-python`: 0 problem(s), 0 warning(s).

## Checks

- All the reference pages were fetched today with curl and their full text or embedded API description was used; the Command Runner guide was also read with WebFetch.
- All `python` exhibits parse. With catalystcentersdk 3.2.3.0.5 and mocked HTTP replies, the script of 08 sends exactly the six requests of the key, in that order, and the completed function of 07 returns the output.
- The six functions of 10 were run with fake objects that accept every request but apply nothing: only the three functions of the key return `True`.
- Nothing was sent to a real controller. The code of 04, 06 and 09 was parsed, not run.

## Points for the reviewer

- 04: DevNet says that the XSRF token is required for most POST requests, but gives no status code. The stem only says that the requests are refused.
- 06: the limit of five running batches is documented; the reply to a sixth one is not on the page. The stem says "refused", without a code. The script uses `requests` on purpose: the `meraki` 4.7.0 package recognizes this error, waits 60 seconds and tries again (read in its source).
- 09: that `attachfeature` fails for a template made from a CLI template is a premise of the stem. DevNet documents one operation for each kind of template, not the error. The end of the least recently used session at the maximum is documented. DevNet pages disagree on the maximum (100 or 250), so no figure is given, and 400 routers exceed both.
- 10: the fields of the SD-WAN job status are not documented well, so the helper `device_ok()` hides them.
- Closest mock-exam questions, with another decision: 05 and 06 with `enauto-3b-mk-batch-size` and `enauto-3b-mk-batch-vlan-first`; 07 with `enauto-3b-cc-command-runner-report` (there, reading the result file); 10 with `enauto-3b-cc-success-not-applicable` and `enauto-3b-dd-follow-the-write`; 01 with one line of `enauto-3f-dd-symptom-cause`.

## Left out on purpose

SD-WAN session figures and job fields, `csrf` after `/jwt/refresh`, attributes of `meraki.APIError` (no page that I could open documents them: github.com refused access to the repository of the library in this session), freshness of the configuration returned by `GET /network-device/{id}/config` (the API page does not say that it is the last collected one).

## Chapter 32

No answer depends on these points. No error found, but some precisions are useful:

- Section `authentication`: the 403 for a missing `X-XSRF-TOKEN` is not on the DevNet page. The page also documents only `token` and `refresh` in the reply of `/jwt/refresh`, so nothing says which XSRF token to send after a refresh.
- Section `meraki-config`: `move_voice_vlan` creates all its batches in a loop. With more than five batches it relies on the waiting and retries of the SDK. One sentence can say so, and that code without the SDK must wait itself.
- Section `meraki-config`, rate limit: Cisco also documents a burst of 10 more requests in the first second, and 100 requests per second for each source IP address.
- Section `authentication`, paragraph on closing sessions: add that at the maximum, a new login ends the least recently used session.

## Mock exam

No error found in the 34 questions `enauto-3b-*` (stems, keys and explanations read; facts not verified again). Doubt of `Q-enauto-3b.md` on `enauto-3b-cc-command-runner-report`: the Command Runner guide opened today and shows the same structure (`deviceUuid`, `commandResponses`, `SUCCESS`, `FAILURE`, `BLACKLISTED`). It can be added as a reference: https://developer.cisco.com/docs/catalyst-center/command-runner/
