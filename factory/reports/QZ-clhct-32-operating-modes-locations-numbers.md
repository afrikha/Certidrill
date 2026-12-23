# QZ-clhct-32-operating-modes-locations-numbers: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/32-operating-modes-locations-numbers.yaml`, 10 questions.

| Objective | Questions |
|---|---|
| 3.2.1 Operating modes | 2, 5, 7, 10 |
| 3.2.2 Locations | 3, 4, 8 |
| 3.2.3 Numbers | 1, 6, 9 |

- Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Five exhibits.
- The right answer is the longest option in at most 1 of the 6 `single` questions. Positions: b, d, a, c, a, c.
- Check: `npx tsx factory/check-quiz.ts clhct 32-operating-modes-locations-numbers` gives 0 problem, 0 warning.
- The 37 mock-exam questions of these objectives were read. The quiz tests other decisions: number that can't be deleted because it is assigned, one mode in two time zones, location without a PSTN connection, extension identical to a national number, service missing in the list of a manager, block of numbers, mode with **Normal operation** turned off, prefix already in Active Directory, transfer of a main number, mode of a location against mode of the organization.

## Pages read

All with `curl`, code 200: `https://help.webex.com/en-us/article/` + `fozeml`, `n5dkowx` (not cited), `njvdjf2`, `wkj3f0`, `pxtu15`, `n0xb944`. No www.cisco.com page.

## Doubts

1. Question 3: the pages describe the choice of a PSTN connection for each location, but give no symptom table. "Internal calls work, outside calls don't" is the text of the chapter, and the exhibit shows that nothing is configured.
2. Question 9: no page gives the four steps as one list. The order follows from the rules of `wkj3f0` (a main number can't be moved, a number must be active and unassigned, a main number is mandatory with extension-only users). The deletion and the inactive state are the two distractors.
3. Question 7: the page doesn't show an example with the toggle turned off. It says that the normal schedule consists of the modes that are enabled for normal operation.
4. Question 10: the services have the same time zone by the stem, so that only the level, the order and the type of forwarding decide.
5. Modes without a schedule, and the effect of an enforced outbound digit on a destination in +E.164 (`pxtu15` can be read in two ways), aren't tested.

## Chapter to complete / correct

Chapter `32-operating-modes-locations-numbers`: no wrong sentence found. To check or add:

- Section `location-dialing`, "Save the destination with the digit, or in E.164 format": https://help.webex.com/en-us/article/pxtu15 says that external destinations "will no longer work if an outbound dial digit isn't included", then that the system ignores the digit requirement for calls in E.164 format. The two sentences agree only if the first one means national formats. Keep the sentence, but no question should depend on it.
- Section `mode-wrong`, table of the colors: add the third case of amber, a manual change to another mode that is in its own schedule but has a lower rank. Source: https://help.webex.com/en-us/article/n5dkowx
- Section `numbers`: mobile numbers are added as inactive and become active when they are assigned to a user. Source: https://help.webex.com/en-us/article/wkj3f0
- Section `location-main-number`: a new announcement language applies only to new users and devices. Source: https://help.webex.com/en-us/article/njvdjf2

No instruction addressed to an AI was noticed in the pages.
