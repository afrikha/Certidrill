# QZ-spcor-21-is-is-areas-routes — end-of-chapter quiz (2026-12-23)

`content/spcor/quizzes/21-is-is-areas-routes.yaml`: 10 questions (single 8, multi 1, ordering 1). Objectives: 2.1.1 ×6, 2.1.2 ×4. `check-quiz.ts`: 0 problem, 0 warning. The right answer is the longest option in 2 of 8 singles.

## Sources (read 2026-12-23)

- www.cisco.com with WebFetch, alone in its message each time (extracts): IOS XE 17 "IS-IS Overview and Basic Configuration"; NCS 5000 IS-IS command reference, whole page in two parts; XR 12000 release 4.1 IS-IS command reference from character 100,000 to the end (metric of a summary, meaning of ATT, P and OL).
- RFC text files, sections searched and read: 1195 (closest attached level 2 router, encapsulation), 3277, 5036 (exact match), 5302.
- No refusal, no instruction addressed to an AI.

## Figures recomputed

- Question 3: 10 + 90 = 100 through B1, 20 + 30 = 50 through B2.
- Question 5: smallest of 30, 20, 50, 40 = 20; average 35, sum 140; 10.10.32.0/22 covers .32 to .35.
- Question 6: 20 + 60 = 80 and 40 + 10 = 50 for the leaked /32; 20 against 40 for the default route.
- Question 10: 10.0.0.0/27 covers .0 to .31, so .21 is inside and .101 outside; 10.10.32.0/21 covers 10.10.32.0 to 10.10.39.255.

## Doubts

1. Question 5: the rule on the metric of the summary was found in the release 4.1 reference only. The current pages read don't contradict it.
2. Question 8: the exhibit is composed, with the columns ATT/P/OL of the release 4.1 reference. "Level 2 adjacencies first" follows from the definition of the bit (the router "can reach other areas"). IOS XR also has commands that force the bit; the stem doesn't mention them.
3. Question 9: the sequence follows RFC 3277 and the command reference. RFC 3277 describes a short moment in which the neighbors may still use the old LSP; the question ignores it.
4. Question 10: the fault follows from the exact match rule of RFC 5036, as the bank and the chapter say. No Cisco page read describes this case.
5. Question 2: RFC 1195 says that IS-IS packets use the normal encapsulation of OSI packets on each link type. "A distant host can't send an IS-IS packet through routers" is the sentence of the chapter.

## Chapter to complete / correct

No sentence found wrong. Optional addition: `21-is-is-areas-routes`, section `summary-overload`, sentence "Leave the /32 loopbacks out of summaries, because of the label paths.": name the reason, tested by question 10: an LDP label is used only if the routing table contains exactly the same prefix. Source: https://www.rfc-editor.org/rfc/rfc5036.txt
