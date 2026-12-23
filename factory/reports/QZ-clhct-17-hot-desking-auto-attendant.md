# QZ-clhct-17-hot-desking-auto-attendant: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/17-hot-desking-auto-attendant.yaml`, 10 questions.

- Objectives: 1.6.1 three questions (2, 4, 8), 1.6.2 seven (1, 3, 5, 6, 7, 9, 10).
- Types: single 8, dragdrop 1, multi 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Exhibits in questions 7 to 10.
- The right answer is the longest option in 1 of the 8 `single` questions. Positions: d, a, b, c, a, b, d, d.
- Check: `npx tsx factory/check-quiz.ts clhct 17-hot-desking-auto-attendant` gives 0 problem, 0 warning.
- The mock-exam questions of 1.6.1 and 1.6.2 and the CLCOR quiz of chapter 52 were read first. Nearest neighbours: question 6 and `clhct-1d-cq-overflow-and-stranded` (two of the four settings, other cases); question 4 and `clhct-1d-hd-voice-portal-two-options` (there, the voice portal has a number and other options are off).

## Pages read

All with `curl`, code 200: `https://help.webex.com/en-us/article/` + `eb1du4`, `n6fhptq`, `32gfts` (hoteling), `nsioxoi`, `o6rfjeb`, `nzkg083`, `n6wyx8t`. No www.cisco.com page.

## Doubts

1. Question 7 uses a rule of `nzkg083` that isn't in the chapter: when the stranded policy is **Night Service** and this service isn't enabled, the callers remain in the queue. The exhibit shows that the service is off.
2. Question 9 uses **Advance when busy** (`o6rfjeb`), which isn't in the chapter: when it is off, a call can advance to a busy member who has call waiting.
3. Question 10 doesn't depend on the order of the queue policies (point to be read again in the bank): only one policy applies in the exhibit.
4. No question on the time zone of a service, on the order of the forwarding rules, on hoteling periods or on skills with **Simultaneous**.

## Chapter to complete / correct

Chapter `17-hot-desking-auto-attendant`, optional additions:

- Section `hunt-group-queue`: **Advance when busy**. When it is off, the group can present a call to a member who is on a call and has call waiting. Source: https://help.webex.com/en-us/article/o6rfjeb
- Section `hunt-group-queue`, table row "All agents signed out": the actions of **Stranded Calls** (leave in queue, voicemail, transfer, night service, ringing, announcement), and the fact that the action **Night Service** has no effect while this service is off. Source: https://help.webex.com/en-us/article/nzkg083
- Section `hunt-group-queue`: the option **Route to call queue voicemail** gives a fast-busy tone if the voicemail of the queue is off. Same source.
- Section `hot-desk-only`: the user who signs in needs a Webex Calling licence there too. The chapter says it for workspaces only. Source: https://help.webex.com/en-us/article/n6fhptq

No sentence of the chapter was found wrong beyond the points already listed in the Q-clhct-1d report. No instruction addressed to an AI was noticed in the pages.
