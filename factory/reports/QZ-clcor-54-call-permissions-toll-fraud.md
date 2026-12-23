# QZ-clcor-54-call-permissions-toll-fraud — end-of-chapter quiz (2026-12-23)

File: `content/clcor/quizzes/54-call-permissions-toll-fraud.yaml`, 10 questions, English only, draft. World: Webex Calling (question 7 compares it with Unified CM 15).

- Objectives: 5.4.7 ×6 (1, 4, 5, 6, 8, 10), 5.3.1 ×4 (2, 3, 7, 9). Difficulty 1, 1, 2, 2, 2, then 3 ×5.
- Types: 7 single, 1 multi, 2 dragdrop. Right answers of the single questions: a 1, b 2, c 2, d 2. The right answer is the longest option once (question 10, user names of three or four letters).
- Check: `npx tsx factory/check-quiz.ts clcor 54-call-permissions-toll-fraud` → 0 problem(s), 0 warning(s).

## Sources read (2026-12-23)

- `https://help.webex.com/en-us/article/nt2lz3d`, `q94e8c`, `n8rhdrd` (and `n0xb944` for Verify Call Routing): whole pages with `curl`, all answered 200.
- `www.cisco.com`, Feature Configuration Guide for Unified CM 15, two WebFetch calls, each alone in its message: External Call Transfer Restrictions; Client Matter Codes and Forced Authorization Codes.
- No refusal. No instruction addressed to an AI.

## Doubts

1. `nt2lz3d` says that without the Cisco calling plan only internal calls are allowed. Read literally, it excludes premises-based PSTN. No question speaks of the PSTN connection of the location (same choice as C-clcor-9).
2. The case "custom call type against a location's digit pattern" isn't documented as a combination. In questions 8 and 10, the users have **Location Settings** for the types. In question 6, the workspace has custom types and the location has a pattern: the explanation uses the rule "digit patterns take precedence over permissions by call type", and the answer stays the only pair that works whichever setting wins, because the other options change other phones or leave the numbers of the security company in the present state.
3. The count of a pattern doesn't say how `+` is weighed. The compared patterns all begin with `+`.
4. Question 7: the correspondence between the two products is a comparison of roles (chapter, section `compare`), not a Cisco table. **Allow transfer/forwards** also acts on forwarding, Block OffNet to OffNet Transfer only on transfers; the explanation says it.
5. Question 5: **Reset All** "restores initial default settings", and the defaults are in the table of the same page. The default of Chargeable Directory Assistance is Allow there and Block in an API example: the options name only International, Premium, National and Internal, but the right option says "the other types are allowed", as the page does.

## Chapter to complete / correct

`54-call-permissions-toll-fraud`: nothing wrong found on the points tested. Optional additions:

- Section `prevention-plan`, "**Call intercept** is the emergency brake.": the user of an intercepted line hears that the line is out of service. Source: https://help.webex.com/en-us/article/n8rhdrd
- Section `call-types`, after the table: **Reset All** restores the initial values. Source: https://help.webex.com/en-us/article/nt2lz3d
- The additions of `Q-clcor-5a.md` and `Q-clcor-5d.md` remain valid.
