# Q-ccna-auto-4c: report

55 questions in `content/ccna-auto/questions/deployment/`, prefix `ccnaauto-4c-`, English only, `status: draft`.

- Per objective: 4.9.1 = 14, 4.10.1 = 14, 4.11.1 = 14, 4.12.1 = 13.
- Types: single 40, multi 9, dragdrop 4, ordering 2. Difficulty: 16 easy, 28 medium, 11 hard.
- 21 questions have an exhibit (curl, dig, logs, firewall policy, Python, HTML/JS, HTTP request, Bash sessions, a deployment report, two AI assistant replies to evaluate).
- Check: `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-4c-` gives `55 files, 0 problem(s)`. `npm run content:validate -- --cert ccna-auto --prefix ccnaauto-4c-` gives 0 problems and 0 warnings.

## Sources checked (2026-12-08)

- Bash: the GNU Bash Reference Manual pages Environment, Redirections, Bourne Shell Builtins, Shell Parameters and Double Quotes; the man7.org pages mkdir(1), cp(1), chmod(1), printenv(1), tail(1) and grep(1). Every error message and result in the Bash exhibits was reproduced locally with GNU bash 5.2, coreutils 9.4 and Python 3.13: `command not found`, `cp: -r not specified; omitting directory`, `Permission denied`, the `KeyError` traceback, the redirection order, `cd -`, and the prefix assignment `DEBUG=1 cmd`.
- OWASP: Top 10:2025 index, A01 (CWE-352 CSRF and CWE-918 SSRF are mapped there), A05 Injection (CWE-79 XSS and CWE-89 SQL injection), A07 (brute force and credential stuffing); the cheat sheets on CSRF, SQL injection and XSS prevention; Python `sqlite3` placeholders.
- 4.9.1: RFC 9110 §3.7 (proxy versus gateway/"reverse proxy"), RFC 7239 (Forwarded, X-Forwarded-For), RFC 1034 (TTL, lowering it before a planned change), the Cisco pages "What Is a Firewall?" and "WAF: how it protects web apps and APIs", and the Cisco IOS SLB guide (weighted round robin 3/1/2 example, sticky connections, probes).
- 4.12.1: the Cisco pages "What is DevOps?" and "What is CI/CD?".

## Doubts and deviations

1. **DevOps sources (4.12.1).** No accepted host documents the "Three Ways", CALMS or blameless postmortems. The course chapter teaches them, but I left them out of the questions. Two definitions are not on an accepted host: the Cisco page lists "change failure rate", "MTTR" and "lead time" without defining them. I used the usual DORA meanings. `ccnaauto-4c-devops-metrics-calc` states its definitions in the stem; `ccnaauto-4c-match-devops-metrics` relies on them.
2. **Load-balancing reference.** The only Cisco page I found on weighted round robin, sticky connections and probes is the legacy Cisco IOS SLB configuration guide. It is used for the algorithm concepts only, not for any command. A current Cisco page on load balancing could replace it if one exists.
3. **HttpOnly.** The OWASP XSS cheat sheet mentions cookie attributes only in general terms. Two explanations say that `HttpOnly` limits the impact of XSS, as the course does (`ccnaauto-4c-xss-stored-description` and `ccnaauto-4c-xss-dom-sink`, option b). This was not checked on a dedicated page.
4. **Exhibit formats not produced by a real tool.** `dig` is not installed here, so the answer line in `ccnaauto-4c-dns-ttl-migration` follows the RFC 1035 record format and was not captured from dig. The traceback line `File "<frozen os>", line 717` matches Python 3.13; other versions show a different line number. The firewall policy table and the deployment report are generic tables, not the output of any product.
5. **Overlap with the other batches.** I read the `ccnaauto-4a-`/`4b-` files present while writing (CI/CD, containers, Dockerfile, unittest). `ccnaauto-4c-devops-small-changes` is about release cadence; `ccnaauto-4a-ci-small-merges` is about long-lived branches. `ccnaauto-4c-bash-export-child` is about a missing `export`; `ccnaauto-2c-ts-env-key-none` is about a variable missing from a scheduled job. I found no duplicate decision.
