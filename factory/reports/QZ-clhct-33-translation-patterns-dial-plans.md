# QZ-clhct-33-translation-patterns-dial-plans: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/33-translation-patterns-dial-plans.yaml`, 10 questions.

| Objective | Questions |
|---|---|
| 3.2.4 Translation patterns | 1, 3, 5, 8, 9 |
| 3.2.6 Dial plans | 2, 4, 6, 7, 10 |

- Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Five exhibits.
- The right answer is the longest option in at most 1 of the 6 `single` questions. Positions: c, a, d, b, b, c.
- Check: `npx tsx factory/check-quiz.ts clhct 33-translation-patterns-dial-plans` gives 0 problem, 0 warning.
- Matches of questions 5, 7 and 9 were checked with regular expressions, the numbers of expansions by hand.
- The 31 mock-exam questions of these objectives were read. The quiz tests other decisions: group and constant digits, extent of a dial plan, level that can't be changed, pattern refused because it exists in another plan, tie between two patterns, four destinations in one configuration, choice between ranges of several plans, extension hidden by a translation, order of the winning patterns, patterns that complete a plan.

## Pages read

- With `curl`, code 200: `https://help.webex.com/en-us/article/` + `nib9o6h`, `n0xb944`, `pxtu15` (not cited).
- www.cisco.com: one WebFetch, alone in its message, of the Preferred Architecture for Webex Calling (August 2025, PDF). The tool gave no text, but saved the file outside the repository, where `pdftotext` read it.

## Doubts

1. Questions 4, 6, 7, 8 and 10 rest on the Preferred Architecture for the order of the search, the uniqueness of a pattern and the preference of `X` over `!`. The help pages don't contradict it.
2. Question 6, target `914025550150`: the architecture says that telephone numbers of Webex Calling are searched before the dial plans, with a simple conversion of the national prefix.
3. Question 10: the architecture has two sentences on the conversion before a dial plan ("No dialing normalization is applied", and a general sentence on page 33 that says that the national plan is applied before the match). Both agree if the conversion makes the search start again. The exhibit gives the result of each test, so the answer doesn't depend on this point.
4. Question 8: the corrective pattern is at the level of the location and is also the more specific one. The open question (location pattern against a more specific organization pattern) isn't tested.

## Chapter to complete / correct

Chapter `33-translation-patterns-dial-plans`:

- Section `key-points`, "Different values of **Dialed digits** and **Called number** reveal a translation.": already reported by Q-clhct-3b as too general. No question rests on it. Source: https://help.webex.com/en-us/article/nmug598
- Section `translation-selection`, optional: after the comparison digit by digit, a last tie is decided by the alphabetical order of the patterns. Source: https://help.webex.com/en-us/article/nib9o6h
- Section `order`, step 4, optional: an extension wins against an on-net number and a telephone number, and a feature access code can be the result of a translation (useful to keep the codes of the old system). Source: https://www.cisco.com/c/dam/en/us/td/docs/solutions/CVD/Collaboration/hybrid/AltDesigns/PA-WbxCall.pdf
- Section `dial-plan-miss`, optional: say that a pattern without `+` in national format with the country code (`1...`) can match a dialed string and not the same number in +E.164. Same source.

No instruction addressed to an AI was noticed in the pages.
