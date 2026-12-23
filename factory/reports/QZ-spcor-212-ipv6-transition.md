# QZ-spcor-212-ipv6-transition — end-of-chapter quiz, SPCOR, chapter 212

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/212-ipv6-transition.yaml`. 2.7.1: positions 1, 4, 6. 2.7.2: 2, 5, 7. 2.7.3: 3, 8, 9, 10. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spcor 212-ipv6-transition` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, a, c, a, b, d, b. The right answer is the longest option in 0 of 7 (the four numbers of position 3 have the same length).

## Pages read

RFC text, relevant sections: 6888 (3 and 4), 6598 (1), 6052 (3.1), 7422 (4), 7597 (5.1), 7599 (4, 6, 8, 11, 12), 6333 (5.3, 6, 7, A.3). RFC 6146, 6147 and 7915 were searched, not reread in full. No www.cisco.com page was needed for this chapter.

## Calculations

1,500 + 40 = 1,540. 198.51.100.25 = c633:6419; 203.0.113.5 = cb00:7105; 10.20.0.5 = 0a14:0005. 64,512 / 64 = 1,008.

## Doubts

- Position 4: RFC 7422 says that native IPv6 gives a better experience than a carrier-grade NAT. That a native IPv6 connection doesn't cross the translator is the statement of the chapter, and follows from the definition.
- Position 6: RFC 6598 speaks of operational issues when private space is used on these links; the home with the same network on both sides is the example of the chapter.
- Position 7: the stem says that the translator follows RFC 6052. The behavior of a Cisco translator with a private destination and the well-known prefix was not checked.
- Position 10: the figures are invented. The loss of the connections of an AFTR rests on "don't synchronize their tables", in the stem.
- Position 9 is near `spri-qz-111-07` (SPRI): same technique, other direction, other events.

## Chapter to complete / correct

None.

## Access and rules

RFCs read with `curl` from www.rfc-editor.org. No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
