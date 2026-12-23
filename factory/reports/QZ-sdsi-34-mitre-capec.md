# QZ-sdsi-34-mitre-capec — end-of-chapter quiz (2026-12-23)

`content/sdsi/quizzes/34-mitre-capec.yaml`: 10 questions (6 single, 2 multi, 1 dragdrop, 1 ordering). Objectives: 3.4.1 = 10. The right answer is the longest option (ties included) in 1 of 6 `single` questions. Check: 0 problem, 0 warning.

## Sources

Downloaded with `curl` and searched for the points used: CAPEC (About, Glossary, Use Cases, New to CAPEC, views 1000 and 3000, entries 1, 7, 22, 66, 94, 125, 248, 600, version 3.9). No `www.cisco.com` page was needed. No access was refused.

Compared with the mock-exam stems of the same objectives and with the quizzes 11 to 24 present at the time (beginning of their stems). Microsoft Learn pages, where read, carry a pointer to an index for language models: not used. No other text addressed to an AI was noticed.

## Doubts

- 09: the conditions are shortened from the prerequisites of the four entries. The exhibit says that a pattern is a problem only if its condition is met.
- 07: the levels (category, meta, standard, detailed) were read on the entries; the exhibit paraphrases them and doesn't give the level.
- 04: the page "New to CAPEC" exchanges the descriptions of the two views. The question follows the objective of each view's own page.
- 10: the incident is invented. CAPEC-600 recommends multi-factor authentication and an intelligent throttling.
- No question on the number of patterns, the release or an identifier alone.

## Chapter to complete / correct

Chapter `34-mitre-capec`:

- Nothing wrong found.
- Section "From a pattern to a design requirement", row "Credential Stuffing (CAPEC-600)", "MFA for all users; limited attempts, without locking victims out": add that a limit per source address doesn't stop an attack from thousands of addresses. Source: https://capec.mitre.org/data/definitions/600.html

No error found in the mock-exam questions of these objectives (stems and answers read, not the whole files).
