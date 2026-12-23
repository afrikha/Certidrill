# QZ-sdsi-31-soc-incident-tools — end-of-chapter quiz (2026-12-23)

`content/sdsi/quizzes/31-soc-incident-tools.yaml`: 10 questions (6 single, 2 multi, 1 dragdrop, 1 ordering). Objectives: 3.1.1 = 4, 3.1.2 = 6. The right answer is the longest option (ties included) in 1 of 6 `single` questions. Check: 0 problem, 0 warning.

## Sources

Downloaded with `curl` and searched for the points used, not read in full: NIST SP 800-61 Rev. 3 and 800-86, Cisco XDR (Incidents), Splunk SOAR (About, approvals). No `www.cisco.com` page was needed. No access was refused.

Compared with the mock-exam stems of the same objectives and with the quizzes 11 to 24 present at the time (beginning of their stems). Microsoft Learn pages, where read, carry a pointer to an index for language models: not used. No other text addressed to an AI was noticed.

## Doubts

- 10: near neighbor of `sdsi-3a-approval-expires-in-time`; the decision differs (four versions, two types of account, waits in sequence or in parallel). The behavior of an unanswered request is in the exhibit.
- 08: the facts about the XDR (90 days, connected products) are invented and given in the exhibit. They describe no real product.
- 06 and 09: design judgments. NIST supports the principles (asset inventory in the analysis, manual action beside automation), and the deciding facts are in the stem.
- No question asks whether a tool belongs to incident handling or to incident response.

## Chapter to complete / correct

Chapter `31-soc-incident-tools`:

- Nothing wrong found.
- Section "Automate, or ask a person?", after "Deletion, rebuild": add that the branch of a playbook is only as good as the inventory entry, and that an old or incomplete entry goes to the branch with approval (tested in 06). Source for the inventory in the analysis: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf (DE.AE-07).

No error found in the mock-exam questions of these objectives (stems and answers read, not the whole files).
