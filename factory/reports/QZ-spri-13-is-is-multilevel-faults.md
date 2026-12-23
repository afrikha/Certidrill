# QZ-spri-13-is-is-multilevel-faults — end-of-chapter quiz, SPRI, chapter 13

Date: 2026-12-23. 10 questions in `content/spri/quizzes/13-is-is-multilevel-faults.yaml`: 1.3.1 (7), 1.3.2 (3). Types: 7 single, 1 multi, 1 ordering, 1 dragdrop. Difficulty 1, 1, 2, 2, 2, then 3.

- Check: `npx tsx factory/check-quiz.ts spri 13-is-is-multilevel-faults` → 0 problem(s), 0 warning(s).
- Right answers of the `single` questions: b, a, d, c, b, d, c. The right answer is the longest option in 2 of 7.

## Figures recomputed

- 10.1.16.0/24 to 10.1.31.0/24 → 10.1.16.0/20, mask 255.255.240.0.
- Exits: 15 + 50 = 65 through R2, 25 + 30 = 55 through R3; closest exit R2 (15 against 25).

## Pages read

- IOS XR: IS-IS guide 26.x; ASR 9000 IS-IS command reference (`attached-bit receive ignore`, `attached-bit send`, `hello-password`, `lsp-password`, `circuit-type`); NCS 5000 IS-IS command reference (`propagate level`, metric styles).
- IOS XE: IS-IS command reference L through V (`redistribute isis` needs `metric-style wide`), Customizing IS-IS (17.x, `summary-address ... tag`, smallest metric), IS-IS route tags (Catalyst 9000, tag lost in a summary).
- IOS XR routing policy guide 26.x (inline prefix sets, default drop), read after the quiz was written; it confirms position 7.
- RFC 1195 and RFC 5302, read as text.

## Doubts

- Position 6: the method (add the new area address, then remove the old one) is in RFC 1195. The IOS XR guide says that several NETs give several area addresses; it doesn't describe the procedure.
- Position 7: the `eq 24` condition follows the prefix-set syntax of the course. No page read shows this exact policy at the `propagate` attach point.
- Position 8: symptoms put together from the command references and RFC 5120. The LSP password case follows from the two separate commands.
- The page on route tags is for Catalyst 9000 switches (IOS XE 17). The stem says IOS XE and names no model.
- Exhibits are composed, not captured.

## Chapter to complete / correct

- Nothing wrong.
- Optional addition to `13-is-is-multilevel-faults`, section `adjacencies`: how to change an area address without losing the level 1 adjacencies (add the new NET everywhere, then remove the old one). Chapter 11 only says that several NETs help to merge or split areas. Source: https://www.rfc-editor.org/rfc/rfc1195.txt, section 1.2.

## Access and rules

- Every www.cisco.com WebFetch of this quiz was alone in its message. (Two slips happened while chapter 11 was being written: see its report.)
- No refusal. No instruction addressed to an AI noticed. No git command, no sub-agent, no page saved in the repository.
