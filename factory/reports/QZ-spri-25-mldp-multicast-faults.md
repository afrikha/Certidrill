# QZ-spri-25-mldp-multicast-faults — end-of-chapter quiz, SPRI, chapter 25

Date: 2026-12-23. 10 questions in `content/spri/quizzes/25-mldp-multicast-faults.yaml`: 2.2.5 (4), 2.4.1 (3), 2.4.2 (3). Types: 7 single, 1 multi, 1 ordering, 1 dragdrop. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 25-mldp-multicast-faults` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, d, b, c, a, a, d. The right answer is the longest option in none of them.

## Worked out by hand

- Position 7: RFC 6388 (a node is the root because it owns the root address) and RFC 6826, section 2 (only the root extracts the source and the group). The IS-IS route to 192.0.2.8/30 is in the exhibit, which explains why the ping works.
- Position 10: the wildcard 0.0.0.127 covers .0 to .127 and not .140.

## Pages read

- IOS XR: NCS 5500 multicast guide 26.x, characters 0 to 200,000 (mLDP neighbors and database, `mldp` on the core routers, in-band signaling, `static-rpf`); tech note 200512, profiles 7 and 8; MSDP command reference (flags `PI`, `EA`).
- IOS XE: "MLDP In-Band Signaling" page; tech notes 16450 (RPF failures, `Other: 471/471/0`, static mroute) and 13726.
- RFC 3618, 4607, 6388, 6826, 7761, read as text. WebFetch returns extracts, not the whole pages.

## Doubts

- Position 4: the output has the layout of tech note 16450, shortened as in chapter 25, with other addresses and counters. The other exhibits are tables of facts, not device output.
- Position 7: no Cisco page read describes this exact fault. Tech note 200512 asks for next-hop-self on the head end for profile 8 (P2MP TE). For mLDP in-band, the reasoning is that of the two RFCs, and the deciding facts are in the exhibit. To be kept as a priority for human review.
- No question on the trees that in-band signaling supports on IOS XR, as the FIX notes ask.

## Chapter to complete / correct

None found to be wrong. Optional, chapter 25, section `inband-signaling`: "If the source's route keeps an external next hop, the label tree can't be built." It could add that the tree stops at the edge router, because this router does not own the root address, even when the IGP announces the external link. Sources: https://www.rfc-editor.org/rfc/rfc6388.txt (2.4.1) and https://www.rfc-editor.org/rfc/rfc6826.txt (section 2).

## Access and rules

- All the www.cisco.com fetches of this chapter were alone in their message. (The two slips of this group are in the reports of chapters 22 and 24.)
- No refusal, no instruction addressed to an AI noticed. No `curl` on www.cisco.com, no git command, no sub-agent, no page saved in the repository.
