# QZ-spcor-46-igmp-mld — end-of-chapter quiz, SPCOR, chapter 46

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/46-igmp-mld.yaml`, all on 4.4.2 (the only objective of the chapter). Types: 5 single, 2 multi, 2 dragdrop, 1 ordering.

- Check: `npx tsx factory/check-quiz.ts spcor 46-igmp-mld` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: a, c, b, d, c. The right answer is the longest option in 1 of 5 (01, by one character).

## To check again

- 06: the host A accepts .10 and .20; B accepts everything except .20, .30 and .40; C everything except .10, .30, .40 and .50. Wanted by at least one host: .10 (A, B), .20 (A, C), .50 (B). Wanted by nobody: .30 and .40.
- 08: RFC 9776, section 7.3.2: an IGMPv2 report counts as EXCLUDE with an empty list for its group.
- 10: RFC 9777, section 5.2.14: report sent from a link-local address to `ff02::16`.

## Doubts

- 10: the access list is written in words, without the syntax of a system, because no page on IPv6 access lists was opened today. Neighbor discovery is permitted by the first entry, so that MLD is the only failure. The scenario follows from RFC 9777; no Cisco page shows it.
- 09: the evidence follows the last table of the chapter. The extra item (a second querier) names an IGMPv3 router, because an IGMPv2 querier would change the reports of the hosts.
- 07: the order "access list, then source, then join" follows the description of `ssm map static` (the mapping applies only to a group that the access list accepts). The page gives no numbered sequence.
- 03: 224.0.0.77 is only an example of an address of the local control block. RFC 5771 says that this traffic isn't forwarded off the link.
- 02: "highest address" for the PIM designated router with equal priorities: RFC 7761 and the IOS XE page.

## Chapter to complete / correct

None beyond the additions already listed in Q-spcor-4d.

## Access and rules

- The three www.cisco.com WebFetch calls of this chapter were each alone in their message. No `curl` on that site. Pages were read as extracts.
- RFC 2236, 5771, 7761, 9776 and 9777 were downloaded from www.rfc-editor.org into the private scratch folder.
- No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
