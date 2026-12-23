# Q-clcor-5a — 50 questions, CLCOR domain `cloud` (5.1.1, 5.2.1, 5.3.1)

Date: 2026-12-23. Files: `content/clcor/questions/cloud/clcor-5a-*.yaml`, English only, all `draft`.

| Objective | Questions | Subjects |
|---|---|---|
| 5.1.1 | 14 | Choice of a Webex Suite service, webcast view, messaging turned off, Call on Webex and calling services, Slido, Vidcast, old product names |
| 5.2.1 | 19 | Three steps, class of the caller, order of the tests, new search after a change, unknown numbers, screening |
| 5.3.1 | 17 | Call types and digit patterns, transfer and forward right, authorization codes, workspace and user settings, call intercept, report, Verify Call Routing, CSV import |

- Types: single 37, multi 8, dragdrop 3, ordering 2 (the mix of the task adds up to 49: one more single). Difficulty: 13 easy, 25 medium, 12 hard. Exhibits: 13.
- Answers of the single questions: a 8, b 9, c 10, d 10. The right answer is the only longest option in 10 of 37.
- Check: `CERT=clcor npx tsx factory/validate.ts --prefix clcor-5a-` → `50 files, 0 problem(s)`.
- The counts of the digit patterns (`fraud-smallest-count-france`, `fraud-rank-patterns`, `fraud-custom-pattern-first`, `fraud-narrow-open-country`) were computed again with a script.
- Only `clcor-5b-` files existed when this batch was finished (first ones read: other decisions). Compare in the review: 5.3.1 with 5.4.7 (`clcor-5d-`), 5.2.1 with 5.4.4 to 5.4.6 (`clcor-5c-`), `suite-messaging-turned-off` with 5.6.1 (`clcor-5d-`).

## Sources read

- Cisco Preferred Architecture for Webex Calling, August 2025 (PDF, pages 27 to 48, text extracted from the copy that the tool saved): every question of 5.2.1 rests on it.
- `help.webex.com`, whole pages with `curl`: `jil5i`, `6thpeb`, `xga73p`, `qbp6ek`, `n0pxtb8`, `n6t5duk`, `c7xdou`, `007u2c`, `nl458ofb`, `nx3i8h5`, `ngybf7w` (5.1.1); `n0xb944`, `nib9o6h`, `njvdjf2` (5.2.1); `nt2lz3d`, `q94e8c`, `n8rhdrd`, `nmug598`, `8j6te9` (5.3.1).

## Doubts

1. **Extension equal to a public number.** `njvdjf2` recommends an outbound dial digit in this case. The Preferred Architecture says that the digit is removed and that the search starts again from the top, where the extension would match again. `route-extension-hides-public-number` asks only for the cause, not for the repair.
2. **Diversion header.** Only the Preferred Architecture says that it comes before the From header (`route-diversion-header`).
3. **SIP response 604** for an external caller who dials an extension: Preferred Architecture only (`route-604-caller-format`). The page gives the code; the reason phrase in the exhibit is the standard one of SIP.
4. **Webcast view.** The table of `qbp6ek` changes often. The two points tested (raise a hand, breakout sessions) should be read again before publication.
5. **Webex Events.** Registration, event app, Onsite check-in and badges come from the release notes `nl458ofb`. No general presentation page was opened.
6. The exhibits are summaries written for the questions, not Control Hub screens. The columns of the report extract use the field names and values of `nmug598`.
7. Points of the C- reports that no question uses: `nt2lz3d` on organizations without the Cisco calling plan, custom call type against a location pattern, default of Chargeable Directory Assistance, no active operating mode, extensions as dial plan patterns.

## Access

- **One slip**: the WebFetch of the Preferred Architecture PDF went out in the same message as three shell commands (local files only). It was the only `www.cisco.com` fetch of this task. No `curl` on that site.
- No refusal. No instruction addressed to an AI was seen in the text read. No git, no sub-agent, no page saved in the repository.

## Chapter to complete / correct

Nothing wrong was found. These tested points are missing:

- **51-webex-suite-call-routing**, section `source-classification`, after "Webex Calling separates them with the number of the caller.": for a forwarded call, the number in the Diversion header is compared before the one in From. Source: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
- **51-webex-suite-call-routing**, section `route-selection`, after "Emergency numbers are tested **before** translation patterns, so no pattern can divert them.": with an outbound dial digit 9, both `911` and `9911` are emergency calls; without it, `9911` is an unknown number. Same source.
- **51-webex-suite-call-routing**, section `route-selection`, table line 4 ("Feature access code, such as a star code"): feature codes come after the translation patterns, so a pattern can keep the codes of the former system. Same source.
- **51-webex-suite-call-routing**, section `screening`, "Webex Calling takes the calls for **External**, and an external caller can't dial an extension.": add that the SIP response is 604. Same source.
- **51-webex-suite-call-routing**, section `webex-suite`, "The webcast view limits attendees to chat, questions and polls": add no raised hand and no breakout session. Source: https://help.webex.com/en-us/article/qbp6ek
- **51-webex-suite-call-routing**, section `webex-suite`, table line Vidcast: with **Open link**, anyone can watch, but a comment needs a free account (https://help.webex.com/en-us/article/n6t5duk). Same table, line Messaging: a user without messaging keeps calls and meetings, but loses spaces and whiteboards (https://help.webex.com/en-us/article/n0pxtb8).
- **54-call-permissions-toll-fraud**, section `prevention-plan`, "**Bulk manage** adds, replaces or removes patterns and codes with a CSV file.": the action REPLACE deletes all the patterns that aren't in the file. Source: https://help.webex.com/en-us/article/nt2lz3d/Outgoing-Calling-Permissions-for-Webex-Calling-Locations
