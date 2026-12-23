# QZ-clhct-53-interworking-dial-plans — end-of-chapter quiz (2026-12-23)

`content/clhct/quizzes/53-interworking-dial-plans.yaml`: 10 questions, all 5.2.1 (single 7, multi 1, ordering 1, dragdrop 1). Check: 0 problem, 0 warning. Correct positions of the `single` questions: a, c, d, c, b, b, d. The correct option is the longest in 1 of 7 (question 10, four options of equal length).

Decisions tested: routing prefix inside an ESN, object that holds the premises ranges, missing ESN pattern in the dial plan, only location that needs unknown extensions, free routing prefix, class of a forwarded call, order of the tests of a class, calls that reach the right phone during a move, result of four calls on one trunk, complete configuration for three requirements. Compared with the 27 questions of 5.2.1: none has the same decision and answer. Closest neighbours: question 3 and `clhct-5b-site-prefix-fails-from-webex` (there, the call arrives on Unified CM and a calling search space is wrong; here, it never leaves Webex Calling).

## Pages read

- `https://help.webex.com/en-us/article/`: `n0xb944`, `pxtu15`, `x3f0tm`, `nqojzwt`, `nqijxlv`, `jr1i3r`, `nib9o6h`, with `curl` (200).
- Cisco Preferred Architecture for Webex Calling (August 2025), one WebFetch alone in its message. The tool gave no text but saved the PDF outside the repository; it was read with `pdftotext`.

## Doubts

- Questions 6, 7 and 9 rest on the Preferred Architecture alone for the class of a call (decision tree, precedence of `Diversion`, table of allowed destinations). The request of question 6 is built from this rule, not copied from a page.
- Question 9 uses a route list for users of an on-premises system: the Architecture reserves it for a dedicated offer, `x3f0tm` opens it to any on-premises PBX. The exhibit shows the route list, so the class is certain.
- Question 8 rests on the best match of Unified CM between a line and a wider route pattern, described in `nqojzwt`.
- No question uses the caller ID sent when a location has no routing prefix: the Architecture contradicts itself (see below).

## Chapter to complete / correct

- Section `caller-id`, sentence "If the user has no extension, or the location no routing prefix, Webex sends a +E.164 number according to the caller ID settings of the user.": the text of the Architecture says this, but the note under its Table 6 says that without a location prefix "only the user's extension is used as caller ID". Keep the first half (no extension) and leave out the case without a prefix, or say that the prefix must be set. Source: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
- Section `class-of-call`, optional addition to the table of destinations: an External caller can't reach a number of a dial plan either, so Webex Calling can't pass a call from the premises PSTN to Unified CM. Source: same document, Table 5.
