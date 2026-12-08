# QZ-encor-53-rest-api-security — report

File: `content/encor/quizzes/53-rest-api-security.yaml`, 10 questions on 5.3.1 (6 single, 2 multi, 1 dragdrop, 1 ordering; difficulty 1,1,2,2,2,3,3,3,3,3). `npx tsx factory/check-quiz.ts encor 53-rest-api-security`: 0 problem(s), 0 warning(s), run before and after the candidate reread.

## Pages fetched (2026-12-08)
RFC 7519, 6749, 6750, 7617, 7636, 8446, 9700 (rfc-editor.org); OWASP API2:2023 and API10:2023 (owasp.org URLs redirect with 308 to api-security.owasp.org, the content was read there; the references keep the owasp.org URL that the bank uses, because api-security.owasp.org is not in `lib/vendors.ts`); OWASP REST Security Cheat Sheet; Catalyst Center Authentication API (3.1.6) and Administrator Guide 3.1.x Manage Users; Meraki Dashboard API v1 Authentication; IOS XE 17.17 RESTCONF chapter; Catalyst 9300 17.15 Configuring Secure Socket Layer HTTP; Cisco Resilient Infrastructure IOS XE Security Warnings Reference; Requests Advanced Usage.

## Doubts and inferences
- Q4 (`no ip http server`): no current IOS XE page prints the literal `no ip http server` command. The 9300 17.15 SSL HTTP page says the standard HTTP server is enabled by default; the Resilient Infrastructure page flags `ip http server` and says to disable the HTTP server and use `ip http secure-server`. The `no` form is the usual IOS negation of a documented command. The RESTCONF guide does not say outright that RESTCONF is never served over plain HTTP. It calls RESTCONF HTTPS-based, and every example uses https.
- Q3 (Catalyst Center custom role): the guide confirms that custom roles use Deny/Read/Write per function and that only a SUPER-ADMIN-ROLE user can create them. The option does not name the custom-role function for device inventory, because its exact name was not checked.
- Q6: "each client needs a certificate to issue, renew and revoke" is general PKI practice and matches the chapter table. RFC 8446 only shows that the client proves itself with its certificate and private key.
- Q10: the correct option says "secrets vault" rather than "environment variable". The Requests documentation warns against keeping credentials in environment variables (in its proxy section), while the Meraki page allows them. The vault wording avoids that conflict.

## Overlap with the mock exam (deliberate, different decision)
- Q10 (script code review) combines three fixes. Some single bank items test these fixes one by one: `encor-5c-requests-ca-bundle` (CA bundle in `verify`) and `encor-5c-leaked-api-key` (secret storage). The quiz item tests spotting several flaws in one script, and its distractors are different (Bearer header instead of X-Auth-Token, token in a query parameter).
- Q6 compares the weaknesses of credential types. `encor-5c-api-key-limits`, `encor-5c-basic-captured` and `encor-5c-mtls-client-cert` each test one credential type on another decision.

## Chapter remarks
- No error found in chapter 53. Its RESTCONF example keeps `no ip http server`, which matches Q4. The chapter cites RFC 7617 as saying Basic sends the password "on every request". RFC 7617 actually lets the client resend credentials preemptively for the same protection space ("MAY"). That is accurate for RESTCONF scripts but not a protocol rule, so Q6 says "in the request" instead.
