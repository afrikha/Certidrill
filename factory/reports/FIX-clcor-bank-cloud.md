# FIX-clcor-bank-cloud: correction pass, CLCOR domain `cloud`, batches 5a to 5f (2026-12-23)

276 questions read in full, their deciding facts compared with the source pages (some pages by keyword search, not read from end to end), 10 files changed: 5 for one rule missing from the question, 1 rewritten as a near-duplicate, 1 label corrected, 3 for the scope of a product name. No wrong answer key found. No retired product is a correct answer. Ids, objectives, types, difficulty and `status: draft` are unchanged.

Checks: `npm run -s content:validate -- --cert clcor`: 1102 question files, 0 problem(s), 0 warning(s). `CERT=clcor npx tsx factory/validate.ts --prefix clcor-5`: 276 files, 0 problem(s). Correct answer strictly the longest option: 42 of 201 single questions (21 %).

`WX/` = `https://help.webex.com/en-us/article/`; `PA` = `https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf` (August 2025).

## Changed files

Route lists. With PSTN trunking, a route list lets on-premises callers use the PSTN of Webex Calling, and it is tested before the dial plans when a call from a trunk is classified. The questions now say that there is none:

- `clcor-5a-route-pbx-phones-to-mobile`: without this condition, a route list was a possible solution. Stem, explanation, second reference. WX/x3f0tm
- `clcor-5a-route-screening-rejects`: same (premises caller to a virtual extension). WX/x3f0tm
- `clcor-5a-route-classify-source`: stem. PA
- `clcor-5a-route-between-two-pbx`: line "Route lists (none)" in the exhibit. PA
- `clcor-5a-route-diversion-header`: same line in the exhibit. PA

Others:

- `clcor-5a-fraud-user-intercept-overrides`: the bold label was the one of a location or a workspace. For a user, Control Hub shows another label ("Allow only local outgoing calls"), which the page explains as national calls only. The stem now describes the effect, without a label. WX/n8rhdrd
- `clcor-5a-suite-service-per-need`: Vidcast is a correct match, but WX/jil5i lists it only in the suite of free online users. The stem speaks of the Webex services, not of the Webex Suite subscription; reference added for Vidcast. WX/n6t5duk
- `clcor-5a-suite-project-between-meetings`, `clcor-5a-suite-workshop-everyone-talks`: Vidcast is a wrong option there; "Webex service" instead of "part / service of the Webex Suite". WX/jil5i
- `clcor-5d-perm-city-calls-only`: rewritten. It had the same decision as `clcor-5a-fraud-three-approved-numbers` (type on Block, pattern on Allow). It now asks what National on Block does to a call within the local area code. WX/nt2lz3d

## Doubts of the batch reports, settled without a change

- `5a-suite-webcast-view-limits`: raising a hand and breakout sessions are still absent from the webcast view; polls, questions and registration are present. WX/qbp6ek
- `5c-rg-*`: causes of a new attempt (5xx, timeout), exceptions 403, 404 and 486, trunk skipped after a failed OPTIONS check, trunk in several route groups. PA
- `5c-tk-no-inbound-rule`: the two pages agree that no inbound rule is written: the pinholes come from the outgoing registration. PA, WX/t9xctu
- `5d-meet-stop-pstn-retry`: 608 stops the second attempt through the PSTN. WX/5suuxb
- `5e-cap-live-wallboard`: `ownedBy: org` on `telephony_calls` is documented for service apps, and no interest registration is needed for the calls of people. https://developer.webex.com/calling/docs/call-control
- `5e-dc-active-before-sign-in`: single sign-on, verified domain, emails turned off; claiming the domain is optional. WX/zqvufbb
- `5e-cap-who-can-be-controlled`: the page excludes service apps, but the question speaks of users who approve the application. https://developer.webex.com/calling/docs/api/v1/call-controls
- `5f-ccuc-one-cluster-without-data`: a time difference can cause the data to be discarded. WX/55mug2
- `5f-rbac-dd-role-for-task`: the read-only role still has no mark on the line of the audit log. WX/fs78p5
- `5f-hyb-mutual-tls-on-5061`: port other than 5061 recommended, 5062 as the example. WX/jja499
- `5f-hyb-private-meeting-cluster-full`: overflow to the other Video Mesh clusters only. WX/2r5gv7

