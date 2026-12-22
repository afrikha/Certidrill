# Q-autocor-3f — report (questions, 350-901 AUTOCOR v2.0, objective 3.6.1)

Date: 2026-12-22. English only, every question `status: draft`.

## Output

- 36 questions in `content/autocor/questions/operations/autocor-3f-*.yaml`, all objective `3.6.1`.
- Types: single 26, multi 6, dragdrop 3, ordering 1. Difficulty: 9 easy, 18 medium, 9 hard. 16 questions carry an exhibit (Python, Ansible task, `.gitlab-ci.yml`, GitLab job log, pyATS testbed, Terraform variable, ncclient traceback, API log).
- Coverage follows chapter 35: input validation (fullmatch vs search/match, `$` before a final newline, allowlist, syntactic vs semantic, `ipaddress` strict networks, subprocess argument lists, `eval`/`os.system`, Terraform `validation`, Ansible `match` vs `regex(match_type='fullmatch')`, ReDoS), authentication (Requests `verify`, ncclient host keys, Catalyst Center token expiry and 401 refresh, service accounts, IOS XE NACM default deny, RESTCONF service-level ACL, HMAC `compare_digest`), secret management (GitLab masked/protected variables and their limits, Ansible Vault string vs file, `no_log`, `ios_user update_password`, Terraform `sensitive` vs `ephemeral`, `terraform output -json`, pyATS `%ENV{}` and default secret strings, logging and fallback secrets, `getpass`, OWASP on environment variables, leak response).
- Checks: `CERT=autocor npx tsx factory/validate.ts --prefix autocor-3f-` → 36 files, 0 problem(s); `npm run -s content:validate -- --cert autocor --prefix autocor-3f-` → 0 problem(s), 0 warning(s).

## Verification (scratch folder only)

- Python 3.13: every `.py` exhibit parsed with `ast`; regex behaviours run (search/match accept `GigabitEthernet1/0/5\nshutdown`, fullmatch rejects; `^…$` with `search` accepts a trailing newline only); `ip_network("10.20.5.1/24")` raises `has host bits set`, `ip_interface().network.subnet_of()` works; `yaml.safe_load` refuses a python tag.
- ansible-core 2.22 in a throw-away venv: `match`, `search`, `regex` and `regex(..., match_type='fullmatch')` results for `"Users 1;x"` confirmed; the `assert` task fails as expected.
- ncclient installed in the venv: exception class and message format of `SSHUnknownHostError` taken from its source.
- YAML exhibits (playbook tasks, `.gitlab-ci.yml`, testbed) load with `yaml.safe_load`.
- Facts fetched: OWASP Input Validation, Secrets Management, OS Command Injection cheat sheets; Python `subprocess`, `re`, `ipaddress`, `hmac`, `secrets`, `getpass`; PyYAML docs; Requests Advanced Usage; ncclient transport; Ansible assert, Tests, Vault (encrypting / using), logging, `cisco.ios.ios_user`; Terraform variables, validate, manage sensitive data, `terraform output`; GitLab CI/CD variables, predefined variables, variables troubleshooting, external secrets, pipeline secret detection; pyATS secret strings and YAML markups; IOS XE 17.18 RESTCONF, 17.17 Model Based AAA and service-level ACLs; Catalyst Center 3.1.6 Authentication API and API Quick Start; dnacentersdk Quickstart.

## Doubts and deviations

- **Overlap avoided**: `autocor-4b-ping-shell` (4.2.1) already tests `ping` with `shell=True`; the subprocess question here (`iv-subprocess-list`) tests the opposite decision (list form is already safe, no extra escaping needed). `autocor-4b-validate-structured-output` covers LLM output validation, so no LLM question was written for 3.6.1.
- **YANG validation by the device**: chapter 35 states that RESTCONF/NETCONF devices reject data that violates YANG types. I could not find that sentence in the parts of RFC 8040 that WebFetch returned, so no question depends on it (a planned question was replaced by `sm-tf-output-json`).
- **Webex webhook signature** (`X-Spark-Signature`): developer.webex.com pages load only with JavaScript; the HMAC question uses a generic internal platform and only the Python `hmac` documentation.
- **RESTCONF and privilege 15**: the NACM question relies on the 17.17 Model Based AAA guide (default deny except PRIV15 when `/nacm` is unconfigured); no 17.18 version of that page was fetched.
- **`ansible-vault --ask-vault-password`**: the Vault page shows `--ask-vault-pass`; no question uses either form.
- **`ios_user` "changed" status** with `update_password: always`: not documented; the question states the symptom (password rewritten at each run) and not the task status.
- **Terraform `ephemeral`**: the question assumes Terraform 1.10 or later and a variable used only in the provider configuration (an allowed context per the docs).
