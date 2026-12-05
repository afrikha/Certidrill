# QZ-kcsa-33-authentication — report

Quiz: `content/kcsa/quizzes/33-authentication.yaml` (10 `single`, ids kcsa-qz-33-01..10). Check: 0 problem(s), 0 warning(s).

Objectives: 3.3.1 (q1, q7), 3.3.2 (q3, q6, q9, q10), 3.3.3 (q2, q4), 3.3.4 (q5, q8). Mock-exam decisions avoided (system:authenticated binding, username binding, request attributes, namespace SA group, system:masters, X.509 subject, OIDC id_token, TokenReview object, OIDC for many users, certificate revocation, automount precedence, stolen bound token lifetime, invalidating tokens, audience, legacy Secret risk, public-info-viewer, anonymous identity, flag vs file, disable flag, unauthenticated view binding).

## Verified (fetched 2026-12-05)
- Authenticating: invalid bearer token → 401 even with anonymous enabled, no token → anonymous; ServiceAccount username and groups; system:authenticated; static token file not re-read, tokens indefinite; webhook TokenReview with opaque token, cache TTL two minutes; requestheader CA, allowed-names (empty = any CN) and the CA reuse warning; AuthenticationConfiguration stable v1.34, multiple JWT authenticators, `--oidc-*` with `--authentication-config` = error and exit; anonymous conditions: other endpoints not reachable anonymously even if authorization allows.
- Service Accounts: TokenRequest short-lived rotating token in a projected volume since v1.22; bound to Pod lifetime; Secret-based tokens not recommended; `automountServiceAccountToken: false`.

## Not verified / doubts
- The fetched part of Authenticating did not include the "no objects represent normal user accounts" sentence (first part of the page not read this session); it is a long-standing statement of that page and of the chapter.
- The chapter's `kubectl create token` and "1 hour default" claims were not on the fetched Service Accounts page (not used in the quiz).

## Chapter / mock-exam issues
- None found wrong. Possible addition to the chapter: a request with an invalid token gets 401 and is not downgraded to anonymous; reusing the client CA for `--requestheader-client-ca-file` lets any user forge identity headers.
