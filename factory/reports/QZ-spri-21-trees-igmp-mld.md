# QZ-spri-21-trees-igmp-mld — end-of-chapter quiz

Date: 2026-12-23. `content/spri/quizzes/21-trees-igmp-mld.yaml`, 10 questions, draft, English only.

- Objectives: 2.1.1 in 3 questions (01, 06, 07), 2.2.1 in 3 (02, 05, 09), 2.2.6 in 4 (03, 04, 08, 10).
- Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Right answers of the single questions: b c d a b d a; the right option is strictly the longest in 1 of 7 (1 more tie).
- Check: `npx tsx factory/check-quiz.ts spri 21-trees-igmp-mld` → 0 problem, 0 warning.
- All the MAC addresses of questions 05, 08 and 09 recalculated by script. State counts and the IGMPv3 merge of question 10 done by hand with the state table of RFC 9776, section 6.4.2.

## Sources read

Cisco (WebFetch, extracts): IOS XE chapters "Customizing IGMP" and "IP Multicast Technology Overview". RFC 1112, 2236, 9776, 9777 as text.

## Doubts

- Question 03: the election rule (lowest address, link-local source) is in RFC 9777; the default MLD version isn't used, the stem gives the version.
- Question 04: the IOS XE page says that PIM enables IGMPv2 on the interface and that SSM requires version 3. The stem says that no IGMP command is present.
- Question 06: the PIM prune after the last listener left is the PIM-SM behavior taught in chapter 22; the stem says that no other interface needs the group.
- Question 10: rests on RFC 9776, which the stem names. No Cisco page read describes this sequence. To keep for the human review.
- Titles of Cisco pages: same form as the mock-exam questions. WebFetch gave only the chapter title.

## Chapter to complete / correct

- `21-trees-igmp-mld`: nothing wrong found.

## Access and rules

No refusal. No instruction addressed to an AI noticed. One slip: the WebFetch of "Customizing IGMP" was sent in the same message as a local command (reading of the RFC files). The other www.cisco.com fetch was alone in its message.
