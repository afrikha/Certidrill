# QZ-spri-114-bgp-pic-additional-paths — end-of-chapter quiz

Date: 2026-12-23. `content/spri/quizzes/114-bgp-pic-additional-paths.yaml`, 10 questions, draft, English only.

- Objectives: 1.7.5 in 4 questions (01, 03, 06, 08), 1.7.7 in 6 (02, 04, 05, 07, 09, 10).
- Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Right answers of the single questions: b c a d b a c; the right option is strictly the longest in 1 of 7.
- Check: `npx tsx factory/check-quiz.ts spri 114-bgp-pic-additional-paths` → 0 problem, 0 warning.

## Sources read

Cisco (WebFetch, extracts): IOS XE chapters on BGP PIC and on additional paths; ASR 9000 BGP command reference (first 100,000 characters); ASR 9000 RPL command reference (from 100,000); NCS 5500 BGP PIC chapter (7.9.x); IOS XR 26.x BGP chapter from 100,000 to the end. RFC 7911 as text.

## Doubts

- Question 01: the IOS XE page says that the switch takes the same time for all the prefixes. The shared path list is the explanation of the course and of the IETF draft, not a sentence seen on this page today.
- Question 06: the page says that CEF recursion is disabled for next hops learned with a /32 mask. That a default route therefore doesn't keep the next hop alive follows from it, and the chapter says it.
- Question 07: the stem speaks of a labeled route, because IOS XR doesn't support best external for unlabeled ones.
- Question 08: the local repair (R2 to R3) is placed before the withdrawal, as in the principle of PIC. The IOS XE page gives the same order for the loss of the link of the border router.
- Question 10: the best-path rule "external before internal" is normal BGP selection; the exhibit gives the local preferences, and the stem says that the other attributes are equal. The function `additional-paths send` on a border router toward the reflector isn't among the options (doubt of C-spri-4).
- Exhibits: configurations and tables of facts, no `show` output.

## Chapter to complete / correct

- `114-bgp-pic-additional-paths`, "`set path-selection all advertise`" and "`backup 1 advertise install`": I didn't find these two forms in the parts of the pages read today. The NCS 5500 page shows `backup 1 install`, `backup 1 install multipath-protect [advertise]` and `multipath advertise`. To check on the first part of the IOS XR BGP chapter: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-bgp.html . No question of this quiz depends on it (question 04 only says that the policy ADD-ALL is correct).

## Access and rules

No refusal. No instruction addressed to an AI noticed. Each www.cisco.com WebFetch of this chapter was alone in its message.
