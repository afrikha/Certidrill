# QZ-spcor-11-provider-architectures — end-of-chapter quiz, SPCOR, chapter 11

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/11-provider-architectures.yaml`, all 1.1.1. Types: 5 single, 3 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 1, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spcor 11-provider-architectures` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, d, a, c, d. The right answer is the longest option in 1 of 5.

## Pages read

- www.cisco.com, with WebFetch (extracts): ASR 9000 26.x "About Segment Routing"; Unified MPLS tech note 118846.
- RFC text, relevant sections searched: 3031 (3.16), 4364, 5556, 8277 (3.2.2), 8402, 8754, 8986 (4.7), 9256.

## Doubts

- Position 4: RFC 5556 describes the loop, blocked link and address table limits of bridged networks in general, not of a metro network. The chapter makes the same points.
- Position 7: the label values are invented. The stem gives the block, the origin of the other labels and the service label; the match also works by elimination.
- Position 8: SR-MPLS inside each domain under BGP labeled unicast is a combination of RFC 8277 (the label binding doesn't depend on the protocol of the transport path) and of the segment routing guide. No Cisco page read shows this exact design.
- Position 10: the label walk follows the one of the tech note (three labels, two after penultimate hop popping, implicit null of the last PE), with prefix segments in the place of LDP labels.

## Chapter to complete / correct

None.

## Access and rules

No refusal, no instruction addressed to an AI noticed. Each www.cisco.com WebFetch was alone in its message. No git command, no sub-agent, no page saved in the repository.
