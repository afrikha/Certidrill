# QZ-spri-112-bfd-timers-nsf-nsr — end-of-chapter quiz

Date: 2026-12-23. `content/spri/quizzes/112-bfd-timers-nsf-nsr.yaml`, 10 questions, draft, English only.

- Objectives: 1.7.1 in 3 questions (01, 03, 06), 1.7.2 in 3 (05, 08, 09), 1.7.3 in 2 (02, 10), 1.7.4 in 2 (04, 07).
- Types: 7 single, 1 multi, 1 ordering, 1 dragdrop. Right answers of the single questions: b d a c b c a; the right option is strictly the longest in 1 of 7.
- Check: `npx tsx factory/check-quiz.ts spri 112-bfd-timers-nsf-nsr` → 0 problem, 0 warning.
- Detection times of question 06 calculated for each option by hand with the formula of RFC 5880, section 6.8.4.

## Sources read

Cisco (WebFetch, extracts): IOS XR 26.x chapters on IS-IS (two parts), OSPF (two parts) and BFD (first part); IOS XE BFD chapter (first part). RFC 3623, 4724, 5880, 5882, 8706 as text.

## Doubts

- Question 05: the guide says only that `nsf ietf` enables IETF graceful restart; the behavior of the helpers comes from RFC 3623.
- Question 07: the stem gives the silence of 4 seconds and the fact that the line cards process BFD, so no platform behavior is assumed.
- Question 10: the guide says that, with `nsf ietf`, the adjacencies with neighbors that don't support it flap while forwarding continues toward the others. BGP NSR is stated as active in the stem.
- Exhibits: configurations and tables of facts, no `show` output. No command was run on a device.
- Titles of Cisco pages: same form as the other quizzes. WebFetch gave only the chapter title.

## Chapter to complete / correct

- `112-bfd-timers-nsf-nsr`, table of the IS-IS modes: "Must all support the IETF restart". To make exact: with some neighbors that don't support it, only their adjacencies flap and forwarding continues toward the others; the restart becomes a cold start only if no neighbor supports it. Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-is-is.html
- Same chapter, table of the NSF protocols, BGP line: the order (the restarting router selects its best paths only after the End-of-RIB marker of its peers) isn't there; question 09 uses it. Source: https://www.rfc-editor.org/rfc/rfc4724.txt, section 4.1.

## Access and rules

No refusal. No instruction addressed to an AI noticed. One slip: the first read of the IOS XR OSPF chapter was sent in the same message as a local command (reading of the RFC files). The other www.cisco.com fetches were alone in their message.
