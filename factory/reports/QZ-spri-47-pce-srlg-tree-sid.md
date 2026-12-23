# QZ-spri-47-pce-srlg-tree-sid — end-of-chapter quiz, SPRI, chapter 47

Date: 2026-12-23. 10 questions in `content/spri/quizzes/47-pce-srlg-tree-sid.yaml`: 4.3.3 (4), 4.3.4 (3), 4.3.5 (3). Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 47-pce-srlg-tree-sid` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, d, a, b, c, a, d. The right answer is the longest option in two of them, by two characters.

## Pages read

- IOS XR segment routing guide 26.x: SR-PCE; Tree SID, characters 0 to 100,000 (of 156,480); TI-LFA.
- RFC 8231 (sections 5.4, 5.7 and 5.8.3), RFC 8281 (section 4.1). RFC 9524 (section 2, replication segment).

## Calculations

- Position 7: A+B 44, A+C 48, A+D 52, A+E 56, B+C 52, B+D 56, B+E 60, C+D 60, C+E 64, D+E 68. A, B and D cross R3; A, B and C are in SRLG 10.
- Position 10: A+B 45, A+C 50, B+C 55; the three paths are in SRLG 10.

## Doubts

- "The SR-PCE returns the pair with the lowest total cost" is given in the stems of positions 7 and 10. No page read states it.
- Position 6: RFC 8231 lets the client send a first report ("going up") before the last one. The event names the report that says that the policy is up.
- Position 8: the guide says that `bgp auto-discovery segment-routing` is required on every PE router. The symptom is deduced from this, and the stem gives the evidence.
- Position 9: the output is the one of the chapter without `Instantiation`. It is composed, not captured.

## Chapter to complete / correct

- Nothing wrong found in `47-pce-srlg-tree-sid`.
- Optional addition, section `pce-configuration`, after "`Instantiation` is the capability that PCE-initiated policies need.": both the client and the SR-PCE must announce it. Source: https://www.rfc-editor.org/rfc/rfc8281.txt (section 4.1).

## Access and rules

- **One slip**: the second WebFetch of the Tree SID chapter was sent in the same message as a local shell command (with a `curl` to rfc-editor.org). The two other www.cisco.com fetches were alone in their message.
- No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
