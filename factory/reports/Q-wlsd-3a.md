# Q-wlsd-3a — questions on mobility groups and mobility roles (2026-12-23)

49 questions in `content/wlsd/questions/mobility/`, prefix `wlsd-3a-`: 3.1.1 = 26 (`grp-`), 3.1.2 = 23 (`role-`).

- Types: single 36, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 25 medium, 12 hard. 16 exhibits.
- Right answers of the singles: a 7, b 10, c 11, d 8. The right answer is the longest option in 7 of 36.
- `CERT=wlsd npx tsx factory/validate.ts --prefix wlsd-3a-`: 0 problem. `content:validate`: 0 problem, 0 warning.

## Access and rules

- **Rule slip, once**: the WebFetch of the IRCM best practices page (www.cisco.com) went out in the same message as a local `ls`. The seven other www.cisco.com fetches were alone. No `curl` on that site.
- No refusal, no instruction addressed to an AI seen, no git command, no sub-agent, no page saved in the repository.
- A search in the shared scratch folder ran past its time limit; I stopped it by its task id.

## Sources read today (WebFetch, extracts)

- 17.18 guide: Mobility; Wireless Guest Access (its last 2,800 characters weren't read).
- 9800 best practices, characters 125,000 to the end. IRCM best practices (read, not cited).
- Notes 213912, 213913 and 226071 (first 100,000 characters).
- N+1 white paper: **not fetched by me**. I read the text that A-wlsd extracted in the scratch folder. It is cited in `grp-backup-controller-group` and `grp-alternate-aps-for-availability`.

## Calculations

- Exhibition: 8 + 9 + 6 = 23; the four zones = 28.
- Tunnels: 10 x 9 / 2 = 45; 2 x 10 = 20; difference 25.
- Factory: 80 + 90 + 60 = 230 and 170; the other borders give 80 / 320, 170 / 230 and 320 / 80.
- Campus: 700 + 650 + 620 + 500 = 2,470; 620 + 500 = 1,120.
- Anchor: 4,800 clients; 25 % = 1,200; x 3 = 3,600 Mbps. Port: 600 + 100 = 700 Mbps received.

## Doubts and choices

- `role-eighty-stores-one-anchor`: rests on "up to 72 entries" in a mobility list. That 80 foreign controllers need 80 entries on the anchor follows from "You can only configure anchors which are peers"; no page gives this case. To look at in the human review.
- `role-anchor-refuses-the-guests`: the guide says that the security must match on both sides. The exact state shown to the client isn't asked.
- `role-port-of-the-anchor`: arithmetic on a path given by note 213912; the stem says one port, and no tunnel headers.
- `role-hardware-already-owned`: the support table lists the 9800-40, 9800-80, 9800-L and 9800-CL. The newer CW9800 models aren't in the extract, so no question uses them.
- `grp-training-center-no-shared-keys`: peers with different names are described only by "no fast roaming". The address of the client isn't mentioned.
- 802.1X and 802.11r are named in every question on fast roaming between controllers.

## Neighbors to compare in the correction pass

Four of my first drafts repeated decisions of 3b and 3c (removed controller, two releases, two controllers for several areas, path of a guest packet) and were replaced. Still close:

- `grp-alternate-aps-for-availability` (the design that replaces the mix) and 3b `every-second-access-point` (its cost).
- `grp-place-the-border` and 3b `hospital-areas-two-controllers`.
- `role-port-of-the-anchor` (anchor, received) and 3c `foreign-uplink-per-direction` (foreign, sent).
- `role-read-two-client-roles` and 3c `tunneled-before-any-walk`.
- `role-which-difference-is-a-fault` and 3b `differences-before-opening`.
- `role-guests-cross-two-anchors` and the batches on 4.1.3 (one SSID, one list of anchors), which weren't written when I checked. 3d wasn't either.

## Chapter to complete / correct

- No error found. Optional addition to `32-mobility-roles-guest-anchor`, after "It needs capacity for clients, for traffic, and for the other controllers.": the mobility list of a controller has at most 72 entries, so an anchor for more foreign controllers than that must be divided. Source: https://www.cisco.com/c/en/us/td/docs/wireless/controller/9800/17-18/config-guide/b_wl_17_18_cg/m_vewlc_mobility.html
