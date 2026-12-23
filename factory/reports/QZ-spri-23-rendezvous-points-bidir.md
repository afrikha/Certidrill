# QZ-spri-23-rendezvous-points-bidir — end-of-chapter quiz, SPRI, chapter 23

Date: 2026-12-23. 10 questions in `content/spri/quizzes/23-rendezvous-points-bidir.yaml`: 2.3.1 (6), 2.3.2 (4). Types: 7 single, 2 multi, 1 dragdrop. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 23-rendezvous-points-bidir` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, a, c, d, b, c, d. The right answer is the longest option in 1 of 7.
- Phantom RP: only one element of the matching question (position 6). BIDIR with anycast RP, the default RP priority and `ip pim bsr-border` are not tested.

## Worked out by hand

- Position 4: hash mask length 24 leaves 8 bits, 256 groups; length 32 leaves none.
- Position 7: nearest RP of each router: R1 R3 (20), R4 R2 (10), R5 R3 (15), R6 R3 (30), R7 R2 (20).
- Position 9: RFC 5015, section 3.3, `olist(G)` minus the incoming interface: 6, 4 and 6 + 4 = 10 Mb/s.
- Position 8: DF = best metric to each RP address, at equal preference.

## Pages read

- IOS XR: ASR 9000 PIM command reference (`rp-address`, `override`); ASR 9000 multicast guide 26.x, first 100,000 characters.
- IOS XE: "Configuring Basic IP Multicast", "Bidirectional PIM" (ASR 900). Tech note 9356 (Auto-RP: the highest address wins).
- RFC 5015, 5059, 4610, 3446, read as text. WebFetch returns extracts, not the whole pages.
- The IOS XE MSDP page, cited at position 7, was opened for chapter 24 of the same group.

## Doubts

- Position 3: "a static entry is used when the dynamic mapping expires" follows from the documented preference between the two origins. No page read describes the moment of the change.
- Position 6: that Auto-RP is for IPv4 only comes from the chapter; the pages read describe it with IPv4 groups only.

## Chapter to complete / correct

- Section `bsr`: "Each router chooses for itself. The rules are the same everywhere, so the results are too." Already noted by Q-spri-2b: the longest group prefix comes first, then the priority, then the hash. https://www.rfc-editor.org/rfc/rfc7761.txt (4.7.1). No position of this quiz depends on it: all the ranges are equal.

## Access and rules

- All the www.cisco.com fetches of this chapter were alone in their message. (The slip of this group is in the report of chapter 22.)
- No refusal, no instruction addressed to an AI noticed. No `curl` on www.cisco.com, no git command, no sub-agent, no page saved in the repository.
