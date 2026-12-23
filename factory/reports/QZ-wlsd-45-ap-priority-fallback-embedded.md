# QZ-wlsd-45-ap-priority-fallback-embedded — quiz report (2026-12-23)

`content/wlsd/quizzes/45-ap-priority-fallback-embedded.yaml`: 10 questions. Objectives: 4.2.1 (01, 05, 08), 4.2.2 (02, 04, 07, 09, 10), 4.2.3 (03, 06). Types: single 6, multi 2, dragdrop 1, ordering 1. Check: `npx tsx factory/check-quiz.ts wlsd 45-ap-priority-fallback-embedded` → 0 problem, 0 warning. The right answer is the only longest option in 0 of 6 `single` questions. All sums recomputed.

## Sources read

www.cisco.com pages were read with WebFetch, which returns extracts: check the wording before quoting.

- 9800 guide 17.18, AP Joining: levels 1 to 4, 1 by default, effect only when the requests exceed the capacity; from the tertiary back to the primary only.
- 9800 guide 17.18, New Configuration Model (characters 0 to 100,000 of 135,841): order of the five controllers; the two of the join profile aren't used for fallback.
- Catalyst 9800 best practices (characters 0 to 300,000 of 324,861): order, fallback, fast heartbeat, embedded controller switchover without effect on the clients.
- 9800 guide 17.18, Wireless Guest Access: embedded controllers are neither anchor nor foreign.
- FAQ of the embedded controller: 50 access points and 1,000 clients, Layer 2 roaming without mobility groups, no guest anchor, standby. End-of-sale notice: conversion to CAPWAP mode.
- Also read, not cited: white paper of the embedded controller (one Layer 2 broadcast domain; older limits of 100 and 2,000 for some models).

## Doubts

- `03`, `06`: the limit of 50 access points and 1,000 clients is in the stem, because the white paper gives other values for older releases.
- `05`, `08`: calculations with strict ranking of the levels. No question asks which access points of the same level win, and the backup has no access points of its own.
- `08`: levels 4 and 3 must keep their places even if other access points ask too; the guide says that higher levels are favored when requests exceed the capacity.
- `09`, option d: application of the order of the controllers (primary first) to an access point whose fallback is disabled. The pages describe the order for the loss of a controller and fallback for a controller that works; none gives this exact case. To read again before publication.
- `10`: two failures in a row, computed with the order of the controllers. The case itself isn't on a Cisco page.

## Neighbors in the bank

- `02` with `wlsd-4c-fb-dd-where-does-it-go`: the plain order here (position 2), four events there.
- `04` with `wlsd-4c-fb-two-names-in-one-room`: choice of both names here, WAN as last resort.
- `07` with `wlsd-4c-fb-which-site-detects-faster` and `wlsd-4c-fb-sites-without-automatic-return`: four sites and four different decisions here.
- `09` with `wlsd-4c-fb-backup-still-occupied`: state between a repair and the planned return here, an incident after a forgotten return there.
- `10` with `wlsd-4c-fb-ring-of-four-controllers`: two failures in a row and three names here, one failure there.

## Chapter to complete / correct

- `45-ap-priority-fallback-embedded`: no error found. Optional addition, section `fallback`: "With fallback disabled, an access point stays only as long as its controller works. If the backup stops, it looks for a controller in the usual order, the primary first." It is an application of the order given in https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/technical-reference/c9800-best-practices.html : check it before adding it.

## Access and rules

Each www.cisco.com WebFetch was alone in its message. No refusal, no `curl` on that site. No instruction addressed to an AI seen. No git command, no sub-agent. Scripts are in the private scratch folder only.
