# QZ-sdsi-23-dlp-endpoint — end-of-chapter quiz (2026-12-23)

`content/sdsi/quizzes/23-dlp-endpoint.yaml`: 10 questions (5 single, 3 multi, 1 dragdrop, 1 ordering), all on 2.1.3. Check: 0 problem, 0 warning. Single answers: a c d b b; the right option is never the longest.

## Sources

Read with curl and searched by keyword: MITRE ATT&CK M1057, NIST SP 800-53 Rev. 5 (MP-7, AC-20(3), SC-7(10), SC-7(18)), SP 800-94, OWASP Cryptographic Storage Cheat Sheet, Microsoft Purview pages (endpoint DLP, DLP planning). No `www.cisco.com` page was needed. No refusal. The Microsoft pages carry a pointer meant for AI tools (`llms.txt`), ignored.

## Doubts

- 03: the stem says that the existing control examines a file after it is stored. No delay is asked.
- 06: that the tenant treats managed and unmanaged computers differently is given in the stem.
- 07: the behavior of the gateway during a failure is in the stem. It isn't the endpoint module, so the open doubt on endpoint DLP without a connection isn't touched.
- 09: the order (silent, then with notifications, then enforced) follows the deployment stages of the Microsoft planning page and the constraints of the stem.
- 08, last target: "no technical control sees a photograph" is the wording of the chapter, not a quote.

## Chapter to complete / correct

- Chapter 23, no sentence found wrong. The points of `Q-sdsi-2b.md` stay open (paste and upload are two actions, block with override, exact data match and document fingerprint).
- To complete, chapter 23, "Introduce the action in steps: monitor, tune, warn the user and ask for a reason, then block.": say that the owner of the data is involved first. Source: https://learn.microsoft.com/en-us/purview/dlp-overview-plan-for-dlp
