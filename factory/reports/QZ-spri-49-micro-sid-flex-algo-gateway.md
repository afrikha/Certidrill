# QZ-spri-49-micro-sid-flex-algo-gateway — end-of-chapter quiz, SPRI, chapter 49

Date: 2026-12-23. 10 questions in `content/spri/quizzes/49-micro-sid-flex-algo-gateway.yaml`: 4.4.3 (4), 4.4.4 (6). Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 49-micro-sid-flex-algo-gateway` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, c, d, a, d, b, c. The right answer is the longest option in two of them, by three and one characters.

## Pages read

- IOS XR segment routing guide 26.x: SRv6 with Micro-SIDs (characters 0 to 200,000 and 270,000 to 370,000, of 401,285), Flexible Algorithm.
- IOS XR routing guide 26.x, "Implementing Routing Policy", characters 0 to 100,000 (matching of a prefix without `le` or `ge`).
- RFC 9800 (sections 4.1.1 and 4.1.2), RFC 9352 (locators of a Flexible Algorithm), read as text. RFC 9350: searched for participation and definition.

## Calculations

- Position 6: default algorithm R6 (15); delay R4 (4000); IGP without RED R3 (30); TE R5 (10). R6 would be the best for each metric, but it doesn't participate.
- Position 10: R1 to R3 costs 20 through R2 and 45 through R4 and R5; R2 to R5 costs 30 through R1 and R4, and 35 through R3; R3 to R5 costs 25 direct and 40 the other way; R5 to R7 costs 20 through R6 and 50 direct.

## Doubts

- Position 7: the order comes from the description of the two directions in the guide. The page has no verification output for the gateway, so none is shown.
- Position 8: the guide says that 10.0.2.0/24 without a qualifier "matches only one possible value". The effect on the SID (branch `else`, locator MAIN) is given by the exhibit.
- Position 9: RFC 9800 gives the rule (argument equal to zero, then the normal processing of End). The question doesn't ask whether the header is removed (PSP).
- Not tested: the gateway example of the guide with unequal route targets, the priority of a definition by default.

## Chapter to complete / correct

- Nothing wrong found in `49-micro-sid-flex-algo-gateway`.
- Optional addition, section `flex-algo-srv6`, after the policy SELECT-LOCATOR: "`203.0.113.0/24` matches this exact prefix only; add `le 32` for the longer ones." (tested at position 8). Source: https://www.cisco.com/c/en/us/td/docs/routers/asr9000/software/26xx/routing/configuration/guide/b-routing-cg-asr9000-26xx/implementing-routing-policy.html

## Access and rules

- Every www.cisco.com WebFetch of this quiz was alone in its message. No refusal, no instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
