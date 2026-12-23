# QZ-spcor-13-access-optical-mobile — end-of-chapter quiz, SPCOR, chapter 13

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/13-access-optical-mobile.yaml`: 1.1.2 (4), 1.1.3 (3), 1.1.4 (3). Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 1, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spcor 13-access-optical-mobile` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, d, a, c, b, c. The right answer is the longest option in 1 of 6.

## Pages read

- www.cisco.com, with WebFetch (extracts): xHaul page; PTP and SyncE tech note 217579; Routed Optical Networking page; solution guide 2.1, "Introduction to Traditional Networks" and the overview PDF (unreadable through WebFetch, read as text from the copy that the tool saved outside the repository).
- www.3gpp.org, "5G System Overview" (WebFetch).
- RFC 4837 (2.2), RFC 4197 (4.2, 7.2), RFC 4553 (6.2, 8), RFC 3083 (definitions; not cited).

## Doubts

- Position 1: the powered elements of DOCSIS (optical node) and of VDSL2 (street cabinet) are general knowledge from the chapter. The right answer rests on RFC 4837 (passive splitters, one shared fiber).
- Position 6: the symptoms are deduced from the topology that the stem gives. The clock case follows RFC 4197, section 7.2: the clock at the far end must be close enough to keep the jitter buffer from overflowing or underflowing.
- Position 8: the 3GPP page gives the GTP-U tunnel between the radio access node and the UPF. That the CU is the end of this tunnel comes from the chapter (backhaul from the CU to the core), whose source is an ETSI specification.
- Position 9: rates are given in the stem and in the exhibit. The router at B switches at Layer 3 because the bypass is removed, as the stem says.
- Not tested: fronthaul delay or distance, VPN type per xHaul segment, vRAN compared with O-RAN, shared capacity of DOCSIS.

## Chapter to complete / correct

None.

## Access and rules

No refusal, no instruction addressed to an AI noticed. Each www.cisco.com WebFetch of this quiz was alone in its message. No git command, no sub-agent, no page saved in the repository.
