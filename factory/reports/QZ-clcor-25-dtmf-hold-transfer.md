# QZ-clcor-25-dtmf-hold-transfer — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/25-dtmf-hold-transfer.yaml`: 10 questions. Objectives: 2.2.3 (4), 2.2.4 (6). Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 1 of the 7 `single` questions.

## Sources read

- RFC 3261 (14.2), 3264, 3515, 4733 and 5589 (section 6.1), text files of www.rfc-editor.org.
- www.cisco.com with WebFetch, which returns extracts: DTMF Relay and Dynamic REFER Handling (CUBE guide, IOS XE 17.6 onwards), tech notes 200412 (DTMF on CUBE), 118708 (MTP allocation) and 116392 (music on hold through CUBE).

## Doubts and choices

- **KPML and `rtp-nte` on the same leg**: no question depends on their order, as the pipeline notes ask.
- **No dial peer for the `Refer-To` target** (07): the page doesn't say what CUBE answers. The stem says only that no INVITE leaves CUBE1.
- **Offer after `inactive`** (10): note 116392 speaks of devices that can't give a full send-receive offer after the inactive step, and RFC 3261 (14.2) asks for an offer as for a new call. The trace is written for the question.
- **MTP and KPML** (06): note 118708 is old. Only the principle is used: no common method, an MTP; a common method, none.
- Closest mock-exam questions: `clcor-2b-resume-answer-recvonly` and `clcor-2b-hold-inactive-step-missing` (10 has the second step refused during the hold), `clcor-2b-transfer-consume-refer` (07 has the mode right and one dial peer missing), `clcor-2b-dtmf-debug-for-events` (09 locates the fault), `clcor-4a-dtmf-inband-tones-to-events` (one line of the matching in 06).

## Access

Every www.cisco.com WebFetch was alone in its message. No curl on that site, no refusal, no git, no sub-agent, no instruction addressed to an AI.

## Chapter to complete / correct

- **25-dtmf-hold-transfer**, section `dtmf-negotiation`: "For NTE, use `debug voip rtp session named event`." Tech note 200412 writes the command with a hyphen: `debug voip rtp session named-event`. The mock-exam question `clcor-2b-dtmf-debug-for-events` has the same form without the hyphen. Source: https://www.cisco.com/c/en/us/support/docs/unified-communications/unified-border-element/200412-DTMF-Relay-and-Interworking-on-CUBE.html
- **25-dtmf-hold-transfer**, section `dtmf-negotiation`: "`debug ccsip messages` shows KPML and INFO, but not NTE". Optional: the digits of an unsolicited NOTIFY are binary, so this debug doesn't show them either (`debug ccsip all` or a capture does). Same source.
