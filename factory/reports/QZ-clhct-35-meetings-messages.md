# QZ-clhct-35-meetings-messages: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/35-meetings-messages.yaml`, 10 questions.

| Objective | Questions |
|---|---|
| 3.3.1 Meetings | 1, 3, 5, 6, 10 |
| 3.4.1 Messages | 2, 4, 7, 8, 9 |

- Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Five exhibits.
- The right answer is the longest option in 1 of the 6 `single` questions. Positions: d, a, b, c, a, b.
- Check: `npx tsx factory/check-quiz.ts clhct 35-meetings-messages` gives 0 problem, 0 warning. The four dates of question 8 were calculated by script.
- The mock-exam questions of these objectives were read. The quiz tests other decisions: constant number of a Personal Room, failure in many places at the same time, function turned off for the host, files limited to the trusted network, media over TCP in one office, reading of the color of a line, table of tests for four users, order in which messages disappear, invitations between four organizations, transport shown after a network change.

## Pages read

With `curl`, code 200: `https://help.webex.com/en-us/article/` + `ni3wlvw`, `nlapmibb`, `WBX9000036485`, `WBX000028782`, `agrt8`, `pesuw`, `baztm6`; also `ne9iydeb`, `ov50hy` and `b2exve` (not cited). No page of www.cisco.com was necessary.

## Doubts

1. Question 2: the messaging page recommends the service status in its section on access to the app ("If the issue is affecting multiple participants, check for Service Status"), not again in the section on messages. The chapter gives the same advice for messages.
2. Question 4: the name of the switch that limits file sharing to the trusted network isn't clear in `pesuw` (the same name is used for two behaviors). The question describes the behavior and doesn't name the switch.
3. Question 6: `ni3wlvw` gives the thresholds (5 % and 400 ms) for the map and the live meetings, and says that the lines use the end-to-end loss and the average latency. The thresholds are written in the exhibit.
4. Question 7: the page gives the tests, not a table of conclusions. The conclusions follow by elimination from the exhibit and the stem.
5. Question 8: the retention periods are examples written in the exhibit. The question uses only group spaces.
6. Question 9: all the settings apply to all users, so the doubt on selected groups in `agrt8` plays no role.
7. Question 10: the record can't prove that UDP is blocked. The question asks for the first check, not for the cause.

## Chapter to complete / correct

Chapter `35-meetings-messages`: no wrong sentence found. Optional additions:

- Section `files-history`, "The content of a group space follows the retention of the organization that **owns** the space.": add the case of a conversation between two people, where each organization owns the content of its own employee, and say that the organization still owns the space if its creator leaves. Source: https://help.webex.com/en-us/article/baztm6
- Section `cannot-join`, paragraph on **Join meeting time**: only the first join of a participant is measured, and participants who join over the PSTN have no value. Source: https://help.webex.com/en-us/article/ni3wlvw
- Section `cannot-join`, table of the two restrictions: users who join with a personal address or as guests can bypass them, unless the devices of the company carry a token. Source: https://help.webex.com/en-us/article/nlapmibb
- Section `external`, last paragraph: an internal communication policy that is older than the retroactive enforcement must be deleted and created again to act on existing spaces. Source: https://help.webex.com/en-us/article/ne9iydeb

No instruction addressed to an AI was noticed in the pages.
