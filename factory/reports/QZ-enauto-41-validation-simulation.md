# QZ-enauto-41-validation-simulation — report (2026-12-22)

10 questions, all `draft`: 7 on 4.1.1, 3 on 4.2.1 (positions 2, 5, 8). Positions 1–5: `single`. Positions 6–10: dragdrop, ordering, single, multi (two), multi (two). `check-quiz.ts enauto 41-validation-simulation`: 0 problem(s), 0 warning(s).

## Checks

- All referenced pages were read with WebFetch today. Many requests to developer.cisco.com timed out and were repeated.
- Arithmetic recomputed: 38 × 1.3 = 49.4 ms (question 10); `window=150m` at 23:30 starts at 21:00 (question 4).
- Question 9: only the comparison of two empty results was run in Python. Nothing was run on a controller, in ThousandEyes or in CML. The values in the exhibits are written, not captured.

## Points for the reviewer

- Question 3: the DevNet page describes `omp/routes/received` as the OMP routes received. That a prefix filtered by the policy disappears from this list is deduced from how a control policy works, not quoted. The chapter names OMP peers but not this path.
- Question 4: the periods come from the parameter definitions. Closest mock-exam question: `enauto-3f-te-time-range-400` (syntax of the ranges, not the choice of a period).
- Question 7: an asynchronous batch is deduced from the limit of 20 actions for a synchronous one. `GET .../actionBatches/{id}` could not be loaded; the field `status.completed` was read on the page of the `PUT` operation.
- Question 8: the CAT 9000v page gives about 250 kbit/s, the CAT 8000V page about 11 Mbit/s. The three measured values are invented to agree with these figures.
- Question 9: an empty `networkElements` for a failed trace is a premise of the exhibit, not a documented behaviour.
- Question 10: the interpretation is engineering reasoning based on the metric definitions, as in the chapter (doubt 8 of `C-enauto-5.md`). `waitTime` runs from the end of the request to the first byte, so it includes a network round trip.

## Left out on purpose

- Wireless images in CML, the number of BFD sessions as a sufficient check, the fields of the SD-WAN job status, the meaning of `RUNNING_CONFIG`.

## Chapter 41, points to correct or check

- Section `catalyst-center-validation`, row `POST /compliance`: "still matches the intent" is not exact for `RUNNING_CONFIG`. The user guide describes "Startup vs Running Configuration" as a comparison of the startup and the running configuration of the device. The intent is checked by the network profile and network settings types. That the API value `RUNNING_CONFIG` corresponds to this check is deduced from the names. https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/2-3-7/user_guide/b_cisco_catalyst_center_user_guide_237/m-compliance-audit-for-network-devices.html
- Section `sdwan-meraki-validation`: `POST /device/tools/ping/{deviceIP}` and `GET /statistics/tunnelhealth/overview/{type}` could not be confirmed on a 26.2 page today. No question depends on them.
- Already reported in `FIX-enauto-bank-operations.md` and still present: access point and wireless client images, and comparison of the list of BFD sessions.
- Optional addition: the CAT 8000V is limited too (about 11 Mbit/s in the test of its page), and the latency of link conditioning is a round-trip time.

## Mock exam

- No wrong answer found in the 46 questions on 4.1.1 and 4.2.1. In `enauto-4a-val-service-not-configuration`, the option on `RUNNING_CONFIG` stays wrong with the meaning given above.
