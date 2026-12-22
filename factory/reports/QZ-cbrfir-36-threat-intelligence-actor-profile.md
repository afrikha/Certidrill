# QZ-cbrfir-36 — quiz of chapter `36-threat-intelligence-actor-profile` (2026-12-22)

10 questions: 3.7.1 = 3 (q3, q8, q9), 3.9.1 = 3 (q1, q4, q6), 3.10.1 = 4 (q2, q5, q7, q10). Types: 6 single, 2 multi (two and three answers), 1 dragdrop, 1 ordering. Difficulty: 1, 1, 2, 2, 2, then 3. Correct letters of the singles: c, a, d, b, c, b. The correct answer is the longest option in 0 of 6 `single`. `check-quiz.ts`: 0 problem, 0 warning.

## Sources read

- NIST SP 800-150: WebFetch returned the raw PDF; the text of sections 2.1, 3.2, 4.2 and 4.3 was read from the copy that WebFetch saved. FIPS 180-4: the page with the abstract only.
- FIRST: source evaluation, communicating uncertainties, TLP. STIX 2.1: `valid_from` and `valid_until` of the Indicator.
- ATT&CK: T1003.001, T1090.002, T1490, T1650, T1657. Cisco Talos: compartmentalized threats, Olympic Destroyer. Cisco: "What Are Indicators of Compromise".
- All these pages, except SP 800-150, were read as WebFetch summaries with short quotations, not as full text.
- `www.cisco.com`: one page, one call, no refusal. This call was in the same message as calls to other sites; never two to `www.cisco.com` together.

## Doubts

- STIX vocabularies (motivation, sophistication, resource level): WebFetch did not return sections 10.2, 10.3 and 10.25. No question depends on the exact definition of a value.
- q1: the FIPS 180-4 page says that digests detect whether a message has changed. That one changed byte gives another digest is the usual consequence, not a sentence of the page.
- q6: the use of the request rate (12 x 24 = 288 per day) and the roles of the hosts are a synthesis. The stem defines the sinkhole, and the exhibit gives the behavior of the loader.
- q8: the blocking policy is invented and stated in the stem. No source gives a general threshold on the Admiralty scale. The current FIRST page names it the "NID model" (letters and numbers are the same).
- q9: the order by stage is a rule stated in the stem, not a general rule. The stages come from an invented report.
- q10: the profile "espionage under the cover of extortion" is a synthesis. T1657 says that a search for money can divert attention from other goals, and Talos documents false flags. The answer keeps "probably".
- Exhibits are invented analyst's extracts, not the layout of a product.
- Nearest mock-exam questions: `cbrfir-3d-feed-expired-indicator` (a match inside the validity period; q6 has requests after it), `cbrfir-3d-actor-handover-timeline` (is there a handover; q7 gives the handover and separates the profiles), `cbrfir-3d-feed-checks-before-block` (which facts to establish; q8 applies them to six entries), `cbrfir-3d-actor-profile-without-name` (q10 also has to reject the staged motive).
- Not used, as the pipeline notes ask: Pyramid of Pain, unclear IOC / IOA cases, BOD deadlines.

## Chapter to complete / correct

`36-threat-intelligence-actor-profile`: no error found in the points tested. Suggested additions:

- Section `actor-profile`, callout "Judge the actor by the objective before the tool.": add "A ransom demand can also be a cover: a note without a means of payment, after a long and targeted theft, points to another goal." Source: https://attack.mitre.org/techniques/T1657/ (financial motives used to divert attention). Tested in q10.
- Section `read-feed`, row Age, "After `valid_until`, don't block on it, but it still helps to read logs of its period": add "Repeated requests after this date still show a program that is active on the host, even if the domain now leads to a sinkhole." No accepted page states this sentence; it is a deduction. Tested in q6, where the exhibits give the facts.
- Section `attribution-limits`, "Without it, the tools of the seller are wrongly attributed to the buyer.": add "Write one profile per actor: what precedes the handover describes the seller, what follows it the buyer." Source: https://blog.talosintelligence.com/compartmentalized-threat-modeling/. Tested in q7.
- Section `read-feed`, row Source: the numbers of the Admiralty scale are not explained, except 6. Add "1 confirmed, 2 probably true, 3 possibly true, 4 doubtfully true, 5 improbable; A reliable, B usually reliable, C fairly reliable, D not usually reliable, E unreliable." Source: https://www.first.org/global/sigs/cti/curriculum/source-evaluation. Tested in q8, where a second exhibit gives the scale because the chapter does not.
- Section `artifacts`, table of the Pyramid of Pain: still without an accepted source page (see the pipeline notes).
