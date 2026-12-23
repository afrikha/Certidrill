# QZ-spcor-31-ldp — end-of-chapter quiz, SPCOR, chapter 31

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/31-ldp.yaml`. 3.1.1: positions 2, 8, 9. 3.1.2: 5, 10. 3.1.3: 1, 3, 4, 6, 7. Types: 7 single, 2 multi, 1 dragdrop. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spcor 31-ldp` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, c, b, d, c, a, c. The right answer is the longest option in 1 of 7.

## Pages read

- www.cisco.com, with WebFetch (extracts): ASR 9000 26.x Implementing MPLS Label Distribution Protocol (first 100,000 characters); ASR 9000 LDP command reference (whole page, in two overlapping parts).
- RFC text, relevant sections: 5443 (2, 3), 5036 (2.6.2.2, 3.5.7.1).

## Calculations

- Position 9: 20 + 20 = 40; 20 + 20 + 10 = 50; 16777214 + 10 = 16777224 by the direct link to R2 and then R4.
- Position 10: 5 minutes = 300 s < 600 s; 15 minutes = 900 s > 600 s.

## Doubts

- Position 7: the stem gives the rule of the exact match (RFC 5036, section 3.5.7.1). The label of ABR1 for its own summary (implicit null) is an invented fact of the exhibit. That ABR1 can't use the VPN label of PE4 follows from the MPLS VPN model.
- Position 8: the direction of the effect (each router announces its own side) follows from the way IS-IS announces metrics. The exhibit shows both metrics, so the answer doesn't depend on a deduction about IOS XR.
- Position 6: the state `Incomplete` with a neighbor that doesn't accept targeted hellos comes from the chapter and from the default of the command reference ("not accepted from any source"). The stem excludes the other causes. The state `Deferred` was read in the example of `igp sync delay on-proc-restart`, and in the chapter for a configured delay.
- Position 10: `duration` is given, because the default duration on IOS XR isn't clear in the Cisco pages (see `C-spcor-6.md`).

## Chapter to complete / correct

No wrong sentence found. Optional addition, because the quiz tests it:

- Chapter 31, section `ldp-igp-sync`: "Configure synchronization at both ends: each router announces only the metric of its own side, so a router without the command still sends its traffic on the link too early." Source for the metric on each link: https://www.rfc-editor.org/rfc/rfc5443.txt (section 2).

## Access and rules

Each www.cisco.com WebFetch was alone in its message. RFCs read with `curl` from www.rfc-editor.org. No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