Reference titles: compared by script with the pages of help.webex.com, no difference. For developer.webex.com, the browser title is often only the name of the section, so the title of the article is used on purpose.

Access: the pages cited outside www.cisco.com answered 200. One WebFetch on the Preferred Architecture and one on the Webex Wholesale data sheet, each alone in its message. No refusal, no instruction addressed to an AI noticed.

## Not confirmed / left as is

- Only in the Preferred Architecture: Diversion header before From, response 604, responses that cause a new attempt, uniqueness of a dial plan pattern. The help pages read don't contradict it.
- Time zone of an auto attendant, a call queue or a hunt group after its creation: WX/njvdjf2 and WX/ajh6iy contradict each other. No question depends on it.
- Extension equal to a public number, repaired with an outbound dial digit: the help page and the Preferred Architecture don't say the same thing. The question asks only for the cause.
- `5d-meet-consultant-on-company-pc`: WX/nlapmibb gives two behaviors for another organization ID, according to the client. The stem names the client and says that the sign-in works.
- **Restrict external file sharing** is described in two ways in WX/pesuw. No question uses the name.
- `5e-auth-spark-all`: the code 403 for a missing scope comes from the general table of codes, not from the page of the operation. The scope decides the answer.
- `5f-scim-conflict-answer`: 409 `uniqueness` comes from RFC 7644 only. The stem speaks of "a cloud service".
- `5a-route-old-feature-code`: translation patterns don't apply to a few codes (Call Bridge, Call Retrieve, Push Notification Retrieval, WX/nib9o6h). The code of the question is generic, so the answer stays right.
- Vidcast in the Webex Suite: WX/jil5i doesn't list it in the paid suite, but the Webex Wholesale data sheet of July 2026 includes it. No question depends on it any more.
- Close pairs kept, because the objective or the decision differs: `5a-fraud-rank-patterns` and `5c-tp-rank-by-count`; `5c-tp-equal-counts` and `5d-perm-equal-count-tie`; `5a-fraud-test-without-calling` and `5c-tp-see-all-patterns`; `5a-route-emergency-not-translated` and `5c-tp-calls-concerned`; `5f-rbac-limits-of-full-administrator` and `5d-msg-officer-role-self`. No pair has opposite answers.

## Priority for the human review

- `clcor-5a-route-pbx-phones-to-mobile`, `clcor-5a-route-screening-rejects`: route lists are a recent feature, and the wording of the condition is ours.
- `clcor-5d-perm-city-calls-only`: new question, not reviewed by anybody else.
- `clcor-5d-meet-consultant-on-company-pc`: the source page can be read in two ways.
- `clcor-5a-route-diversion-header`, `clcor-5a-route-604-caller-format`: one source only.
- `clcor-5e-dc-nested-group-filter`: the source text is badly written; the answer rests on its example.
- `clcor-5f-rbac-dd-role-for-task`: a second answer would appear if Cisco gave the audit log to the read-only role.
- `clcor-5a-suite-webcast-view-limits`: the table of features changes often.

## Chapter to complete / correct

- **51-webex-suite-call-routing**, "Two more tests exist: the route list, between 5 and 6, only with a Dedicated Instance, and ranges of virtual extensions, after the dial plans.": out of date. PSTN trunking also uses route lists, with an on-premises system: https://help.webex.com/en-us/article/x3f0tm
- **51**, list of the conditions for the class Premises (after "the caller's number matches a pattern of a dial plan that uses this trunk, directly or through a route group;"): add that a caller's number found in a route list is tested first and gives access to the PSTN of Webex Calling. Sources: PA, and the page above.
- **51**, quiz, exhibit with the line "Dedicated Instance      none": to read again with the same rule; add a line for route lists if the answer depends on it. Same source.
- **51**, key point "The Webex Suite: Calling, Meetings, Messaging, Webinars, Slido, Vidcast and Events, in the Webex App and Control Hub.": Cisco's page doesn't list Vidcast in the paid suite: https://help.webex.com/en-us/article/jil5i/Webex-Suite
