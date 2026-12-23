# QZ-spcor-51-apis-rest-scripts — end-of-chapter quiz, SPCOR, chapter 51

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/51-apis-rest-scripts.yaml`: 5.1.1 (01, 03, 05, 07), 5.2.1 (02, 04, 06, 08, 09, 10). Types: 5 single, 3 multi, 1 dragdrop, 1 ordering.

- Check: `npx tsx factory/check-quiz.ts spcor 51-apis-rest-scripts` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, c, d, a, b. The right answer is never the longest option.
- The Python extracts parse; the conditions of 06 were run with the values of the table (0/0/2 and 0/0/4). Nothing was run against a router.
- Compared with the 13 bank questions of 5.1.1 and the 17 of 5.2.1. Nearest neighbors: `spcor-5a-api-xr-second-client` (05 adds the orchestrator as a second way), `spcor-5a-scr-count-requests` (08 asks for the order of the lines and the place of `raise_for_status()`), `spcor-5a-scr-done-not-tested` and `spcor-5a-scr-dd-line-roles` (10 combines three faults).

## Sources (read 2026-12-23)

RFC 6242, 7950, 8040, 9110 (text); `requests` documentation (quickstart, advanced); Python `urllib.parse`; NSO northbound APIs; draft-openconfig-rtgwg-gnmi-spec-01 (expired draft); IOS XE 17.18 RESTCONF page and ASR 9000 gRPC page 26.x (first 100,000 characters), extracts by WebFetch.

## Doubts

- 04 and 09: the codes 415 and 409 come from RFC 8040 and RFC 9110 and are given in the stem or the exhibit; the IOS XE page shows only success codes.
- 09: that the router executed the first request follows from the log and from the facts of the stem (new interface, nobody else on the router). RFC 9110, section 9.2.2, describes the case for `PUT`.
- 10: the loss of the addresses with `PUT` follows from RFC 8040 (replacement of the resource); it wasn't checked on a router.
- 05: the IOS XR routers "offer NETCONF and gRPC, but not RESTCONF" is a fact of the stem.
- 07: `Subscribe` is in the gNMI draft; the first part of the Cisco gRPC page doesn't name the four procedures.

## Chapter to complete / correct

- `51-apis-rest-scripts`, section `script-faults`, line "403 | Known user, action not authorized": Q-spcor-1c already reports that RESTCONF can answer 401 for an operation that isn't authorized. No question of this quiz rests on 401 against 403. Source: https://www.rfc-editor.org/rfc/rfc8040.txt
- Same chapter, section `script-loop`, sentence "`quote` turns the slashes of the name into `%2F`": only with `safe=''`, because the default value keeps the slash (used by 10, option b, whose explanation gives the rule). Source: https://docs.python.org/3/library/urllib.parse.html

## Access and rules

Every www.cisco.com WebFetch was alone in its message. No `curl` on that site, no refusal. The NSO page carries an "AI assistant" menu and a link to an index for AI tools (`llms.txt`): treated as data, not followed. No git, no sub-agent, no page saved in the repository.
