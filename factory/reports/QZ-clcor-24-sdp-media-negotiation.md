# QZ-clcor-24-sdp-media-negotiation — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/24-sdp-media-negotiation.yaml`: 10 questions, all on 2.2.2. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is never the longest option in the `single` questions.

## Sources read

- RFC 3264 (sections 5.1, 6, 6.1, 8.4), RFC 3262 (section 5), RFC 4568 (section 8.3) and RFC 6184 (sections 6.2 and 8.2.2), text files of www.rfc-editor.org.
- No www.cisco.com page was needed: no question asks for a command or a setting of Cisco.

## Doubts and choices

- **SDP extracts** are written for the questions. They aren't copies of real traces.
- **H.264** (09): the level of format 99 is one that the room device supports, so the answer keeps the whole configuration. The case of a lower level is left out, because RFC 6184 then asks for another payload type number in the answer.
- **Keys on a TCP hop** (10): that Unified CM passes the keys without a change is written in the exhibit.
- **488 and crypto suite** (06): the text gives the common codec and a single `a=crypto` line; the other causes of the list don't fit.
- Closest mock-exam questions: `clcor-2b-hold-valid-answer` (03 has the opposite direction and another answer), `clcor-2b-sdp-h264-mode-refused` (there no format is usable, in 09 one is), `clcor-2b-sdp-answer-line-count` (07 has the right number of lines and two other errors), `clcor-2b-sdp-ord-delayed-offer` (08 uses `100rel`), `clcor-2b-sdp-video-port-zero` (one line of the matching in 06).

## Access

No refusal, no git, no sub-agent, no instruction addressed to an AI.

## Chapter to complete / correct

- **24-sdp-media-negotiation**, section `video`: optional. After "The profile and the packetization mode must be **the same on both sides**; only the level may differ.", say that an answer with another level also uses another payload type number, because a number of the offer may be repeated only with exactly the same configuration. Source: https://www.rfc-editor.org/rfc/rfc6184.txt , section 8.2.2.
