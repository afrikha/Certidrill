# QZ-clcor-23-sip-calls — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/23-sip-calls.yaml`: 10 questions, all on 2.2.1. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is never the longest option in the `single` questions.

## Sources read

- RFC 3261 (sections 9, 12.2.1.1, 13.2.2.4, 13.3.1.4, 15.1, 17.1.1, 21.1, 21.4.25, 22.2, 22.3) and RFC 7989 (section 7), text files of www.rfc-editor.org.
- No www.cisco.com page was needed.

## Doubts and choices

- **Traces** are written for the questions. They aren't copies of real traces.
- **CSeq after a challenge** (05, 09): the RFC says that the number must rise. Real devices are supposed to follow it; the exhibit shows it.
- **Crossing of CANCEL and 200 OK** (08): RFC 3261 lets the called side answer the CANCEL with 200 or 481, so the stem leaves this response out.
- **Address in `Contact` on the inside of CUBE** (10): that Unified CM can't reach the outside interface is written in the exhibit. No IOS XE command is asked.
- Closest mock-exam questions: `clcor-2a-sip-contact-private` and `clcor-2a-sip-ack-after-200` (07 asks which messages a firewall rule blocks, 10 compares the two sides of CUBE), `clcor-2a-sip-who-ended` (there a person hangs up, in 10 CUBE ends the call), `clcor-2a-sip-invite-no-response` (03 has a `100 Trying`), `clcor-2a-sip-session-id-match` (09 counts the calls).

## Access

No refusal, no git, no sub-agent, no instruction addressed to an AI.

## Chapter to complete / correct

- **23-sip-calls**, section `headers`, table line `Via`, column "What to check": "An address that the other side can't reach". To qualify: a server that receives a request from another address than the one in `Via` adds a `received` parameter and sends the response to that address (RFC 3261, sections 18.2.1 and 18.2.2, https://www.rfc-editor.org/rfc/rfc3261.txt). The wrong address in `Via` alone thus doesn't always stop the responses. No question rests on it.
