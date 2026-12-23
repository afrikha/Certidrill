# QZ-wlsd-28-high-density-design — quiz of chapter 28 (2026-12-23)

File: `content/wlsd/quizzes/28-high-density-design.yaml`. `check-quiz.ts`: 0 problem, 0 warning.

- 10 questions, all on 2.5.1: single 7, multi 2, dragdrop 1. Difficulty 1, 1, 2, 2, 2, 3 × 5.
- Right answers of `single`: a 1, b 3, c 1, d 2. The right answer is the longest option in 0 of 7.
- Arithmetic redone: link levels of the two positions (path loss 83 and 71 dB), radios of the five halls, leases of the show, coverage and capacity of the stand, radios of the four plans.

## Sources read

WebFetch (extracts): design guide for large public networks (whole length, in two parts); CW9179F deployment guide; best practices guide of the 9800 (read for chapters 25 and 26). Meraki high density guide with plain `curl`, HTTP 200.

## Doubts

- `wlsd-qz-28-03`: the guide names the full and empty difference as the main challenge of access points under the seats. The comparison with the three other areas follows from it; the stem asks where the cells **can** differ most.
- `wlsd-qz-28-05`: the event report is invented (two steps of 3 dB). The best practices guide says that coverage hole detection raises the power; the attraction of the neighbors' clients is in the chapter.
- `wlsd-qz-28-09`: the footprint is a design value given in the exhibit. Cisco's own areas are "academic estimates".
- `wlsd-qz-28-07` and `wlsd-qz-28-10`: the numbers of channels (25 and 9) are in the stem.

## Neighbors to compare

- `wlsd-qz-28-09` with `wlsd-2d-hd-longest-distance-to-seats` and `wlsd-2c-coverage-count-or-airtime-count`: here the coverage decides, not the capacity.
- `wlsd-qz-28-07` with `wlsd-2d-hd-review-of-an-auditorium`: here a comparison of radios and channels for five sites.
- `wlsd-qz-28-08` with `wlsd-2d-hd-subnet-for-visitors`: here the size is right and the lease is wrong.
- `wlsd-qz-28-10` with `wlsd-2d-hd-six-ghz-as-a-reserve`: the same rule on 6 GHz excludes one plan only.

## Chapter to complete / correct

- **28-high-density-design**, section `channels-first`, line "**6 GHz**", "accepts 80 MHz in the United States, not more": the extract read today only shows 40 MHz for the United States ("using 40MHz is a no-brainer"). The sentence on 80 MHz wasn't in the extract: reread it on the page. No question uses it. Source: https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/222000-design-guide-cx-wireless-for-large-pub.html
- **28**, section `review-validate`, line "Containment of the exhibitors' own access points": the extract says that removing a rogue is better than responding to it; the regulatory reason wasn't in the extract. Not tested in this quiz. Same source.

## Access and rules

- Every www.cisco.com WebFetch of this chapter was alone in its message. The slip of the session (two calls in one message) is in the report of chapter 26. No refusal, no instruction addressed to an AI in what was read. No git command, no sub-agent, no page saved in the repository.
