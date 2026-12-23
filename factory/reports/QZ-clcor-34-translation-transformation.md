# QZ-clcor-34-translation-transformation — quiz, CLCOR (2026-12-23)

`content/clcor/quizzes/34-translation-transformation.yaml`: 10 questions, all on 3.3.2. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 2 of the 6 `single` questions (one is a tie). Masks, discards and prefixes were recomputed with a short script (arithmetic only).

## Sources read (www.cisco.com with WebFetch, which returns extracts)

- System Configuration Guide 15: call routing (`chapter_010010`), calling party normalization (`chapter_010110`).
- Validated design 12.x, call control (characters 0 to 200,000).
- System Guide 4.2(1), route plans; Troubleshooting Guide 12.5(1), dial plans.

## Doubts and choices

- **A mask is aligned on the right**: taught by the chapter; no page read explains it character by character.
- **Closest transformation pattern** (10): the stem states the rule, because no page read says it (same choice as `clcor-3b-tp-closest-transformation`).
- **Transformation calling search space at None**: the guide says so for the calling party ("does not get applied"). Question 02 applies it to the called party, as the chapter does.
- **Fixed calling search space that opens one foreign number** (05), **two translations in a row** (07) and **dialing habits of London and Dublin** (09, 10) apply the documented rules; they aren't Cisco examples with these numbers. The exhibits give every format.
- **Phone that keeps the +E.164 number in its log** (08): documented as possible; the stem says that the phones do so.
- Closest mock-exam questions: `clcor-3b-tp-dd-need-to-tool` (06 starts from faults), `clcor-3b-tp-two-translations-chain` and `clcor-3b-tp-trace-national-to-internal` (07), `clcor-3b-tp-device-pool-css-inherited` (04 is the opposite case).

## Access

- Every www.cisco.com WebFetch was alone in its message. No curl on that site, no git, no sub-agent, no refusal, no instruction addressed to an AI in what was read.

## Chapter to complete / correct

No error found. Optional: section `transformation-patterns`, after "with the transformation CSS set to **None**, nothing is transformed", say that the CSS of a roaming device pool replaces that of the device within the same device mobility group. Source: https://www.cisco.com/c/en/us/td/docs/voice_ip_comm/cucm/admin/15/systemConfig/cucm_b_system-configuration-guide-15/cucm_b_system-configuration-guide-14_chapter_010110.html
