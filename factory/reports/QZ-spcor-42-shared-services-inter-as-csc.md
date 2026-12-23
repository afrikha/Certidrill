# QZ-spcor-42-shared-services-inter-as-csc — end-of-chapter quiz, SPCOR, chapter 42

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/42-shared-services-inter-as-csc.yaml`: 4.3.2 (01, 04, 07), 4.1.2 (02, 05, 08, 09), 4.1.3 (03, 06, 10). Types: 7 single, 1 multi, 1 ordering, 1 dragdrop.

- Check: `npx tsx factory/check-quiz.ts spcor 42-shared-services-inter-as-csc` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, d, a, b, a, c, b. The right answer is the longest option in 1 of 7 (01, by one character).

## To check again

- 07, route targets pair by pair with BACKUP importing and exporting 64500:900 and 64500:901: HOSPITAL and CLINIC import :900 and export :901, ARCHIVE imports :901 and exports :900. Everyone exchanges routes with BACKUP. HOSPITAL and CLINIC have no common value.
- 04: a prefix without `le` or `ge` matches one length only. The routing policy guide gives an example (10.0.2.0/24 "matches only one possible value") for a prefix set. The inline form of the exhibit is the one of the route leak tech note.

## Doubts

- 08: the L3VPN guide for IOS XR says that BGP expects a /32 route to the inter-AS peer, and that with a shorter prefix the peering works but not the forwarding. The exhibit is built from this rule. It wasn't captured on a router.
- 09 (label missing for the loopback of PE3) and 10 (CSC-CE2 gives no label) are scenarios derived from RFC 4364, sections 10 and 9. The RFC states the requirement: a label switched path from PE to PE, and a label with each internal route when the whole site uses MPLS. No Cisco page shows these faults. To read first in the human review.
- 10 doesn't name the system or the label protocol of the CSC link (doubt 2 of C-spcor-8).

## Chapter to complete / correct

- Chapter `42-shared-services-inter-as-csc`, section `csc`, sentence "The CSC-CE sends a **labeled** packet, and the CSC-PE forwards on this label.": optional addition, tested by question 10. If the customer carrier is an Internet provider, the CSC-CE doesn't need to give labels itself. If its sites use MPLS, it must give a label with each internal route. Source: https://www.rfc-editor.org/rfc/rfc4364.txt (section 9).
- Nothing false found.

## Access and rules

- **One slip**: two www.cisco.com WebFetch calls (`m_mp-carrier-ldp-igp.html` and `m_mp-vpn-connect-ipv4.html`) went out in the same message. The others were alone. No `curl` on that site.
- Pages of www.cisco.com were read as extracts. The title of the L3VPN guide was put together from the chapter title and the book title. RFC texts were downloaded from www.rfc-editor.org into the private scratch folder.
- No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
