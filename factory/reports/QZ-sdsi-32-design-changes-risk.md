# QZ-sdsi-32-design-changes-risk — end-of-chapter quiz (2026-12-23)

`content/sdsi/quizzes/32-design-changes-risk.yaml`: 10 questions (6 single, 2 multi, 1 dragdrop, 1 ordering). Objectives: 3.2.1 = 10. The right answer is the longest option (ties included) in 1 of 6 `single` questions. Check: 0 problem, 0 warning.

## Sources

Downloaded with `curl` and searched for the points used, not read in full: NIST SP 800-30 Rev. 1, 800-37 Rev. 2, 800-39, 800-53 Rev. 5, 800-209. No `www.cisco.com` page was needed. No access was refused.

Compared with the mock-exam stems of the same objectives and with the quizzes 11 to 24 present at the time (beginning of their stems). Microsoft Learn pages, where read, carry a pointer to an index for language models: not used. No other text addressed to an AI was noticed.

## Doubts

- 10: design judgment (the application collects the files, so the exposed server opens no connection inward). The requirements decide; SP 800-53 (SC-7) supports only the principle.
- 06: SP 800-53 (AC-2) mentions local accounts of last resort; the console and the alert are ours.
- 09: the scale is an extract of table I-2 of SP 800-30 (column Very Low left out). All five levels were recomputed.
- 08: the events follow the triggers of SP 800-37, Appendix F; the stem gives the three reasons of the decision.

## Chapter to complete / correct

Chapter `32-design-changes-risk`:

- Nothing wrong found.
- Section "Common changes, with their limits", row "Put a VPN or an access broker in front", "The broker becomes critical": add the emergency path for the day when the broker is down (accounts of last resort, alert at each use). Source: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf (AC-2).
- Same section: add the direction of the connection. A server exposed to the internet from which the internal system collects the data needs no connection toward the inside. Source for the principle: https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-53r5.pdf (SC-7).

No error found in the mock-exam questions of these objectives (stems and answers read, not the whole files).
