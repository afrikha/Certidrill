# QZ-clcor-53-trunks-dial-plans-translation — end-of-chapter quiz (2026-12-23)

File: `content/clcor/quizzes/53-trunks-dial-plans-translation.yaml`, 10 questions, English only, draft. World: Webex Calling.

- Objectives: 5.4.5 ×3 (1, 4, 6), 5.4.6 ×3 (3, 5, 8), 5.4.4 ×4 (2, 7, 9, 10). Difficulty 1, 1, 2, 2, 2, then 3 ×5.
- Types: 8 single, 1 multi (three answers), 1 dragdrop. Right answers of the single questions: a 3, b 1, c 2, d 2. The right answer is never strictly the longest option (two ties: patterns and trunk names).
- Check: `npx tsx factory/check-quiz.ts clcor 53-trunks-dial-plans-translation` → 0 problem(s), 0 warning(s).
- The matches, the counts of numbers and the replacements of questions 7, 8 and 10 were recomputed with a script (patterns converted to regular expressions), not in Control Hub.

## Sources read (2026-12-23)

`https://help.webex.com/en-us/article/n0xb944`, `nib9o6h` and `t9xctu`, whole pages with `curl`, all answered 200. `www.cisco.com` was not needed. No refusal. No instruction addressed to an AI on these pages.

## Doubts

1. Question 9: `nib9o6h` says that translation patterns act on the dialed digits before the call is routed. The order "translation before extension" is written in full only in the Preferred Architecture used by chapter 51.
2. Question 10: the page gives the case where all the trunks of priority 1 are unreachable. The case of one offline trunk beside another of the same priority follows from "calls are distributed among trunks with the same priority" and "lower priority if not available". The mock-exam question `clcor-5c-rg-one-of-two-fails` rests on the same reading.
3. Question 4: the button is named **Retrieve Username and Reset Password** when the trunk is created and **Retrieve Username and Password** in "Modify a trunk" on the same page. The question uses the first name.
4. No question uses the preference of `X` over `!` in dial plans, the uniqueness of a dial plan pattern, or the SIP responses that cause a new attempt (Preferred Architecture only).
5. The exhibits are summaries written for the questions, not Control Hub screens.

## Chapter to complete / correct

`53-trunks-dial-plans-translation`: nothing wrong found on the points tested. Optional:

- Section `translation-patterns`, "It doesn't apply to emergency calls.": the page also excludes repair calls, call center callbacks and a few feature access codes. Source: https://help.webex.com/en-us/article/nib9o6h
- Section `dial-plans`, "But without a **route list**, Unified CM users can't use the cloud PSTN of Webex Calling": `n0xb944` says without condition that calls from premises users can't access the cloud PSTN. No question uses this point. Source: https://help.webex.com/en-us/article/n0xb944
- The additions listed in `Q-clcor-5c.md` remain valid.
