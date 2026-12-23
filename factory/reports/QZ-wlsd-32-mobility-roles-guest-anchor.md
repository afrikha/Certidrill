# QZ-wlsd-32-mobility-roles-guest-anchor (2026-12-23)

`content/wlsd/quizzes/32-mobility-roles-guest-anchor.yaml`: 10 questions on 3.1.2, 0 problem, 0 warning. Types: single 7, multi 2, dragdrop 1. The correct option is never the only longest one (equal lengths in 04, 05, 06 and 08). Positions of the singles: b, a, d, c, a, c, d.

## Sources read (WebFetch, extracts)

- 9800 guide 17.18, Wireless Guest Access (its last 2,800 characters weren't read): roles, supported platforms, settings that match, foreign map, roaming between foreign controllers.
- Note 213912: matching names, VLAN exception, Export Anchor and the SSID that isn't broadcast.
- Note 226071, characters 0 to 100,000 of 131,789: path of the traffic, central switching, Export Foreign and Export Anchor, address given on the anchor.
- 9800 best practices, characters 200,000 to 300,000: dummy VLAN, group names.

## Calculations

- 04: /23 = 510, /22 = 1,022, /21 = 2,046, /20 = 4,094 usable addresses for 1,900; 20 % = 380.
- 06: 2,200 + 1,400 = 3,600; 30 % = 1,080; x 2.5 = 2,700 Mbps; with the workshop 4,500.

## Doubts

- 08: the guide describes the two parts (same WLAN profile = seamless roaming between two foreign controllers; different WLAN profiles = foreign map). The mix of both with three foreign controllers (design 4) isn't described as such on the page. To look at in the human review.
- 06: "each anchor must hold the whole load alone" is a requirement of the stem.
- 09: the page says that settings such as AAA override must match and that central switching is needed on the foreign. The stem doesn't say what a visitor would see.
- 10: the CW9800 models aren't in the table of supported platforms that the extract gave; no question uses them.

## Neighbors

`32-06`, `wlsd-3a-role-anchor-sizing-models` and `wlsd-4b-an-number-for-a-fair` size anchors (here, a site that doesn't use them). `32-07` and `wlsd-3a-role-read-two-client-roles` read roles. `32-10` repeats, inside a review, facts of `wlsd-3a-role-hardware-already-owned` and `wlsd-3a-role-branches-with-own-internet`; the access points joined to the anchor are new.

## Access and rules

- **Rule broken once**: the WebFetch of note 213912 (www.cisco.com) was sent in the same message as a shell command that did nothing (`sleep 1`). The page answered normally. The other www.cisco.com fetches of the four chapters of this group were alone in their message.
- No refusal, no instruction addressed to an AI, no git command, no sub-agent, no page saved.

## Chapter to complete / correct

- None found. The optional sentence of Q-wlsd-3a (72 entries in the mobility list of an anchor) is still missing.
