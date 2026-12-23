# FIX-clcor-course-5: correction pass, CLCOR chapters 51 to 59 and their quizzes (2026-12-23)

`WX/` = `https://help.webex.com/en-us/article/`; `DV/` = `https://developer.webex.com/`; `PA` = `https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf` (August 2025).

Checks at the end: `check-cert.ts clcor` 0 problem; `check-quiz.ts clcor` 40 files, 0 problem, 0 warning; `content:validate -- --cert clcor` 0 problem, 0 warning. Ids, objectives, types, difficulty, section markers and `status: draft` unchanged. No answer key changed.

## Changed files

Chapters (`content/clcor/course/chapters/`):

- `51-webex-suite-call-routing`: **corrected**: route lists also serve the company's own telephone system (PSTN trunking), not only a Dedicated Instance; a caller in a route list is classified as a User and may use the PSTN; key points; Vidcast no longer in the list of the suite; emergency numbers of the country of the caller's location. Added: Diversion before From, 9911, feature codes after translation, national prefix in line 5, response 604, limits of the webcast view, Open link, user without messaging. PA, WX/x3f0tm, WX/jil5i, WX/qbp6ek, WX/n6t5duk, WX/n0pxtb8
- `52-locations-numbers-operating-modes`: **corrected**: repair of the time zone of a service (pages disagree, said in the text); mode without a schedule outside the scheduled hours (the page contradicts itself, said in the text); the reason given for enforcing the outbound dial digit removed (the help page and PA differ). Added: the three amber cases, switch of several services, flag of a service, numbers of a deleted location, numbers during a change to the Cisco PSTN, emergency callback number, national number that begins with the dial digit, digit different from the steering digit, move of a user with the number, toll-free numbers. WX/fozeml, WX/n5dkowx, WX/njvdjf2, WX/ajh6iy, WX/nzqvtyq, WX/pxtu15, WX/h68cdcb, WX/g1gtsdb
- `53-trunks-dial-plans-translation`: Unified CM users and the cloud PSTN reworded with the route list. Added: equal counts, calls not translated, level fixed after creation, wildcard certificates, A record, trunk in use, Dual Identity Support, caller ID format, call forwarding and single number reach. WX/nib9o6h, WX/n0xb944, WX/t9xctu, WX/x3f0tm, PA
- `54-call-permissions-toll-fraud`: added REPLACE and the columns of the CSV file, Reset All, incoming call permissions, message of the call intercept. WX/nt2lz3d, WX/q94e8c, WX/n8rhdrd
- `55-cloud-meetings`: added hyphen rule, no host license left, security groups, Override participant settings, phone number and PIN, two organization IDs, joining without pressing 1, code 608. WX/naqlzeu, WX/n3ijtao, WX/n5uf91x, WX/ov50hy, WX/nlapmibb, WX/n8pgczj, WX/5suuxb
- `56-cloud-messaging`: **corrected**: the key point "doesn't remove existing members" is now limited to External Communication; Internal Communication can remove members and make direct spaces read-only. Added: CSV import, public spaces, announcement mode, compliance officer given by another administrator, search in a space of another organization. WX/ne9iydeb, WX/agrt8, WX/6kmeef, WX/n0wbhrz, WX/nr70c1m
- `57-webex-apis-webhooks`: Call Controls Members for service apps, third-party control, Dial, region of the call records (451), `spark:all`, new client secret, compliance scopes, `authorizerOrgId`, change of an app, 400 on a created person, fields of a webhook that an update ignores, `hostEmail` with `ownedBy`, Events API, permanent deletion of a recording, interest registration, creator deleted, `id` of the envelope, 404 after a meeting event. DV/calling/docs/call-control, DV/calling/docs/api/v1/call-controls, DV/calling/docs/api/v1/call-controls/dial, DV/calling/docs/api/v1/reports-detailed-call-history, DV/admin/docs/integrations, DV/admin/docs/integration-scopes, DV/admin/docs/service-apps, DV/admin/docs/api/v1/people/create-a-person, DV/docs/api/v1/webhooks/update-a-webhook, DV/admin/docs/register-and-manage-webhooks, DV/admin/docs/receive-and-verify-webhooks, DV/admin/docs/webhook-event-reference, DV/compliance/docs/compliance-events
- `58-cloud-users`: **corrected**: the read-only administrator doesn't see the log of the administrators' actions. Added: domain priority, nested groups, expressions, capital letters, order for two domains, 409 `uniqueness`, guided application, deleted user and emptied attribute, security activity administrator, advanced troubleshooting access, PSTN permission group, direct read-only role. WX/zqvufbb, WX/3211gv, WX/d3p9vfb, WX/fs78p5, WX/x7l1qbb, https://www.rfc-editor.org/rfc/rfc7644.txt
- `59-cloud-connected-hybrid`: limits of the short calls, failed and dropped calls, code of a node, pause and deletion, detailed traces, user ID mappings, rollback of a connector, `@webex` and `@meet`, resource group, port 5062, one calendar source, order and trial of Hybrid Data Security, key of another organization, private meetings. WX/nfeu3q7, WX/ntm7wvk, WX/nzt6c0b, WX/n8xe443, WX/14611x, WX/nec4qs7, WX/n6cwujdb, WX/jja499, WX/cy2l2z, WX/n5hs5mg, WX/2r5gv7

