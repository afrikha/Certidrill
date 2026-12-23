# QZ-wlsd-31-mobility-groups-lists (2026-12-23)

`content/wlsd/quizzes/31-mobility-groups-lists.yaml`: 10 questions on 3.1.1, 0 problem, 0 warning. Types: single 7, multi 2, dragdrop 1. The correct option is never the only longest one (equal lengths in 06 and 08). Positions of the singles: a, c, b, d, a, c, b.

## Sources read (WebFetch, extracts)

- 9800 guide 17.18, Mobility: 24 members, 72 entries, WLAN profile, policy profile and VLAN, FlexConnect local switching, removal of a peer, different releases.
- 9800 best practices, from character 200,000: group and list, shared cache, area where a client can roam, one controller per RF space, equal code, group name of a guest anchor, RF group.

## Calculations

- 06: crossings 130 (wards and imaging), 625 (wards and surgery), 645 (wards and emergency); 2 x 200 = 400 access points.
- 08: 6 + 4 = 10 today; 15 + 6 + 1 = 22 after; difference 12. All eight controllers: 28 - 10 = 18.
- 02: 40 is over 24 and under 72.

## Doubts

- 03: the guide asks to remove the peer configuration. That the other controllers keep trying to reach it comes from the chapter.
- 05: the guide presents mobility between different releases as a function for controllers "running different software releases"; the pair 17.15 and 17.18 is my example.
- 09: that the access points of a shop move to the secondary controller is general behavior (chapters 43 and 45), not a sentence of the mobility chapter.
- 802.1X and 802.11r are named where a full authentication between two groups decides. No question says what happens to the address between two groups.

## Neighbors

`31-08` and `wlsd-3a-grp-split-removes-tunnels` both count tunnels (extension with an anchor, against a split). `31-04` is the reverse of `wlsd-3a-grp-neighbors-through-the-windows`. `31-09` and `wlsd-3a-grp-alternate-aps-for-availability`: here FlexConnect local switching excludes the roam.

## Access and rules

Every www.cisco.com WebFetch was alone in its message. No refusal, no instruction addressed to an AI, no git command, no sub-agent, no page saved.

## Chapter to complete / correct

- None found.
