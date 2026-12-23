# QZ-clcor-51-webex-suite-call-routing — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/51-webex-suite-call-routing.yaml`: 10 questions. Objectives: 5.1.1 (2), 5.2.1 (8). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in none of the 6 `single` questions.

## Sources read

- Cisco Preferred Architecture for Webex Calling (August 2025): PDF saved by WebFetch, section "Call Routing" read in full as text.
- help.webex.com, whole pages: jil5i, xga73p, 6thpeb, 007u2c, n6t5duk, nx3i8h5, n0xb944, nib9o6h, nt2lz3d, pxtu15, njvdjf2.

## Doubts and choices

- **Order of the routing**: the whole of 5.2.1 rests on the Preferred Architecture, the only document found that gives the full order (already noted by C-clcor-8 and Q-clcor-5a).
- **Extension dialed after the outbound dial digit** (03): follows from the documented algorithm (the digit is removed, then the search starts again from the top). The document has no example with an extension.
- **Unknown extension as the caller** (09): the document gives the three conditions. The option about Paris is wrong because the setting of the location of the trunk decides.
- **Four-digit numbers** (07, 08): 4777 and 60 aren't valid in the national plan of the United States. The exhibits show that nothing else matches.
- Question 07 names Unified CM, public lines and one trunk: it repeats two refusals of `clcor-5a-route-screening-rejects`, but asks for the reason of four refusals, two of which come from other steps.
- Other close questions: `clcor-5a-route-colleague-abroad-internal` (10 uses a dial plan and a second call that is refused), `clcor-5c-tp-same-digit-two-levels` (08), quiz 53, question 08 (destinations of dialed numbers).

## Access

- The only www.cisco.com WebFetch was alone in its message. help.webex.com was read with `curl` and its own User-Agent. No refusal, no git, no sub-agent, no page saved in the repository. No instruction addressed to an AI in what was read.

## Chapter to complete / correct

- **51-webex-suite-call-routing**, section `route-selection`, table line 5 "**Extension**, then location prefix plus extension, then telephone number, **in Webex Calling**": optional. Add that a number dialed with the national prefix is already compared with the telephone numbers of Webex Calling here, before the lookup in the national plan. Source: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
- Same section, table line 1 "**Emergency number** of the caller's country": more exact, the country of the caller's **location**. Same source.
- Section `webex-suite`: the page jil5i lists Calling, Meetings, Messaging, Slido, Webinars and Webex Events (formerly Socio), and names Vidcast for free users only; the chapter and the mock-exam questions count Vidcast in the suite. Check the list during the correction pass: https://help.webex.com/en-us/article/jil5i/Webex-Suite
