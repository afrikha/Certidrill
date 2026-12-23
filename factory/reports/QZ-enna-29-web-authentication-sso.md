# QZ-enna-29-web-authentication-sso — end-of-chapter quiz (2026-12-23)

`content/enna/quizzes/29-web-authentication-sso.yaml`: 10 questions on 2.6.2 (5 single, 3 multi, 1 dragdrop, 1 ordering). Check: 0 problem, 0 warning. Single answers: c a b d d; the right option is the longest in 0 of 5.

## Sources

- OASIS SAML 2.0 technical overview (5.1.2), RFC 6749 (1.1, 1.5, 4.4, 5.2), RFC 6750 (3.1), read in part.
- `docs.thousandeyes.com`, read with curl: transaction test SSO support, implementing SSO, Kerberos caveats, TOTP examples, page load test with SSO, two-step HTTP testing, HTTP server tests, secure credentials. No refusal. No `www.cisco.com` page was needed. The pages carry a pointer for AI tools: ignored.

## Doubts

- 03: the session at the identity provider comes from the overview (existing logon context); the two applications are invented.
- 07: the log messages of the APIs are invented and give the deciding fact. RFC 6750 doesn't list "token issued for another service" by name; it is among the "other reasons" of `invalid_token`.
- 08: the message of the application is invented and says that the assertion is valid. ThousandEyes doesn't list this error.
- 09: the exchange is invented. The page says that the view shows the final response code and that the option follows redirects to the final address.
- No question on OpenID Connect, NTLM, a client certificate in a transaction or the completion of a transaction.

## Chapter to complete / correct

- Nothing found wrong in chapter 29.
- Section `sso-in-transaction-tests`, first sentence ("An HTTP server test sends requests; it fills in no form."): could add that such a test to an application behind SSO can stay green on the login page of the identity provider (final code 200 after the redirect). Source: https://docs.thousandeyes.com/product-documentation/tests/http-server-tests (Follow redirects, final response code).

