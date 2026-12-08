# QZ-ccna-auto-44-application-security — report

File written: `content/ccna-auto/quizzes/44-application-security.yaml`. It has 10 questions, `ccnaauto-qz-44-01` to `-10`, in English only, all `status: draft`.

Check: `npx tsx factory/check-quiz.ts ccna-auto 44-application-security` gave 0 problem(s) and 0 warning(s). I reread the quiz as a candidate and made these fixes:
- I varied the answer positions (q4, q9).
- I brought the q5 options to similar lengths and replaced a template expression with a realistic Base64 distractor.
- I used only the `ansible-vault encrypt` form that the fetched page shows.

After the fixes the check gave the same result: 0 problems, 0 warnings.

## Plan

| # | Obj. | Diff. | Type | What it tests |
|---|---|---|---|---|
| 1 | 4.8.1 | 1 | single | A captured `Authorization: Basic` header over HTTP decodes to `user:password`. Traps: encrypted, short-lived token, salted hash |
| 2 | 4.10.1 | 1 | single | XSS vs CSRF: XSS injects a script into the trusted site, CSRF forges a request and injects nothing. Traps: options swapped, SQL injection, HTTPS |
| 3 | 4.8.1 | 2 | single | Private CA: use `verify="/path/ca.pem"`. Traps: `verify=False`, `cert=` (a client certificate), plain HTTP |
| 4 | 4.10.1 | 2 | single | `HttpOnly` stops scripts reading the session cookie. Traps: `Secure`, `SameSite=Strict`, `Max-Age` |
| 5 | 4.8.1 | 2 | single | `ansible-vault encrypt_string` encrypts one variable and keeps the rest of the file readable. Traps: `ansible-vault encrypt` (whole file), `no_log`, `b64encode` |
| 6 | 4.10.1 | 3 | dragdrop | Findings matched to OWASP Top 10:2025 categories: SSRF → Broken Access Control; OS command injection → Injection; unsalted MD5 → Cryptographic Failures; credential stuffing → Authentication Failures. Distractors: Security Misconfiguration, Software Supply Chain Failures |
| 7 | 4.8.1 | 3 | ordering | Password storage with the standard library: `os.urandom` salt, `hashlib.scrypt`, store salt, parameters and value; at login, derive again with the stored salt, then `hmac.compare_digest`. Traps: a new salt at login, "decrypt" |
| 8 | 4.10.1 | 3 | multi | SPA moving from a session cookie to a bearer token kept in JavaScript. True: no classic CSRF; XSS still acts as the user. False: forms set `Authorization`, `SameSite` on a token, a cookie is "just as safe" |
| 9 | 4.8.1 | 3 | single | Device passwords that the tool must send to routers need reversible encryption, with the key in a KMS, not Argon2id. Traps: key in the same table, TLS (only protects data in transit) |
| 10 | 4.10.1 | 3 | multi | Code review of a function that mixes a placeholder with concatenation and escapes only some fields. True: SQL injection via `owner`, stored XSS via `descr`. False: `site` in SQL, `site` and hostname in HTML |

Objectives: 4.8.1 ×5, 4.10.1 ×5. Positions 6–10 use dragdrop, ordering, multi, single and multi. No NOTE sentence, because scoring is all or nothing.

## Not repeating the mock exam

I read all 28 mock questions on 4.8.1 and 4.10.1 in `content/ccna-auto/questions/deployment/` (the `4b-sec-*` and `4c-*` files). None of their decisions is repeated. Some facts overlap, but each quiz question tests a different decision:
- **q3** uses the same `verify` fact as `4b-sec-verify-false`. That mock question asks for the risk of `verify=False`. q3 asks for the fix with a private CA, and its trap is `cert=`.
- **q4**: `HttpOnly` is only a distractor in `4c-xss-dom-sink`. Here it is the answer, for a different need: stopping a script from reading the cookie.
- **q6**: `4c-owasp-injection-category` asks which findings belong to Injection, with SSRF and a login without throttling as distractors. q6 asks for the category of each finding, so SSRF and credential stuffing are placed in their own categories.
- **q7 and q9**: `4b-sec-password-storage` chooses Argon2id for user passwords. q7 tests the order of storage and verification. q9 tests the opposite case: credentials the tool must send to devices are encrypted, not hashed. The q9 distractor "key in the same table" is close to the decision of `4b-sec-backup-key`, but it is not the point of q9.
- **q8**: `4c-xss-defeats-csrf` is about a cookie session protected by a token. q8 is about the switch to a bearer token, and which risks disappear and which remain.
- **q10**: `4c-sqli-fstring-query` and `4c-sqli-placeholder-fix` each involve one obviously vulnerable line. In q10, part of the query is bound and part is concatenated, and only part of the output is escaped.

