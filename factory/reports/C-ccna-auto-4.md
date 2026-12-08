# C-ccna-auto-4 — course chapters 41, 42, 43, 44 (CCNA Automation, English only)

Files written:
- `content/ccna-auto/course/chapters/41-deployment-models.en.md` (4.1.1, 4.2.1, 4.3.1, 4.3.2, 4.3.3, 4.9.1)
- `content/ccna-auto/course/chapters/42-devops-cicd-unit-tests.en.md` (4.4.1, 4.5.1, 4.12.1)
- `content/ccna-auto/course/chapters/43-docker-bash.en.md` (4.6.1, 4.7.1, 4.11.1)
- `content/ccna-auto/course/chapters/44-application-security.en.md` (4.8.1, 4.10.1)

Checks: `npx tsx factory/check-cert.ts ccna-auto 41-deployment-models 42-devops-cicd-unit-tests 43-docker-bash 44-application-security` → 0 problems for these chapters; `npm run content:validate -- --cert ccna-auto --course --chapters ...` → 0 problem(s). Prose words without code, markers and table pipes: 41 ≈ 2,120, 42 ≈ 1,540, 43 ≈ 1,790, 44 ≈ 1,830.

## How facts were verified (pages fetched on 2026-12-08)

- Cisco "What is edge computing?" (www.cisco.com/site/us/en/learn/topics/computing/what-is-edge-computing.html): definition, benefits (latency, bandwidth cost, privacy of data in transit), examples, challenges.
- docs.docker.com Dockerfile reference: `EXPOSE` does not publish (TCP default), shell vs exec form, last `CMD` wins, `CMD`/`ENTRYPOINT` interaction and `--entrypoint`, `COPY` vs `ADD` (URLs, Git, local tar extraction), `ARG` not embedded vs `ENV` persists, `WORKDIR` created if missing, `FROM` first (except parser directives, comments, `ARG`), `.dockerignore`, `HEALTHCHECK`, warning that build arguments appear in `docker history` and `RUN --mount=type=secret` as the alternative.
- docs.docker.com `docker container run`: `-p` syntax and default bind on all interfaces, `udp`, `-P` random ephemeral ports for exposed ports, `-d`, `--rm` (anonymous volumes), `-e VAR` copying the host value, `--env-file`, `-v`, `--name`, `-it`, `--entrypoint`, pull when missing.
- docs.python.org `unittest`: `test` prefix, `setUp`/`tearDown` per test, `setUpClass` as `@classmethod`, command line and `discover` defaults (`.`, `test*.py`), assertion table, `assertRaises` context manager, `assertAlmostEqual` places=7, failure vs error, skip decorators. The `unittest` and `unittest.mock` examples of chapter 42 were executed (Python 3, scratch folder); the shown output (`...F`, `FAIL:` line, `FAILED (failures=1)`, alphabetical test order) is the real output with the traceback lines elided.
- top10.owasp.org (redirect target of owasp.org/Top10): the 2025 list A01–A10 titles; A01:2025 maps CWE-352 (CSRF) and CWE-918 (SSRF); A05:2025 Injection includes XSS (CWE-79) and SQL injection (CWE-89), prevention guidance.
- cheatsheetseries.owasp.org CSRF Prevention Cheat Sheet: synchronizer token, signed double-submit cookie, `SameSite` as defence in depth, Fetch Metadata, custom headers, origin verification, "XSS can defeat all CSRF mitigations", no state change on GET.

## Doubts and deviations

1. **Host not accepted for references**: OWASP Top 10 pages now live on `top10.owasp.org` (owasp.org/Top10 redirects there with a 308). `lib/vendors.ts` accepts `owasp.org` and `cheatsheetseries.owasp.org` but not `top10.owasp.org`. No link is placed in the chapter; question writers citing the Top 10 need that host added by the orchestrator.
2. **OWASP edition**: chapter 44 teaches the 2025 edition as current and summarises the 2021 list (Injection A03, Vulnerable and Outdated Components A06, Identification and Authentication Failures A07, SSRF A10) from memory, since exam v1.1 material was written against 2021. The 2021 details and "CSRF mapped to A01 in 2021" were not re-fetched. Questions should test mechanisms and defences, not rank numbers.
3. **Unverified on an accepted host, kept as stable general knowledge**: NIST SP 800-145 characteristics and deployment models (not re-fetched), hypervisor type 1/2 examples, the Three Ways and CALMS (DevOps literature, no accepted host), DORA metric names (DORA renamed "time to restore service" to "failed deployment recovery time" in recent reports; the chapter uses the classic name), Bash commands and variable behaviour (GNU Bash/coreutils not fetched), `docker stop` SIGTERM then SIGKILL, default registry Docker Hub and default tag `latest`, `requests` `verify=True` default, password-hashing algorithm list (OWASP Password Storage Cheat Sheet not fetched), `X-Forwarded-For`.
4. **Chapter 41 length**: about 2,120 prose words without tables' pipes, near the 2,200 upper bound; six objectives in one chapter explain it.
5. **Dockerfiles** are shown in `text` blocks (no `dockerfile` language is allowed by `COURSE_CODE_LANGUAGES`); Python in `python` blocks.
6. Wording of `CMD`/`ENTRYPOINT`, continuous delivery/deployment and XSS/CSRF is consistent with the "confusing pairs" table of chapter 00.
