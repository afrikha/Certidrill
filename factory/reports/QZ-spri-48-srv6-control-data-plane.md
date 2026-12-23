# QZ-spri-48-srv6-control-data-plane — end-of-chapter quiz, SPRI, chapter 48

Date: 2026-12-23. 10 questions in `content/spri/quizzes/48-srv6-control-data-plane.yaml`: 4.4.1 (5), 4.4.2 (5). Types: 8 single, 1 multi, 1 dragdrop. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 48-srv6-control-data-plane` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, d, c, a, d, b, c, c. The right answer is the only longest option in two of them.

## Pages read

- IOS XR segment routing guide 26.x, "Configure Segment Routing over IPv6 (SRv6) with Micro-SIDs", characters 0 to 200,000 (of 401,285).
- RFC 8986 (sections 4.6, 4.16, 5.1 and 5.2), RFC 8754 (section 4.3), RFC 9352 (locator advertisement), read as text. RFC 9252 is cited for the service SID, from the reading reported in C-spri-9.

## Calculations

- Position 6: H.Encaps.Red with three segments: 40 + 8 + 2 x 16 = 80 bytes. The PSP flavor of R3 does nothing, because Segments Left goes from 2 to 1; R5 removes the header, and 40 bytes are left.
- Position 10: RFC 8986, section 5.2, gives (S3, S2; SL=2) for three segments.

## Doubts

- Position 3: RFC 8754, section 4.3.2, describes the discard of a packet that reaches an interface address with Segments Left above zero. No Cisco page was read for this case.
- Position 8: RFC 8986 says that H.Encaps may serve for TI-LFA. The stem names the RFC, because the IOS XR output shows H.Insert.Red instead.
- Position 9: the outputs are composed. The symptom "route without a SID" is given in the stem.
- Not tested: the default hop limit of the outer header, H.Insert.Red as a standard behavior.

## Chapter to complete / correct

- Nothing wrong found in `48-srv6-control-data-plane`.
- Optional addition, section `sid-structure`, after "A packet whose destination is an ordinary interface address isn't processed as a segment.": if Segments Left isn't zero, the router discards the packet. Source: https://www.rfc-editor.org/rfc/rfc8754.txt (section 4.3.2).

## Access and rules

- Every www.cisco.com WebFetch of this quiz was alone in its message. No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