## Verification (2026-12-08)

I fetched each page with curl into the private scratch folder.

**Pages fetched:**
- RFC 7617
- top10.owasp.org 2025: A01, A02, A03, A04, A05, A07
- requests Advanced Usage (2.34.2)
- OWASP cheat sheets: Session Management, CSRF Prevention, XSS Prevention, DOM based XSS Prevention, Password Storage, Cryptographic Storage, SQL Injection Prevention
- docs.ansible.com: Encrypting content with Ansible Vault, FAQ (`no_log`), `ansible.builtin.b64encode` filter
- docs.python.org: `html`, `hashlib`, `hmac`, `sqlite3`

The owasp.org/www-community page on XSS types returned a bot-check page, so I did not use it.

**Facts checked:**
- Basic authentication is Base64 of user-id:password. The q1 value decodes to `netadmin:Br4nch-2026` (checked with `base64 -d`).
- `verify` accepts the path of a CA bundle. `cert` is a client-side certificate.
- `HttpOnly` blocks access through `document.cookie`.
- `encrypt_string` syntax and the `encrypt` command for whole files; `no_log` hides output.
- OWASP Top 10:2025 mappings:
  - CWE-918 (SSRF) and CWE-352 (CSRF) are in A01;
  - CWE-77 and CWE-78 (command injection) are in A05;
  - CWE-759 and CWE-916 (unsalted or weak password hashes) are in A04, and A07 points weakly hashed password stores to A04;
  - credential stuffing and CWE-307 are in A07.
- `hashlib.scrypt(password, *, salt, n, r, p, maxmem=0, dklen=64)`, with a salt of 16 or more bytes from `os.urandom()`.
- `hmac.compare_digest` resists timing attacks.
- The Password Storage cheat sheet accepts encrypting passwords only when the application must use them to authenticate to another system.
- The Cryptographic Storage cheat sheet says to keep keys apart from the data.
- The CSRF cheat sheet says browsers send cookies automatically and custom headers require a CORS preflight. It also says that XSS can defeat all CSRF mitigations and that CSRF tokens stay essential for cookie authentication.

## Doubts and notes on the chapter

1. **Chapter, OWASP table, A04 "missing certificate validation".** In the 2025 lists, CWE-295 (Improper Certificate Validation) and CWE-297 are in **A07 Authentication Failures**. A04 has CWE-296 and asks in its description whether the certificate chain is validated. The chapter's A04 example is not wrong, but it is imprecise. I kept certificate validation out of the OWASP category question (q6).
2. **Ambiguous categories that I avoided in q6.** Cleartext transmission: CWE-319 is in A04, but CWE-5 ("Data Transmission Without Encryption") is in A02. Default credentials: CWE-1392 is in A07, while the chapter gives "default accounts" as an A02 example. Hard-coded credentials: CWE-798 is in A07, and CWE-540 (sensitive information in source code) is in A01.
3. **Chapter, XSS types table.** The OWASP DOM based XSS cheat sheet now says that stored and reflected describe how the payload reaches the victim, while server-side and DOM-based describe where the data is handled unsafely. So "stored DOM-based" and "reflected DOM-based" XSS exist. The chapter presents three exclusive types. This is acceptable for the exam, but a matching question on the three types could be ambiguous, so I did not write one.
4. **q6, unsalted MD5 → Cryptographic Failures.** A candidate may hesitate with Authentication Failures, because the A07 page mentions weakly hashed password stores. That same bullet refers to A04, and the CWEs are listed under A04, so I kept the mapping and explained it.
5. **q8** relies on the page and the API sharing one origin with no CORS headers, as the stem states. The Session Management cheat sheet advises against keeping tokens where JavaScript can read them; that does not change the two true statements.
