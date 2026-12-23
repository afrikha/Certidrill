# QZ-cbrfir-53-stix-taxii

10 questions: 6 `single`, 2 `multi` (two answers in 8, three in 10), 1 `ordering`, 1 `dragdrop`. Objective 5.5.1 for all. The correct answer is the longest option in 1 of 6 `single` (question 4); the four times of question 7 have equal lengths.

## Sources read on 2026-12-22

- STIX 2.1 and TAXII 2.1 (docs.oasis-open.org): WebFetch cuts these long pages, so the rules were read in the full text of the same pages, downloaded from the public address. STIX: 3.2, 3.5, 3.6, 4.7, 4.14, 5.2, 7.2, 9.5, 9.6, appendices A and B. TAXII: 3.1 to 3.5, 5.4, 5.5.
- FIRST TLP page: WebFetch.
- No www.cisco.com page was needed.

## Checks made

- Question 8, arithmetic: 203.0.113.64/26 = .64 to .127. Spans: WS-11 outside the block; WS-12 at least 720 s for three; WS-13 480 s for the last three; WS-14 two connections on port 8443; WS-15 540 s. No case is equal to 600 s.
- Question 9: 72 is High (70 to 100), 65 is Med (30 to 69), appendix A of STIX 2.1.
- The bundles and requests are hand-written from the specifications, with shortened ids; no STIX validator and no TAXII server was used.

## Differences with the nearest mock-exam questions

- Question 7: `cbrfir-5b-ti-taxii-more` (use `next`) and `cbrfir-5b-ti-taxii-added-after` (meaning of the date). Here there is no `next`, and the gap between two runs must be found.
- Question 8: `cbrfir-5b-ti-pattern-order-window` (order) and `cbrfir-5b-ti-pattern-repeats-scope` (scope). Here: CIDR block, port in the same observation, sliding window.
- Question 9: `cbrfir-5b-ti-revoked-version` and `cbrfir-3d-feed-expired-indicator` test one state each. Here five states are sorted with a stated blocking rule.
- Question 10: `cbrfir-5b-ti-indicates-relationship`, `-observed-data` and `-ttp-without-ioc` test one object each. Here a bundle is combined with local results.

## Doubts

- Question 5: TAXII 2.1 says that a server MAY answer 406 or serve the content when the media type is not defined for the endpoint. The exhibit gives the 406, so the answer does not depend on this choice.
- Question 6: STIX sets no order for an investigation. The order comes from the dependencies between the steps, and the stem says that the new indicator rests on facts already recorded.
- Question 8: the STIX pattern does not say "per host"; the stem says that the tool evaluates each host separately.
- Question 9: the decisions come from the chapter table "From feed to decision". STIX does not say how to handle expired or revoked data. The stem gives the blocking rule.

## Chapter to complete / correct

`53-stix-taxii`; no key of this quiz depends on these points:

- Section `patterns`, "`[A] AND [B]` can be satisfied by two different observations": the specification is stronger, both expressions MUST be true on **different** observations. Write "needs two different observations". Source: https://docs.oasis-open.org/cti/stix/v2.1/os/stix-v2.1-os.html (section 9.5.2).
- Section `patterns`, "The second needs the file first, then the registry key, within 5 minutes": add that the window is strict (a difference of exactly 300 seconds does not match) and that `FOLLOWEDBY` accepts equal times. Same page, sections 9.5.1 and 9.5.2.
- Section `taxii`, row "401 | Not authenticated | Account, token": add that the server may also answer 404 to a failed authentication on the collection endpoints. Source: https://docs.oasis-open.org/cti/taxii/v2.1/os/taxii-v2.1-os.html (sections 5.4 and 5.5).
- Section `taxii`, row "406 | `Accept` header not valid | Media type and version": give the usual mistake, a STIX media type instead of `application/taxii+json;version=2.1` (question 5). Same page, sections 1.6.8 and 3.1.
- Section `indicator-observed-sighting`: add that `count` (sighting) and `number_observed` (observed data) count different things: one sighting can rest on many observations. Source: STIX 2.1, Sighting, property `count`.

Mock-exam questions of 5.5.1: no error found.
