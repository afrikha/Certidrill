# QZ-spri-46-sr-policies-steering — end-of-chapter quiz, SPRI, chapter 46

Date: 2026-12-23. 10 questions in `content/spri/quizzes/46-sr-policies-steering.yaml`: 4.3.1 (6), 4.3.2 (4). Types: 7 single, 2 multi, 1 dragdrop. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 46-sr-policies-steering` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, c, d, a, c, b, d. The right answer is the longest option in two of them, by one and four characters.

## Pages read

- IOS XR segment routing guide 26.x, "Configure SR-TE Policies", characters 0 to 300,000 (of 385,189).
- RFC 9256 (sections 1, 2, 6 and 8), read as text.

## Calculations

- Position 9: R1 to R4 costs 20 through R2 and 35 through R3; R1 to R5 costs 30 and 45. Delays: 6000 against 16,000 to R4, 7000 against 17,000 to R5.
- Position 10: R1 to R5 costs 20 through R4 and 35 through R2; R5 to R6 costs 45 through R2 and R3, 50 through R4, R1, R2 and R3, and 60 on the direct link; R4 to R6 costs 40 through R1 and 55 through R5.

## Doubts

- The exhibits are tables of facts or configurations, not captured outputs.
- Position 5: the extract of the page confirms `dynamic` (local computation first) and `dynamic pcep` (SR-PCE only). It doesn't show a failure of the SR-PCEs; the stem gives the symptom.
- Position 7 is near `spri-4b-prefer-loss-to-igp-path`, but the answer is the opposite: with the drop configured, a second valid candidate path without the constraint still carries the traffic.
- Not tested: several colors on IOS XR, the word `name` of an affinity, the CO flag `10`.

## Chapter to complete / correct

- Nothing wrong found in `46-sr-policies-steering`.
- Optional addition, section `other-steering-fallback`, after "The policy then stays up in the control plane and drops its traffic while no path is valid.": a second candidate path without the constraint still takes the traffic, because the policy keeps a valid path (tested at position 7). Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/segment-routing/configuration/guide/b-segment-routing-cg-asr9000-26xx/configure-sr-te-policies.html

## Access and rules

- **One slip**: two www.cisco.com WebFetch calls (two parts of the SR-TE policy chapter) were sent in the same message. The other one of this quiz was alone in its message.
- No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
