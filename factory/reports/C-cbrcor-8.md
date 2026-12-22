# C-cbrcor-8 — course chapters 42, 43, 44, 45 (2026-12-22)

Files: `content/cbrcor/course/chapters/{42-python-scripts,43-data-formats-bash,44-rest-apis,45-cicd-devops-iac}.en.md`.
Length: about 1,650, 1,650, 1,950 and 1,950 words, without code blocks.

## Sources read

- 42: requests documentation (Quickstart, Advanced Usage), Python `csv` and `ipaddress`.
- 43: RFC 8259, RFC 4180, XML 1.0 (Fifth Edition), HTML Living Standard (syntax page), Python "XML Processing Modules", bash(1) on man7.org.
- 44: RFC 9110, 6585, 7617, 6750, 9113 (no reason phrase in HTTP/2); Meraki rate limit page; Cisco XDR authentication page; Splunk HTTP Event Collector (format events, troubleshooting codes); Splunk SOAR REST API (token, query for data).
- 45: GitLab CI/CD (YAML reference, pipelines, variables, predefined variables); NIST SP 800-204D; DORA (metrics, continuous delivery, continuous integration, version control, deployment automation, change approval, learning culture, pervasive security); Terraform (intro, plan, sensitive data, locking, drift tutorial); Ansible (introduction, check mode, `service` module).

## Exhibits: what was executed

- 42: both scripts run on the data shown (the blocking script against a small local test server that answers 201 or 409); outputs are real. In the chapter, imports and constants of the blocking script are left out, and the additions to the triage script are given as an extract.
- 43: `jq`, `cut`/`sort`/`uniq`, `awk`, `sha256sum`, `export`, `pipefail`, `set -u` and `sort f > f` run with Bash 5.2 on small test files. The order of the `awk` output lines isn't guaranteed.
- 44: the retry function was run against a local server (429 with `Retry-After`, then 200); 500 was added to its list of codes afterwards. The first exchange uses an invented API (`fw-api.example.net`). The XDR token request is the documented `curl -u` call written as HTTP; the `Authorization: Basic` line is deduced from `-u`.
- 45: the Ansible play was run with ansible-core 2.22.1 on a local copy of the file (`changed=1`, then `changed=0`); the host name and spacing were adapted. The Terraform plan is real output of Terraform 1.17.3 with an invented state and `-refresh=false`, without any cloud account. The GitLab file wasn't run; its keywords were checked in the documentation and its `./ci/*.sh` scripts are invented.

## Not verified on a page

- `set -u`, `${VAR:?}`, `export` and `>` truncation: checked by execution, the part of bash(1) that describes them wasn't reached by WebFetch.
- The shorter `PATH` of cron, jitter, idempotency keys and the `X-RateLimit-...` / `X-API-Key` header names: common practice, no page read. State the behavior in the stem.
- The detection-as-code sequence, the "who acts" column and the retry table are recommendations consistent with the RFCs, not quotes.
- `developer.cisco.com` pages on Secure Endpoint rate limits: 404 or empty, so its limits aren't given.

## For the question writers

- HTTP Event Collector answers **403** for `Invalid token` and `Token disabled`, 401 for `Invalid authorization`: don't write a general "invalid token = 401" question with Splunk as the product.
- `is_private` is true for the documentation ranges (192.0.2.0/24, 198.51.100.0/24, 203.0.113.0/24): a script exhibit that uses it with these addresses gives an unexpected output.
- DORA now has five metrics (deployment rework rate added; "failed deployment recovery time" instead of MTTR for this meaning, and in the throughput group).
- Continuous delivery against deployment: the presence of a manual decision before production decides.
- `html.spec.whatwg.org` and `urllib3.readthedocs.io` were read but not checked against `lib/vendors.ts`; no chapter links to them.
