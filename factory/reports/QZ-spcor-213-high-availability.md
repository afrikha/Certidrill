# QZ-spcor-213-high-availability — end-of-chapter quiz, SPCOR, chapter 213

Date: 2026-12-23. 10 questions in `content/spcor/quizzes/213-high-availability.yaml`. 2.8.1: positions 1, 4, 6. 2.8.2: 5, 10. 2.8.3: 2, 7, 9. 2.8.4: 3, 8. Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spcor 213-high-availability` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, d, a, c, d, b. The right answer is the longest option in 1 of 6.

## Pages read

- www.cisco.com, with WebFetch (extracts): ASR 9000 26.x Implementing IS-IS (first 100,000 characters), Implementing BGP (first 300,000), Configuring Link Bundling (first 100,000); ASR 9000 link bundling command reference; IOS XE OSPF Nonstop Routing and BGP NSF Awareness.
- RFC text, relevant sections: 5882 (4.3), 8706 (3.2), 3478 (2), 4724 (3), 3623 (2). RFC 5880 for the detection time.

## Calculations

- Position 8: 4 × 10 = 40; 4 − 1 + 1 = 4; 4 − 2 + 1 = 3 (the minimum: up); 4 − 3 + 1 = 2 (down).
- Position 9: R2 3 × max(100, 300) = 900 ms; R3 4 × max(200, 50) = 800 ms; R4 3 × max(150, 150) = 450 ms; R5 6 × max(50, 100) = 600 ms. With the multiplier of R1, by mistake, the order would be R5, R3, R4 and R2 together.

## Doubts

- Position 5: the BGP guide says that the line helps when BGP or TCP crashes, and not when the process is restarted. The stem says "crashes".
- Position 7: the timeline is invented and shows the deletion of the routes, so nothing rests on a deduction about a product. The rule is RFC 5882, section 4.3. The stem says that PE1 can run BFD on its line cards.
- Position 8: the exhibit is shortened from the sample of the command reference, with other values and the line "Maximum active links". The states Standby and Active are described there. The members' lines are left out on purpose.
- Position 10: the stem doesn't use `ha-mode sso`, because the IOS XE page about BGP NSR contradicts itself (see `Q-spcor-2f.md`).

## Chapter to complete / correct

No wrong sentence found. Optional additions, because the quiz tests them:

- Chapter 213, section `link-aggregation`: "LACP checks that both ends agree on each link" can add "and that all the links end on the same two routers" (source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/interfaces/configuration/guide/b-interfaces-hardware-component-cg-asr9000-26xx/configuring-link-bundling.html). The section can also say that a link in standby replaces a failed active link at once (https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/interfaces/command/reference/b-interfaces-hardware-component-cr-asr9000/link-bundling-commands.html).

## Access and rules

Each www.cisco.com WebFetch was alone in its message. RFCs read with `curl` from www.rfc-editor.org. No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
