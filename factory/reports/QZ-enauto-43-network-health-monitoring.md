# QZ-enauto-43-network-health-monitoring — quiz report (2026-12-22)

10 questions in `content/enauto/quizzes/43-network-health-monitoring.yaml`, all on 4.4.1 (the only objective of the chapter): 6 single (01–05, 08), 1 dragdrop (06), 1 ordering (07), 2 multi (09, 10). `check-quiz.ts enauto 43-network-health-monitoring`: 0 problem(s), 0 warning(s).

## Checks

- Paths, parameters, reply fields and limits were read today in the operation pages of developer.cisco.com: Catalyst Center 3.1.6, SD-WAN Manager 26.2, Meraki v1, ThousandEyes v7. The site often answers with its home page or a time-out, so most pages were saved with several requests and read from the saved page. The others were read with WebFetch, like the Assurance guide (score formula, maintenance mode).
- 08: arithmetic recomputed (average 67.5; 160 / 200 = 80; the other options give 45, 50 and 75).
- 09: `mean()` on a list that contains `None` raises `TypeError`, checked in Python.
- Nothing was run on a controller or a cloud account. The replies in the exhibits are written from the documented fields, they are not captures.

## Unverified facts

- 04: Cisco says that the real-time monitoring APIs are "very CPU intensive, for troubleshooting only". It doesn't say which CPU, so the stem says only "the CPU load".
- 07: that the `uuid` of `/device-health` is the value for `networkDeviceId` in `/assuranceIssues` follows from the two field descriptions (device UUID). No page states it in one sentence.
- 09: `null` in `lossPercent` comes from the chapter. The API page doesn't mention it, so it is a premise of the stem. The refusal of the period is deduced from the limits on the page.
- Diagnosis table of ThousandEyes (doubt 8 of C-enauto-5): no question depends on it.
- 04, reference "Browsing Returned Results…": the sentence was read with WebFetch. The release in the title (26.2) is the one already used in the repository; a search result shows 26.1 for the same address.

## Chapter 43: suggestions (no error found; not edited)

- `thousandeyes`, `/alerts`: add that a cleared alert needs `state=clear`, or a time range without `state`. The table says only that active alerts are the default, and 10 uses this rule. https://developer.cisco.com/docs/thousandeyes/list-alerts/
- `sdwan-health`, `/statistics/tunnelhealth/overview/{type}`: `last_n_hours` goes from 1 to 24, 12 by default. https://developer.cisco.com/docs/sdwan/tunnel-health-overview-data/
- `catalyst-center-health`, `/site-health`: 25 records by default and 50 at most, so a script needs `offset` for more sites. https://developer.cisco.com/docs/catalyst-center/get-site-health/

## Mock-exam questions: one reference to correct

- The bank cites `https://developer.cisco.com/docs/catalyst-center/devices/` for `/device-health`. Today this address opens a guide on the inventory (`/network-device`), which doesn't mention `/device-health`. The operation page has the same title and another address: `https://developer.cisco.com/docs/catalyst-center/api-devices-devices/`. The answers are correct. Files to check: `enauto-4b-cc-devices-behind-score`, `enauto-4b-cc-empty-time-window`, `enauto-4b-cc-score-of-one-switch`, `enauto-4b-cc-second-page-of-devices`, `enauto-4b-dd-one-hour-window`.

Closest pairs, with different decisions: 01 and `sdwan-color-and-reason` (counters, not the reason), 04 and `sdwan-state-right-now` (the opposite choice), 08 and `cc-percentage-with-maintenance` (combine several sites), 09 and `meraki-daily-loss-trend` (repair the period and the missing points), 10 and `cc-maintenance-mode-effects` (judge a report).
