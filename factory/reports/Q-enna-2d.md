# Report Q-enna-2d

42 questions in `content/enna/questions/collection/enna-2d-*.yaml`: 2.5.1 = 15, 2.6.1 = 12, 2.6.2 = 15. Types: single 31, multi 7, dragdrop 3, ordering 1. Difficulty: 11 easy, 21 medium, 10 hard. 19 questions have an exhibit (45 %, above the third asked for).
`CERT=enna npx tsx factory/validate.ts --prefix enna-2d-`: 42 files, 0 problem(s). The correct answer is the longest option in 6 of 31 `single`; positions a8 b8 c7 d8. `shuffle: false` on the one question with numeric options.

## Sources
- docs.thousandeyes.com, read with `curl` on 2026-12-22: HTTP server tests, two-step HTTP testing (OAuth), web-layer tests, API test step builder, transaction test SSO support, implementing SSO, Kerberos caveats, TOTP examples, page load test with SSO, secure credentials, getting started with transactions, round robin scheduling, information transmitted, optimizing scripts, dual Chromium, file upload, browser synthetics and its test types, when to use page load and transaction tests, real user tests.
- RFC 9110 (15.5, 11.6, 11.7), 7617, 7616, 6750, 6749 (4.4, 5.2), 9700 (2.1.2, 2.4), read in part.
- OASIS SAML 2.0 technical overview (5.1.2, 5.1.4).
- No www.cisco.com page was needed, so none was fetched.

## Doubts
- `one-session-at-a-time`: the round-robin page is four years old. The formula is in the exhibit. That the subintervals of 5 and 10 minutes can be selected with an interval of 60 minutes wasn't checked.
- `assertion-and-clock`: the validity period, the audience and the reason of the refusal are in the exhibit. The overview describes the fields, not this error.
- `token-in-wrong-header`: the behavior of the API for an expired token is in the stem.
- `form-instead-of-challenge`: the rule of the identity provider is in the stem. The page (three years old) says that a Windows user agent might bring the challenge.
- `marker-too-long`: "about half a second" for a screenshot comes from the getting started page.
- `kerberos-two-places`: the implementation page says to try NTLM first when the header is `Negotiate`. The stem says that only Kerberos is accepted.
- `prove-that-login-is-asked`: uses a 401 as the desired status code because no account exists, without any mention of Digest.
- Outputs, logs and result tables are invented, with documented fields. The figures were recalculated.

## Not used
Client certificate in a transaction, NTLM as an answer or a choice, Kerberos on Endpoint Agents, Digest in a ThousandEyes test, the definition of transaction completion, prices and units. The two Digest questions concern a script on a server and a capture.

## Overlap with the other batches
- A matching question on the choice of a web test was too close to `enna-2c-dd-web-need-to-tool`. It was replaced by a matching question on the elements of a script.
- `enna-2c-redirect-must-exist` also uses the desired status code, for another decision (301 without following redirects).
- Batch 2c was still being written at the last comparison.

## Access
- No refusal. One guessed ThousandEyes address (screenshots) returned 404; the right address came from the links of the site.
- The ThousandEyes pages can contain a pointer to files for AI tools. It wasn't followed.

## Chapter to complete / correct
- No error found in chapters 27, 28 and 29.
- Chapter 27 (`27-synthetic-web-tests.en.md`), table "A cleaned step looks like this", after the row "Selector": could add that a click can open a new tab, and that the script must then use `driver.switchTo`. Source: https://docs.thousandeyes.com/product-documentation/getting-started/getting-started-with-transactions
- Chapter 27, section "Limits", row "Chromium versions aren't compatible with one another": could name the **Default** and **Newer when available** choices. Source: https://docs.thousandeyes.com/product-documentation/browser-synthetics/dual-chromium-option/working-with-dual-chromium
