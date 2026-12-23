# QZ-spcor-22-is-is-metrics-topologies — end-of-chapter quiz, SPCOR, chapter 22

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/22-is-is-metrics-topologies.yaml`: 2.1.4 six, 2.1.3 four. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spcor 22-is-is-metrics-topologies` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, b, c, a, d, b. The right answer is the longest option in none (position 1: two digits, as two other options).

## Figures recomputed

- Position 1: 3 × 10 = 30.
- Position 6: today 10 + 20 = 30 and 20 + 10 = 30 through R2, 15 + 25 = 40 and 25 + 15 = 40 through R3. With the two changes, 15 + 15 = 30 both ways. The ten pairs of options were compared: only this one gives equal costs in the two directions.
- Position 8: IPv4 10 + 10 = 20; IPv6 30 + 30 = 60; loopback of R2 over the direct link, 10.
- Position 10: 100 + 100 = 200 and 20 + 100 + 100 = 220 from R1; 100 + 5 = 105 and 100 + 10 + 100 = 210 from R4.

## Pages read

- www.cisco.com, with WebFetch (extracts): ASR 9000 26.x "Implementing IS-IS" (first part), NCS 5000 IS-IS command reference (two parts), IOS XE 17.x multitopology page and IS-IS for IPv6 page, XR 12000 reference 4.1 (one part, not used as a reference).
- RFC 1195, 5120 and 5305 (relevant sections).

## Doubts

- Position 4: the facts are given as a table, not as router output. That R1 ignores the old TLVs comes from the command reference ("generates and accepts only new-style TLV objects").
- Position 7: the two checks of the database are good practice, not steps of a Cisco procedure. The order of the three styles follows from what each one generates and accepts, and the stem states the plan.
- Position 8: the stem says that a family can have its own overload bit (ASR 9000 guide, RFC 5120 sections 4 and 5); the chapter doesn't say it.
- Position 10: `metric 100` as the default of the instance is taken from the chapter; the extracts read today don't show the sentence.

## Chapter to complete / correct

No sentence found wrong. Optional addition to `22-is-is-metrics-topologies`, section `maximum-metric`: in multitopology, the overload bit is set for one address family at a time on IOS XR ("If the IPv4 overload bit is set... they can still use the router for IPv6 transit traffic"). Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-is-is.html

## Access and rules

No refusal, no instruction addressed to an AI noticed. Each www.cisco.com WebFetch was alone in its message. No git command, no sub-agent, no page saved in the repository.
