# QZ-spri-11-ospf-is-is-compared — end-of-chapter quiz, SPRI, chapter 11

Date: 2026-12-23. 10 questions in `content/spri/quizzes/11-ospf-is-is-compared.yaml`, all on 1.1.1. Types: 6 single, 2 multi, 1 ordering, 1 dragdrop. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 11-ospf-is-is-compared` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: c, a, d, b, c, b. The right answer is the longest option in none of them.

## Figures recomputed

- System ID of 10.0.12.7: 010.000.012.007 → 0100.0001.2007.
- Area exit: OSPF 20 + 15 = 35 against 10 + 60 = 70; IS-IS follows the closest L1/L2 router (10 against 20), real cost 70.
- Migration: 4 + 4 + 4 = 12 against the default 10; 3 + 4 + 4 = 11 is still more than 10.

## Pages read

- IOS XR IS-IS guide (26.x), NCS 5000 IS-IS command reference (metric default 10, distance 115, metric styles, priority), IS-IS adjacency and area types, IS-IS pseudonode LSP (DIS election), MTU behavior on IOS XR and IOS, OSPF route database issues (network type mismatch), IOS XE 17.x IS-IS overview (`ip router isis`).
- RFC 1195, 2328, 5120, 5302, 5309, read as text.

## Doubts

- Position 7 (order of the migration): the order follows the chapter and the distances on the command reference; no Cisco page read gives this migration as a numbered procedure. The stem states the two requirements that fix the order.
- Position 9: the IS-IS effect of a link type mismatch was read in a search extract of the Cisco adjacency page and in RFC 5309, section 4.5. The OSPF effect is on the Cisco route database page.
- The number of areas of an IS-IS router is not tested: the stem of position 1 says that each router has one NET.

## Chapter to complete / correct

None is wrong for 1.1.1.

## Access and rules

- **Two slips on www.cisco.com, both mine, although the rule was in my instructions.** (1) The pseudonode LSP page (49627) was fetched in the same message as a shell command that downloaded RFC files. (2) Later, a guessed address of the IOS XE IS-IS overview (404) was fetched in the same message as a local `grep`, after I had noticed the first slip.
- The 404 was a wrong address, not a refusal: the right address was then used. No 401, 403 or 429.
- No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
