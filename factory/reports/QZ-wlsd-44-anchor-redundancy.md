# QZ-wlsd-44-anchor-redundancy — quiz report (2026-12-23)

`content/wlsd/quizzes/44-anchor-redundancy.yaml`: 10 questions, objective 4.1.3. Types: single 7, multi 1, dragdrop 1, ordering 1. Check: `npx tsx factory/check-quiz.ts wlsd 44-anchor-redundancy` → 0 problem, 0 warning. The right answer is the only longest option in 2 of 7 `single` questions. All sums recomputed. Levels are named (primary, secondary, tertiary), never numbered.

## Sources read

www.cisco.com pages were read with WebFetch, which returns extracts: check the wording before quoting.

- Note 226071 (whole page): three levels, highest first, round robin between equal levels, tertiary by default; the anchor is the exit of the guests.
- 9800 guide 17.18, Wireless Guest Access (characters 0 to 100,000 of 102,825): guests of a lost primary anchor are disconnected, next anchor of the list, only peers can be anchors.
- 9800 guide 17.18, Mobility: mobility MAC address for an SSO pair.
- Catalyst 9800 best practices (characters 0 to 300,000 of 324,861): anchored SSIDs aren't advertised on the anchor's own access points; group names can differ.

## Doubts

- `06`, target t3 (internet link cut, tunnel up): no Cisco page describes the case. The event states that the anchor and its tunnel stay up, as the notes of the pipeline ask.
- `07`: reading of counters. The page gives the rule (equal levels share); the exhibit is invented and each wrong option gives another distribution.
- `08`: "the tunnels are checked before the policy profile" and "a real failover before acceptance" are rules of the case, written in the stem. Only "an anchor must be a peer" comes from the guide.
- `09`: one address for each guest is a rule of the stem (no margin for leases).
- `10`: equal shares are an assumption of the stem. Round robin gives them only approximately. No question asks what a full anchor does.
- Not asked: return of the guests to the first anchor, new web login.

## Neighbors in the bank

- `06` with `wlsd-4b-np-dd-pair-and-third-controller`: same form, access points there, guests here.
- `07` with `wlsd-4b-an-emergency-dmz-used-daily`: a diagnosis from counters here, a correction there.
- `09` with `wlsd-4b-an-weak-point-of-three`: crossed lists here, one shared list there.
- `10` with `wlsd-4b-an-dd-levels-for-three-anchors`: the capacity decides here.

## Chapter to complete / correct

- `44-anchor-redundancy`: no error found. Optional addition, section `priority`: "Round robin doesn't look at the size of an anchor: a small anchor at the same level receives the same share as a large one." It follows from the round robin of https://www.cisco.com/c/en/us/support/docs/wireless/catalyst-9800-series-wireless-controllers/226071-understand-traffic-flow-in-foreign.html

## Access and rules

Each www.cisco.com WebFetch was alone in its message. No refusal, no `curl` on that site. No instruction addressed to an AI seen. No git command, no sub-agent. Scripts are in the private scratch folder only.
