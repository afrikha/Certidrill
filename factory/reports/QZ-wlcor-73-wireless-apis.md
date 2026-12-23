# QZ-wlcor-73-wireless-apis — quiz of chapter `73-wireless-apis` (2026-12-23)

`npx tsx factory/check-quiz.ts wlcor 73-wireless-apis`: 0 problem(s), 0 warning(s). 10 questions, objective 7.3.1: 6 single, 2 multi, 1 ordering, 1 dragdrop. Difficulty 1, 1, 2, 2, 2, then 3.

- Right answers of the `single` questions: a 1, b 2, c 1, d 2. The right answer is the longest option in 1 of 6 (tie between numbers).
- Question 10: the function of the exhibit was run with simulated answers (page 1, a 429, then pages 2 and 3): the list contains 1,000 entries.
- No request was sent to a real dashboard, Catalyst Center or controller. All the values in the exhibits are invented.
- Pages read with WebFetch on `developer.cisco.com`: Meraki dashboard API v1 (action batches, pagination, rate limit, update SSID, networks of an organization) and Catalyst Center API 3.1.6 (authentication, create SSID, client detail, tasks by ID). RFC 8040: full text.

## Overlap with the bank

The 23 `wlcor-7a-api-*` questions were read first. The nearest ones:

- `api-mk-batch-status-check`: what to do after an accepted batch; question 9 asks how to build it.
- `api-rc-post-conflict`: its option "`PUT` with this access point only" is explained there; question 6 asks for the resulting data.
- `api-mk-pages-needed` counts pages; question 10 looks for the effect of a 429 in the loop.

## Doubts

- Question 6: the effect of `PUT` on the container `ap-tags` is the rule of RFC 8040, which the stem names. No Cisco page shows it on this container.
- Question 8: the 404 for a name in the path and the 401 for the wrong header are given as results in the log. The reference pages describe the codes, not these two cases.
- Question 5: the reference gives "Min RSSI value for the client" and "Average RSSI value for the client", without the period.
- Question 7: `GET /organizations` comes from the chapter. The reference page of this call opened as the home page of DevNet today, so it isn't cited.

## Chapter to complete / correct

- Nothing wrong found in `73-wireless-apis`.
- Possible addition, sentence "**Pagination.** Long lists arrive in pages.": a 429 has no `next` address, so a loop that reads `Link` after a 429 ends too early and returns an incomplete list without an error. The code of the chapter is right (`continue`). Sources: https://developer.cisco.com/meraki/api-v1/rate-limit/ and https://developer.cisco.com/meraki/api-v1/pagination/

## Access

- `curl` on `developer.cisco.com` (Meraki and Catalyst Center reference pages) was redirected to the home page. The same addresses were then read with WebFetch, except `get-organizations`, which also gave the home page.
- No page of `www.cisco.com` was needed. No git, no sub-agent. No page addressed an instruction to an AI.
