# QZ-spcor-210-neighbor-faults — end-of-chapter quiz, SPCOR, chapter 210

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/210-neighbor-faults.yaml`, all 2.6.1. Types: 6 single, 2 multi, 1 ordering, 1 dragdrop.

- Check: `npx tsx factory/check-quiz.ts spcor 210-neighbor-faults` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, a, d, b, c, a. The right answer is never the longest option.

## Calculations to check again

- 09: IOS XR `mtu 9000` − 14 = IP MTU 8,986; IOS XE `mtu 9000` = IP MTU 9,000. RFC 2328, section 10.6: the router that can't accept the announced size rejects the database description packet, so R1 rejects.

## Doubts

- 01: `Idle (Admin)` appears only in an explanation. It comes from the chapter; the pages read today don't show it.
- 03: the case where only one side lacks `update-source` isn't used, because the other side can still open the session. In the question, both sides lack it.
- 05 and 07: the refusal of an OPEN message with the same router ID is on the Cisco page (`BGP identifier wrong`). RFC 4271 itself only describes a syntactically incorrect identifier.
- 07: the order rests on the steps of the BGP state machine and is a constructed scenario; the stem says that a fault is repaired only when it stops the progress.
- 08, t3: Init on the side with the larger MTU follows from "a router discards hellos from a neighbor whose MTU exceeds what its interface supports"; the MTU of both ends is given, as the pipeline note asks.

## Chapter to complete / correct

- `210-neighbor-faults`, section `isis`, table line "System ID | Must be **different**": no Cisco page read today confirms the effect of a duplicate system ID (tech notes 200293 and 119399 don't mention it). Not wrong, but a source is missing; no question uses it.
- Same chapter, section `bgp-causes`, "Without a source command, R1 uses the address of its outgoing interface": optional addition, one side with `update-source` can be enough for the session, because the other router accepts the connection that comes from the loopback. This is not confirmed by a page read today: to check before writing it.

## Access and rules

Each www.cisco.com WebFetch of this chapter was alone in its message; the pages were read as extracts. No `curl` on that site, no refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
