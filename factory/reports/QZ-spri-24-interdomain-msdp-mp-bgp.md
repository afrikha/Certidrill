# QZ-spri-24-interdomain-msdp-mp-bgp — end-of-chapter quiz, SPRI, chapter 24

Date: 2026-12-23. 10 questions in `content/spri/quizzes/24-interdomain-msdp-mp-bgp.yaml`: 2.1.3 (3), 2.2.2 (2), 2.2.4 (3), 2.3.4 (2). Types: 7 single, 2 multi, 1 dragdrop. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 24-interdomain-msdp-mp-bgp` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, a, c, a, d, c, b. The right answer is the longest option in none of them.

## Worked out by hand

- Position 8: IOS XE rules. eBGP peer: first AS of the best path = AS of the peer. iBGP peer: address of the BGP neighbor that sent the best path. Messages 2 and 4 pass.
- Position 9: one best path per address family: local preference 200 (unicast), then the shorter AS path (multicast).
- Position 10: 203.0.113.0/27 ends at .31 and does not contain .50.

## Pages read

- IOS XE: "Using MSDP to Interconnect Multiple PIM-SM Domains" (first 100,000 characters).
- IOS XR: MSDP command reference (ASR 9000); BGP guide 26.x, characters 0 to 200,000 ("Multiprotocol BGP" is in the second part); multicast guide 26.x, first part (no source-active message in the SSM range).
- RFC 3618, 3956, 4607, 4760, 5015, 8815, read as text. WebFetch returns extracts, not the whole pages.

## Doubts

- "PIM reads only the separate multicast table" (positions 9 and 10) is a fact of the stem, as the FIX notes ask. It is not presented as a default.
- Position 8: the exact wording of the three IOS XE rules was read in extracts; the conditions used are those of chapter 24 and of the page. No case where two rules could apply.
- Position 7: that R2 relays to a peer outside its mesh group is RFC 3618, section 10.2. The double reception is derived from this rule, not from an observed output.

## Chapter to complete / correct

None found to be wrong.

## Access and rules

- **One slip on www.cisco.com, mine**: the fetch of the IOS XR MSDP command reference was sent in the same message as a local `grep` in RFC 3618. It is the second slip of this group (the first is in the report of chapter 22). The other fetches of this chapter were alone.
- No refusal, no instruction addressed to an AI noticed. No `curl` on www.cisco.com, no git command, no sub-agent, no page saved in the repository.
