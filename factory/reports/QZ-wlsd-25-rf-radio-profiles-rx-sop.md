# QZ-wlsd-25-rf-radio-profiles-rx-sop — quiz of chapter 25 (2026-12-23)

File: `content/wlsd/quizzes/25-rf-radio-profiles-rx-sop.yaml`. `check-quiz.ts`: 0 problem, 0 warning.

- 10 questions: single 7, multi 2, dragdrop 1. Objectives: 2.3.2 six, 2.3.3 four. Difficulty 1, 1, 2, 2, 2, 3 × 5.
- Right answers of `single`: a 1, b 3, c 1, d 2. The right answer is the longest option in 1 of 7.
- Arithmetic redone: power of the hotel floor, thresholds of the plenary room, power window of the library (10 to 12 dBm), margins of the four stands.

## Sources read (WebFetch, extracts)

RX-SOP and configuration model chapters of the 17.18 guide; best practices guide of the 9800 (characters 200,000 to 300,000); design guide for large public networks (first 100,000 characters).

## Doubts

- `wlsd-qz-25-05` and stand West in `wlsd-qz-25-10`: "the threshold doesn't change what the clients hear" follows from the definition of RX-SOP (a receive setting of the access point radio). No Cisco page read says it in these words; the chapter teaches it.
- `wlsd-qz-25-08`: the two margins (2 and 3 dB) are rules of the customer, given in the stem, not Cisco values.

## Neighbors to compare

- `wlsd-qz-25-10` with `wlsd-2c-halls-worth-tuning`: here the thresholds exist already and are corrected.
- `wlsd-qz-25-09` with `wlsd-2c-rate-raised-neighbor-unchanged` and `wlsd-2c-cold-store-keeps-twelve`: here rate and power are chosen together, within a window.

## Chapter to complete / correct

- **25-rf-radio-profiles-rx-sop**, section `rx-sop`, sentence "`auto` and a custom value also exist.": already reported by Q-wlsd-2c. Confirmed today: "The "Auto" setting effectively disables RxSOP". Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html
- Nothing else found.

## Access and rules

- Every www.cisco.com WebFetch was alone in its message. No refusal, no instruction addressed to an AI in what was read. No git command, no sub-agent, no page saved in the repository.
