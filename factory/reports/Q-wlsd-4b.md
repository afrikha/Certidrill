# Q-wlsd-4b — 37 questions, WLSD 4.1.3 (2026-12-23)

Files: `content/wlsd/questions/availability/wlsd-4b-*.yaml`. `CERT=wlsd npx tsx factory/validate.ts --prefix wlsd-4b-`: 37 files, 0 problem.

- `wlsd-4b-np-*` (20): N+1, chapter 43. `wlsd-4b-an-*` (17): anchors, chapter 44.
- Types: single 27, multi 6, dragdrop 3, ordering 1. Difficulty: 9 easy, 20 medium, 8 hard. Exhibits: 15.
- The correct option is the only longest one in 6 of the 27 `single` (6 others are ties between short values or parallel texts). Positions: a 6, b 6, c 9, d 6.
- Order kept (`shuffle: false`): numbers, subnets, models P to S, list of plants.

## Access and rules

- 12 WebFetch calls on www.cisco.com, each one alone in its message. No refusal, no curl, no git command, no sub-agent, no page saved in the repository. No instruction addressed to an AI was seen.
- WebFetch gives extracts and short quotes, not the whole text. The N+1 PDF came back unreadable; its text was extracted locally from the copy that WebFetch stored outside the repository.

## Sources (read 2026-12-23)

| Page | Used for |
|---|---|
| N+1 white paper (17.4) | no shared state, configuration or address; Layer 3; model and release; tags and mappings; licences; SSO pair as primary |
| Configuration model guide, N+1 page | same facts; WLAN security identical on all the controllers |
| 9800 guide 17.18, Wireless Guest Access (up to character 100,000 of 102,825) | anchors must be peers; loss of the primary anchor; export request before the keepalive timeout; platforms (9800-40, 80, L, CL: yes; both embedded forms: no) |
| Note 226071 | three levels, highest level first, round robin between equal levels, tertiary by default; names and settings that must match, VLAN excepted |
| 9800 best practices (characters 0 to 295,000) | saved tags, fallback, group names of a guest anchor, SSO |
| FlexConnect branch deployment guide, Fault Tolerance | clients kept with an identical backup in the same mobility domain, local switching only |
| 9800 guide 17.18, Mobility | read, not cited |

## Calculations (redone)

- loss-of-one-room: room 1 = 1,160 access points and 17,200 clients; room 2 = 1,390 and 15,000. Model R (1,500 / 20,000).
- growth-of-two-halves: 2,000 - (870 + 780) = 350.
- two-wlans-stay-local: total 1,500 Mb/s, 900 to move; VISITORS + LECTURES = 950; next best pair 820.
- subnet-at-the-recovery-site: 650 + 1,500 = 2,150; /21 = 2,046; /20 = 4,094.
- licence-quote-to-review: 640 + 480 + 380 = 1,500.
- headquarters-backs-up-plants: 580 places for access points and 5,500 for clients; B fails on clients, C on access points.
- number-for-a-fair: 14,400 / 5,000 gives 3; 13 / 4 gives 4; one spare: 5.
- weak-point-of-three: 3,300 + 10 % = 3,630 guests; 1.65 + 10 % = 1.82 Gb/s.
- small-anchor-for-contractors: 5,000 + 900 = 5,900 on 8,000. two-pairs-for-a-congress: 7,500 / 2 = 3,750 on 5,000.

## Doubts

1. `an-first-seconds-of-a-failure`: the guide says that a request sent before the keepalive timeout fails and that the foreign controller then selects the next anchor. It doesn't say how long this takes, nor whether the same guest is moved without a new attempt. The exhibit gives the events; the question asks only for the reason of the failed request.
2. `an-healthy-anchor-no-internet`: no Cisco page read describes this case. The stem says that the anchor and its tunnel stayed up and what the guests saw.
3. `np-dd-pair-and-third-controller`, `an-box-and-dmz-survive`, `an-two-pairs-for-a-congress`: clients kept by SSO. The clients are in RUN in the first stem; the two others say "connected guests".
4. `np-licence-quote-to-review`: the rule comes from the white paper (17.4), whose licence names are old. The question names no level. To read again before publication.
5. `np-old-controller-as-backup`: the releases and models are described, not named. The stem says what the old controller supports.
6. Limits that come from the stem, not from Cisco: 20 ms of round trip (`np-four-places-for-the-backup`), use of the full capacity in an emergency, capacity of each model, 10 % margin.

## Neighbors to compare in the correction pass

- `np-same-tag-other-content` with WLSI `wlsi-1a-saved-tag-unknown-on-backup` (there, the tag doesn't exist; here, its content differs).
- `an-emergency-dmz-used-daily` with WLCOR `wlcor-5e-anchor-share-load` (the opposite need).
- `an-pair-on-one-side-only`, `an-question-before-buying` and `an-box-and-dmz-survive`: three steps of one subject (which side, which event, which design).
- `np-dd-pair-and-third-controller` with `wlsd-4a-sso-three-controllers-in-stock` (choice of the controllers there, effect of each failure here).
- `np-headquarters-backs-up-plants` with the capacity questions of `wlsd-4c-pr-*` (places on the backup, without priorities here).

## Chapter to complete / correct

Nothing false was found in chapters 43 and 44. One fact is tested and only implied there:

| Chapter | Sentence to add | Source |
|---|---|---|
| 44-anchor-redundancy, one-list | "Each policy profile has its own list of anchors: a small second anchor can protect one WLAN only, for example the contractors, and not the visitors." | https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/226071-understand-traffic-flow-in-foreign.html |
