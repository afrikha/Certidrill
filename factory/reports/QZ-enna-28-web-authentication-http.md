# QZ-enna-28-web-authentication-http — end-of-chapter quiz (2026-12-23)

`content/enna/quizzes/28-web-authentication-http.yaml`: 10 questions on 2.6.1 (6 single, 2 multi, 1 dragdrop, 1 ordering). Check: 0 problem, 0 warning. Single answers: d a b c b d; the right option is the longest in 2 of 6 (by one character each time).

## Sources

- RFC 9110 (11.6, 15.5), 7617, 7616 (3.3, 3.4, 5.5), 6750 (2, 3, 3.1), read in part.
- `docs.thousandeyes.com`, read with curl: HTTP server tests, API test step builder, two-step HTTP testing, web-layer tests, implementing SSO in transaction scripts. No refusal. No `www.cisco.com` page was needed. The pages carry a pointer for AI tools: ignored.

## Doubts

- 05, 09, 10: the Digest questions concern a client and a device, never a ThousandEyes test.
- 07: the client certificate is asked for an HTTP server test only, where the option is documented; nothing about transactions. Phase results and the partner's log are invented.
- 08: that the address of the agent isn't on the allow list is given as an example of ThousandEyes, not as the only cause; no option depends on it. The page speaks of browser tests.
- 10: the count check and the age limit of the nonce are given in the stem. The log format is invented. RFC 7616 says that a repeated count is a replay; it doesn't fix the server's answer to it, so the log only says "Refused".

## Chapter to complete / correct

- Nothing found wrong in chapter 28.
- The mock-exam bank already has the 407 case (`enna-3b-status-407`), so this quiz leaves the exam trap on 407 out.
