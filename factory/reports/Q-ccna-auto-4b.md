# Q-ccna-auto-4b — report

56 standalone questions in `content/ccna-auto/questions/deployment/`, prefix `ccnaauto-4b-`, English only, `status: draft`.

- Per objective: 4.5.1 = 14, 4.6.1 = 14, 4.7.1 = 14, 4.8.1 = 14.
- Types: single 41, multi 9 (one "Choose three."), dragdrop 4, ordering 2. All or nothing, no NOTE sentence.
- Difficulty: 17 easy / 28 medium / 11 hard.
- 21 questions have an exhibit block, and several more put short code inline in the stem.
- Correct single answers: a 11, b 10, c 11, d 9. `ccnaauto-4b-ut-test-prefix` has numeric options and `shuffle: false`.
- Checks: `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-4b-` gives 0 problem(s). `npm run content:validate -- --cert ccna-auto --prefix ccnaauto-4b-` gives 0 problem(s) and 0 warning(s).

## Sources fetched (2026-12-08)

docs.python.org: unittest, unittest.mock. docs.docker.com: Dockerfile reference (whole page), Docker build cache, Build context, Build secrets, docker container run / exec / start / ls, docker image push, docker buildx build, Volumes. OWASP cheat sheets: Secrets Management, Password Storage, Logging, Transport Layer Security, Cryptographic Storage, REST Security. Every reference points to one of these pages. Titles: the Python pages follow the existing ccna-auto convention (module title without the " — Python 3.x documentation" suffix), and the Docker CLI pages use their H1.

## Facts not confirmed on a fetched page (from memory, judged reliable)

- `df-expose-publish`: the curl error line `curl: (7) Failed to connect to localhost port 8000 after 0 ms: Couldn't connect to server`. This is the wording of recent curl versions; older versions end with `Connection refused`.
- `dk-exited-logs`, `dk-ps-interpret-multi`: the column headers and the `Exited (n) …` / `Up …` formats were confirmed on the docker container ls page. The `PORTS` value `0.0.0.0:8080->5000/tcp` follows that page's example. Recent Docker versions add a second `[::]:8080->5000/tcp` mapping, which I left out.
- `ut-error-not-failure`: the traceback is shortened. Python 3.11+ may add `^^^^` marker lines under the failing expression.
- `df-healthcheck`: that `--retries` counts *consecutive* failures before the status becomes `unhealthy` (the defaults were confirmed). The question makes no claim about automatic restarts, which standalone Docker does not do.
- `dk-order-update`: that a running container cannot be removed without `-f`, and that container names must be unique.
- `sec-random-api-key`: `secrets.token_urlsafe()` and the "not for security" warning on `random` come from the Python docs, but I did not fetch those pages. The reference is the OWASP Cryptographic Storage cheat sheet, which lists Python `secrets` as the secure generator.
- `sec-data-minimize`: the reference (OWASP Cryptographic Storage, "Minimize the Storage of Sensitive Information") supports minimization. It does not cover retention periods, which the correct option also mentions.

## Overlap and other doubts

- Existing questions already test Basic auth being Base64 (2d), a key in the query string (2d), a TLS-inspection CA bundle (2b), and `.gitignore` / `git rm --cached` (1c). The 4.8.1 questions avoid these decisions: `sec-verify-false` asks about the risk of `verify=False`, not about the fix with a CA bundle.
- 4.8.1 is kept to secrets, encryption and data handling, with no XSS, SQL injection or CSRF, to leave 4.10.1 to batch 4c. 4.5.1 avoids CI/CD pipeline content (4.4.1, batch 4a).
- `sec-script-fixes-multi` and `sec-verify-false` both involve the Catalyst Center token call. One asks about the risk of disabling verification; the other asks for three fixes (HTTPS, a runtime secret, no token printed), and `verify=False` appears there only as a wrong option.
- `ut-patch-lookup` and `ut-mock-no-network` both use `patch`. One decides where to patch, the other what a correctly patched test does.
