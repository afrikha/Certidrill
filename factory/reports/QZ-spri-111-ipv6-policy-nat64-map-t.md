# QZ-spri-111-ipv6-policy-nat64-map-t — end-of-chapter quiz

Date: 2026-12-23. `content/spri/quizzes/111-ipv6-policy-nat64-map-t.yaml`, 10 questions, draft, English only.

- Objectives: 1.6.4 in 5 questions (01, 03, 05, 06, 09), 1.6.5 in 5 (02, 04, 07, 08, 10).
- Types: 7 single, 1 multi, 1 ordering, 1 dragdrop. Right answers of the single questions: c a d b a d c; the right option is strictly the longest in 1 of 7 (2 more ties).
- Check: `npx tsx factory/check-quiz.ts spri 111-ipv6-policy-nat64-map-t` → 0 problem, 0 warning.
- PSID and block of question 10 recalculated by script (7050 → PSID 14, host bits 9 → `9e`).

## Sources read

Cisco (WebFetch, extracts): IOS XE IPv6 PBR, IOS XE MAP-T, IOS XE stateful NAT64, ASR 9000 7.7 access lists (first 100,000 characters). RFC 6052, 6146, 7597, 7599 as text.

## Doubts

- Question 05: the page says that the next hop must be in the RIB, directly connected and global. That R2 then forwards the packets with the routing table is in the stem as the symptom.
- Question 09: the Neighbor Discovery entries are explicit and the stem gives the symptom, so the answer doesn't depend on the implicit permits.
- Question 10: the rule "IPv4 host bits, then PSID, behind the rule prefix" is RFC 7597 section 5.2. The /56 example is on IOS XE only, as asked by C-spri-3.
- Titles of Cisco pages: same form as the mock-exam questions. WebFetch gave only the chapter title.
- No command was run on a device. The exhibits are configurations and a table of facts.

## Chapter to complete / correct

- `111-ipv6-policy-nat64-map-t`: nothing wrong found. Optional, in "MAP-T: IPv4 customers across an IPv6 network": the border router checks that the source port belongs to the port set of the customer before it translates (RFC 7599, section 8.3, https://www.rfc-editor.org/rfc/rfc7599.txt). Question 07 uses it; the chapter says it only for rules that differ.

## Access and rules

No refusal. No instruction addressed to an AI noticed. Each www.cisco.com WebFetch was alone in its message.
