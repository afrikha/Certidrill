# QZ-sdsi-33-design-changes-incident — end-of-chapter quiz (2026-12-23)

`content/sdsi/quizzes/33-design-changes-incident.yaml`: 10 questions (6 single, 2 multi, 1 dragdrop, 1 ordering). Objectives: 3.3.1 = 10. The right answer is the longest option (ties included) in 1 of 6 `single` questions. Check: 0 problem, 0 warning.

## Sources

Downloaded with `curl` and searched for the points used, not read in full: NIST SP 800-61 Rev. 3, 800-184, 800-209, 800-53 Rev. 5. No `www.cisco.com` page was needed. No access was refused.

Compared with the mock-exam stems of the same objectives and with the quizzes 11 to 24 present at the time (beginning of their stems). Microsoft Learn pages, where read, carry a pointer to an index for language models: not used. No other text addressed to an AI was noticed.

## Doubts

- 05: that a passkey has no request to approve from a distance is general knowledge of the mechanism (see chapter 12), not a quote from the page cited.
- 06: SP 800-209 describes immutability and locking. Separate backup accounts are the reading of the chapter.
- 09: no standard gives this order. It follows from the four decisions of the management in the stem.
- 07: "service passwords replaced" and "account of the intruder deleted" are classified together, because the item joins eradication and recovery, as the chapter does.

## Chapter to complete / correct

Chapter `33-design-changes-incident`:

- Nothing wrong found.
- Section "Don't rebuild the same weakness", after "Service accounts, forgotten administrator accounts...": add that a password change in the directory doesn't change a local account of the same name (tested in 10). Source for the check before production: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf (RC.RP-05).
- Section "Incident to design change": add the help desk that registers a new factor after a call (tested in 08). Source for the principle: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf (IA-5).

No error found in the mock-exam questions of these objectives (stems and answers read, not the whole files).
