# QZ-spcor-41-l3vpn — end-of-chapter quiz, SPCOR, chapter 41

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/41-l3vpn.yaml`, all on 4.3.1. Types: 7 single, 1 multi, 1 ordering, 1 dragdrop.

- Check: `npx tsx factory/check-quiz.ts spcor 41-l3vpn` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, a, d, b, a, c, a. The right answer is the longest option in 2 of 7.

## To check again

- 08: plan 1 is a hub and spoke, plan 2 gives the north routes to the south, plan 4 is a full mesh.
- 10: PE1 has no `redistribute bgp 64500` under OSPF; PE2 imports 64500:20, and both VRFs export 64500:10.

## Doubts

- 03: `label mode per-vrf` and the default (one label for each prefix) come from the chapter. The page read today names the modes; the effect of one label for each VRF and the extra lookup are in RFC 4364, section 4.3.2.
- 04: IOS XE may add `send-community extended` by itself when the neighbor is activated (doubt 6 of C-spcor-8). The exhibit shows the line missing and the route without a route target. The Cisco tech note read today uses `send-community both`.
- 06: "PE1 sends the packets with the VPN label only" is given as evidence; the exact treatment by P1 isn't asked.
- 09: rests on RFC 4577, sections 4.2.5.1 and 4.2.6, named in the stem; no Cisco page was opened for the DN bit.
- 10: the exhibits are extracts of the configurations of the chapter, not outputs of a router.

## Chapter to complete / correct

None beyond the additions already listed in Q-spcor-4c.

## Access and rules

- **One slip**: the WebFetch of the tech note 220921 (www.cisco.com) went out in the same message as a local command on RFC files. The five other www.cisco.com fetches of this chapter were alone. No `curl` on that site.
- No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
