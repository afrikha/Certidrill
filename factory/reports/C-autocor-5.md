# C-autocor-5 — report (course, 350-901 AUTOCOR v2.0)

Date: 2026-12-22. English only, `status: draft` (course.yaml untouched).

## Files written

- `content/autocor/course/chapters/33-pyats-change-validation.en.md` (3.4.1), 2,157 words (`wc -w`, code included)
- `content/autocor/course/chapters/34-tls-certificates.en.md` (3.5.1), 2,187 words
- `content/autocor/course/chapters/35-secure-coding.en.md` (3.6.1), 1,932 words
- `content/autocor/course/chapters/41-ai-assisted-development.en.md` (4.1.1), 1,813 words
- this report

## Checks

- `npx tsx factory/check-cert.ts autocor 33-pyats-change-validation 34-tls-certificates 35-secure-coding 41-ai-assisted-development`: referential OK, 0 course problems for these chapters (9 left in other chapters, written by other agents).
- `npm run -s content:validate -- --cert autocor --course --chapters …`: 0 problem(s).
- In the scratch folder only: every python block parsed (`ast`), every yaml block loaded (`yaml.safe_load`); pyATS 26.11 installed in a throw-away venv: `pyats --help`, `learn/parse/diff --help` match the chapter; the testbed passes `pyats validate testbed`; the OSPF neighbor parser schema and the OSPF Ops path (`info → vrf → … → interfaces → cost`) and `Diff` print format checked on the installed library; the Ansible `assert` task run with ansible-core (pass and fail cases); the openssl.cnf and the three openssl commands run (CSR verifies, SAN and serverAuth present); the validation function of chapter 35 and the redaction function of chapter 41 run on sample input.

## Sources (fetched)

pyATS/Genie docs on pubhub.devnetcloud.com (CLI index, `pyats`, `pyats run`, `secret`, `validate`, YAML markups, topology schema and example, Easypy job file, usages and Behavior & Flow return codes, AEtest structure and results; Get Started pages learn/parse/compare); Genie CLI pages (learn, parse, diff); Cisco tech note 220422 (IOS XE PKI with CA-signed certificates); Catalyst 9300 IOS XE 17.15 SSL HTTP guide; IOS XE 17.18 Programmability guide (RESTCONF); Catalyst Center Security Best Practices Guide (OpenSSL CSR, import menu, chain order); Catalyst Center API 3.1.6 Authentication API and Get Device list; RFC 8555, RFC 8737; requests Advanced Usage; Python `ssl`, `subprocess`; PyYAML documentation; ncclient transport; OWASP cheat sheets (Input Validation, Secrets Management, OS Command Injection Defense); OWASP LLM02/LLM03/LLM09 2025; NIST AI 600-1 (PDF text extracted in scratch); GitLab docs (CI/CD variables, external secrets, pipeline secret detection, job artifacts, Linux package SSL); Ansible docs (Vault, assert, Tests, logging/no_log, ansible-playbook CLI, cisco.ios.ios_user, Ansible Lint home); Terraform variables and `validate`.

## Doubts and deviations

- **`pyats diff` exit status** (chapter 33): not documented. Tested with pyATS 26.11 in scratch: exit 0 whether snapshots differ or not. The chapter states it as observed on 26.11 and builds the gate on `pyats run job`, whose exit codes ARE documented (0 only at 100 % success, 1, 2, 3, 4; also observed: a failing AEtest test gives exit 1). No question should hinge on the `pyats diff` exit status.
- **`learn` vs `genie learn` naming**: the Genie CLI pages still write `genie learn/parse/diff`; the pyATS `pyats` help page and the Get Started pages use `pyats learn/parse` and list `diff`. Chapter teaches `pyats …` and mentions the old form.
- **Default diff exclusions**: documented as coming from `pts_datafile.yaml` (learn) or the verification datafile (parse). In 26.11 the OSPF entry of `pts_datafile.yaml` has `exclude: []` while the Ops class itself has an exclude list (including `state`, `dead_timer`). Which list `pyats diff` applies to a learned OSPF snapshot was not tested; the chapter does not name the excluded keys. Questions should not ask whether a given OSPF key is excluded by default.
- **IOS XE PKI order**: Cisco's 220422 runs `crypto pki enroll` before `crypto pki authenticate`; the chapter follows it and states the only hard dependency (CA authenticated on the trustpoint before `crypto pki import`). A question asking for one strict order of enroll vs authenticate would be ambiguous.
- **IOS XE `ip http secure-trustpoint`** taken from the Catalyst 9300 17.15 security guide (not a router guide); same command on IOS XE routers per the HTTP Services guides seen in search results (not fetched).
- **RESTCONF privilege 15**: the 17.18 guide says RADIUS or TACACS+ users defined with privilege 15 are allowed; it says nothing on local users. Chapter 35 quotes only that.
- **openssl**: `www.openssl.org` is not an accepted host; the openssl commands come from the Catalyst Center Security Best Practices Guide (Cisco). The chapter's openssl.cnf adds the `[req]` header and changes `default_md` to sha256 and the names (Cisco's sample begins without a section header).
- **GitLab CE**: the `secrets:` keyword is Premium/Ultimate; pipeline secret detection is "Free, Premium, Ultimate" (the page does not mention CE by name). Chapter 35 says exactly that.
- **Wildcard certificates and http-01**: not stated in RFC 8555 (CA policy); left out.
- **Chapter 41**: IP ownership is described as risks and practices only (no legal claim on who owns generated code beyond "depends on terms and law"). No LLM call in the chapter, so no model name; vendor-neutral throughout.
- Chapter 22 (pipeline) and 13 (RESTCONF) are referenced by number only; their content is other agents' work.