Quizzes (`content/clcor/quizzes/`):

- `51`: 01 and 04, "Webex service" instead of "service of the Webex Suite" (Vidcast is an option), reference for Vidcast in 04. WX/jil5i, WX/n6t5duk. 07, exhibit "Route lists: none" instead of "Dedicated Instance: none", explanation and second reference: the answer depends on it. WX/x3f0tm
- `52`: 06, explanation of the wrong item no longer rests on the disputed behavior of a mode without a schedule. WX/fozeml
- `57`: 03, the stem says that the API offers third-party call control only. DV/calling/docs/api/v1/call-controls
- `59`: 01, the stem says that the calling service stays on the premises. WX/jv0u1db

`53`, `54`, `55`, `56`, `58`: no change. For the points that their QZ reports list as doubts, the deciding fact is in the stem, in the exhibit or in the chapter. Bank questions: none changed.

## Not confirmed / left as is

- Only in PA: Diversion before From, response 604, 9911, uniqueness of a dial plan pattern, `X` preferred to `!`, single number reach.
- Route lists: PA (August 2025) limits them to a Dedicated Instance, and WX/n0xb944 says without condition that premises users can't access the cloud PSTN. WX/x3f0tm (November 2025) documents PSTN trunking for them: the chapters follow this page. It supports Cloud Connected PSTN and Local Gateway, and doesn't list the Cisco PSTN. The add-on license isn't mentioned in the chapter.
- Time zone of a service after its creation: WX/njvdjf2 (editable) against WX/ajh6iy (not editable).
- Mode without a schedule: two statements in WX/fozeml. No question depends on it.
- Extension equal to a national number: WX/pxtu15 recommends the outbound dial digit, PA restarts the search after its removal. Left out.
- Vidcast in the paid suite: not in WX/jil5i. FIX-clcor-bank-cloud found it in the Webex Wholesale data sheet, not opened again here.
- Synchronized group objects with manual SCIM: the table of WX/3211gv says yes, its text and its note say that only the guided application does it. The chapter follows the text and the note.
- Quiz 58, question 06: the limited life of the token is on WX/3211gv; the `401` is in the question.
- Quiz 54, question 07: comparison of two products, not a table from Cisco. The explanation gives the difference in scope.

## Length

Words by `wc -w`, tables and code included: 51 about 2,390, 52 2,400, 53 2,320, 54 2,240, 55 2,270, 56 2,150, 57 2,320, 58 2,410, 59 2,470. Most are above the 2,200 guideline: most additions are tested by a bank or quiz question.

## Access

www.cisco.com: one WebFetch (PA), alone in its message; the tool couldn't decode the PDF, and the text was extracted from the copy that it saved. The other pages answered 200. No refusal. No instruction addressed to an AI noticed in the parts read. The long pages were read by keyword around the points tested, not from end to end.

## Priority for the human review

- Chapter 51, route lists and PSTN trunking (steps 1 to 3): recent feature, and older Cisco pages say the contrary.
- Chapter 52, time zone of a service and mode without a schedule: contradictions between Cisco pages.
- Chapter 56, enforcement of Internal Communication: the page says "typically".
- Quiz 51, question 07: new line in the exhibit.
