# QZ-enauto-36-troubleshooting-rest-apis — quiz report (2026-12-22)

10 questions, all 3.6.1. Difficulty 1, 1, 2, 2, 2, then 3 for positions 6 to 10. Types: single 7 (01–05, 07, 09), ordering 1 (06), multi 1 (08, two answers), dragdrop 1 (10, conclusions reusable). `check-quiz.ts`: 0 problem(s), 0 warning(s).

## Sources

- All cited pages were fetched with WebFetch, which gives extracts, not the full text. `developer.cisco.com` answered irregularly.
- Not obtained: the ThousandEyes pages "Pagination" and "Create HTTP Server test" (home page or timeout). No question cites them. `/v7/tests/{testType}`, `aid` and the default account group of an API key come from "Getting Started with the ThousandEyes API".

## Checked by running

- Question 07: with Requests and two local HTTP servers, a 302 to another host removes `Authorization`, with `headers=` and with `auth=`; the remaining header names are those of the exhibit. Nothing was sent to Meraki.
- No other question was run. The logs and replies are written from the documented behaviour; they are not captures.

## Doubts

- 02: the status code of a POST without an XSRF token isn't documented, so the stem only says "refuses".
- 06: the page lists only `token` and `refresh` in the reply of `POST /jwt/refresh`, without `csrf`. Whether the first `csrf` value stays valid isn't documented. The remaining steps are GET requests, so the answer doesn't depend on it.
- 07: Meraki pages disagree on the code for a missing key (401 on DevNet, 404 on documentation.meraki.com). The code is given as an observation. The host `n392.meraki.com` is an example.
- 08: that a request refused with 429 wasn't applied is the usual meaning of the code; the Meraki pages read don't state it in these words. The rates of the exhibit are a summary, not a format of the API.
- 09: that `aid` applies to the POST as to the GET follows from the general text on account groups; a search extract of the page of the operation lists the parameter. That test names may be repeated is a premise (three 201 replies in the log).
- 10: the fields of the ISE `BulkStatus` object are only in an image on DevNet, so extract 5 is presented as a summary. The text of the Meraki error is adapted from the chapter. The non-applicable target (task successful, nothing provisioned) is stated on the Deploy Template V2 page.

Avoided: `window` with `from` and `to` (parameter names in doubt), refused SD-WAN logins after many sessions, ISE writes on a secondary node, ISE CSRF error code, content of the SD-WAN process status, order of ISE checks.

## Chapter 36, for the course task

- `sdwan-manager`, row "Logins refused after many script runs": already reported in `Q-enauto-3f.md` as contrary to the authentication page. Not used.
- `sdwan-manager`, optional: say that the JWT login has no logout operation and that `POST /jwt/refresh` takes the refresh token in the body.
- `meraki`, optional: name the reason of the lost header (Requests and `curl` remove `Authorization` when the host changes; `--location-trusted`), and the second limit of 100 requests per second for each source address.
- `thousandeyes`, row on time ranges: the names `from` and `to` are to be compared with `startDate` and `endDate` (see `FIX-enauto-bank-operations.md`).

## Mock-exam questions

No error found in the 34 bank questions of 3.6.1, apart from the time-range doubt above (`3f-te-time-range-400`, also an option of `3f-te-window-unit`). Closest pairs, with different decisions: 03 and `sd-login-json-body` (Basic header; form), 05 and `cc-wait-function` (hidden 401; three other faults), 06 and `sd-jwt-expires` (recovery during a job; choice of the duration), 07 and `mk-post-becomes-get` (header lost; method replaced), 09 and `te-default-account-group` (copies created in the wrong group; incomplete list), 10 and `mk-batch-one-failure` / `ise-bulk-results` (state of five changes; next action).
