# QZ-clhct-64-hybrid-data-security: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/64-hybrid-data-security.yaml`, 10 questions.

- Objective: 6.3.1 (the only one of the chapter), ten questions.
- Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Exhibits in questions 6, 7 and 10.
- The right answer is the longest option in 1 of the 6 `single` questions. Positions: b, d, a, c, d, b.
- Check: `npx tsx factory/check-quiz.ts clhct 64-hybrid-data-security` gives 0 problem, 0 warning.
- Read first: the 14 mock-exam questions of 6.3.1, the CLCOR questions on Hybrid Data Security and the CLCOR quiz of chapter 59.

## Page read

https://help.webex.com/en-us/article/n5hs5mg (`curl`, 200), all sections except the details of the Podman and Nutanix installation. No www.cisco.com page.

## Doubts

1. Question 5: the guide says that after a soft reset the old and new passwords both work for up to 10 days. The figure doesn't decide: the replacement takes two days and the explanation says "some days".
2. Question 9: the order comes from the section "Rotate Main key" (updated in November 2026). The logs and the audit log of Control Hub both confirm the rotation; only the logs are named. The stem excludes a standby data center, which adds a passive ISO.
3. Question 10: the guide says that the two databases are synchronized and that the active nodes and the active database must be in the same data center. It doesn't describe how the copy is made active, so the stem says that this is done.
4. Question 1: the stem says that all the nodes are destroyed, because running nodes that already took the configuration can work without a mounted ISO.
5. Neighbours to compare in the review: question 7 and `clhct-6b-hds-user-removed-from-trial` (effect on the keys there, place of management here); question 9 and `clhct-6b-hds-standby-after-rotation`; question 1 and `clcor-5f-hyb-hds-what-to-back-up`.

## Chapter to complete / correct

Chapter `64-hybrid-data-security`:

- Section `maintenance`, "**The main key** can be rotated too, in the Setup Tool. This gives a new ISO for every active node. Back it up at once.": add the order (backup of the database and of the current ISO, rotation in the Setup Tool, copy of the new ISO, one node at a time, verification in the logs), and that the older ISO files can't be used any more. Source: https://help.webex.com/en-us/article/n5hs5mg
- Section `failures`, paragraph on the second data center: add what happens afterwards, when the first site works again: the second one goes back to passive mode. Same source.
- The points already listed in `factory/reports/Q-clhct-6b.md` remain valid.

No sentence was found wrong beyond these points. No instruction addressed to an AI was noticed in the page. The page prints a registry login and a default password: they aren't in the quiz.
