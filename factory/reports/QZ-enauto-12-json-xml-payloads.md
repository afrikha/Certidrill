# QZ-enauto-12-json-xml-payloads — report (2026-12-22)

10 questions: 1.3.1 ×6 (2, 3, 4, 6, 8, 10), 1.4.1 ×4 (1, 5, 7, 9). Positions 6-10: dragdrop, ordering, multi, multi, single. `check-quiz.ts`: 0 problem, 0 warning.

## Checked by running

- `yangson` 1.7.9 on teaching modules rewritten from the trees of the exhibits (`example-site`, `example-site-poe`, `example-overlay`, `example-overlay-qos`, a deviation module): bodies of questions 4, 5, 6 and 10, the XML of question 7, and the two-case error and corrected entry of question 9. The results agree with the keys.
- Not covered by the tool: order of keys in XML (RFC 7950, 7.8.5), the namespace of the `operation` attribute (RFC 6241, 7.2) and the match between URI and body keys (RFC 8040, 4.5). These were read in the RFC text.
- Question 8 was checked against the tree of RFC 8344 and the chapter, not run.

## Doubts and unverified facts

- pyang and `json2xml` were not run or fetched for this task, because of the instruction on the pyang repository. The message in question 4 is rebuilt from the chapter table (`error at .../uplink/0/addressing - invalid node`) with the full path. The answer follows from RFC 8340 and RFC 7951, not from the message.
- No accepted page documents pyang and `json2xml`, so no question asks for one of their options.
- Question 3: the DevNet page was read with WebFetch, which summarizes. Button names are worth one look in the tool.
- RFC 6241, 7950 and 8040: WebFetch read only the first part of the pages; the sections used were read in the text versions downloaded from www.rfc-editor.org.
- The modules `example-site` and `example-overlay` are fictional. Nothing was sent to a device.
- Points avoided: YANG Patch on IOS XE, RESTCONF with the candidate datastore, an unqualified top-level name as an error, native `description` path, reaction of IOS XE to an unprefixed `operation` (question 9 asks what the RFCs require).

## Chapter and mock exam

- No error found in chapter 12 or in the stems, options and keys of the 27 bank questions of 1.3.1 and 1.4.1 (explanations not reread).
- `enauto-2d-ts-format-restconf-json` (2.6.1) and `enauto-1b-json-show-run-format` (1.3.1) test the same command with the same answer: the bank could keep one.
