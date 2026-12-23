# QZ-clhct-63-security-realms: end-of-chapter quiz

Date: 2026-12-23. File: `content/clhct/quizzes/63-security-realms.yaml`, 10 questions.

- Objectives: 6.2.1 one question (3, and a part of 6), 6.2.2 three (1, 4, 7), 6.2.3 two (2, 8), 6.2.4 two (5, 10), 6.2.5 two (6, 9).
- Types: single 6, multi 2, dragdrop 1, ordering 1. Difficulty: 1, 1, 2, 2, 2, then 3 five times. Exhibits in questions 7 and 9.
- The right answer is the longest option in 1 of the 6 `single` questions. Positions: c, a, d, b, c, d.
- Check: `npx tsx factory/check-quiz.ts clhct 63-security-realms` gives 0 problem, 0 warning.
- Read first: the mock-exam questions of 6.2.x and 6.3.1, the CLCOR questions on Hybrid Data Security and the CLCOR quiz of chapter 59.

## Pages read

- https://help.webex.com/en-us/article/n5hs5mg and https://help.webex.com/en-us/article/yih9oo (`curl`, 200).
- https://www.cisco.com/c/dam/en/us/td/docs/voice_ip_comm/cloudCollaboration/spark/esp/cisco-spark-security-white-paper.pdf: one WebFetch, alone in its message. The tool gave no text but saved the PDF outside the repository; it was read with `pdftotext`.

## Doubts

1. Questions 2, 3, 5, 8 and 10 rest mainly on the messaging security paper of December 2022, still online. It says "master key"; the quiz says "main key", like the current guide.
2. Question 10: the paper lists document previews and API access among the functions that need a *cloud* service, and search indexing among those that a customer can run on premises. The guide confirms the previews (cloud agents, which the ISO can disable): the stem says that the default settings apply.
3. Question 9 combines documented facts (content encrypted with the content keys, keys encrypted in the database with the main key, main key in the ISO). The guide doesn't describe such thefts.
4. Question 6: the records are simplified and invented; the stem says so.
5. Neighbours to compare in the review: question 7 and `clhct-6b-kms-owner-checks` (checks of the owner there, direction of the request here); question 9 and `clhct-6a-idn-copy-of-the-storage` (no main key there); question 4 and `clhct-6b-kms-dd-who-holds-main-key`.

## Chapter to complete / correct

Chapter `63-security-realms`:

- Section `compliance`, table "Function that needs readable content": optional, add a column that says where the function runs with Hybrid Data Security. Previews and the REST API need a service of the Webex cloud; search indexing and eDiscovery can use components on the customer's site. Source: the messaging security paper above, section "Feature Access to Keys".
- Section `what-moves`, "The messages stay in the cloud, encrypted, and the cloud can't open them alone.": optional, add that cloud services such as previews can still request keys from the nodes, unless the administrator disables the cloud agents. Source: https://help.webex.com/en-us/article/n5hs5mg

No sentence of the chapter was found wrong. No instruction addressed to an AI was noticed in the pages.
