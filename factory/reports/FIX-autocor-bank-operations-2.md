# FIX-autocor-bank-operations-2 — report (question bank, domain operations, batches 3d, 3e, 3f)

Date: 2026-12-22. 110 questions reread against chapters 33, 34 and 35. 27 files changed, 7 of them rewritten. Ids, objectives, types and difficulty unchanged; every question stays `status: draft`.

Checks: `npm run -s content:validate -- --cert autocor` → 1104 files, 0 problem(s), 0 warning(s); `CERT=autocor npx tsx factory/validate.ts --prefix autocor-3` → 0 problem(s). Correct single options after the pass: 3d a6 b8 c7 d6; 3e a7 b7 c6 d7; 3f a6 b6 c6 d8.

## Rewritten questions

- `autocor-3d-ci-artifacts-always`: the `artifacts:when: always` decision was already tested by 2b and 2c. Now: `pip install pyats` has no `learn` subcommand, `pyats[library]` is needed. Log text reproduced with pyATS 26.11. https://pubhub.devnetcloud.com/media/pyats/docs/getting_started/index.html
- `autocor-3e-csr-sent-to-ca`: same decision as `autocor-3e-csr-contents`. Now: read and check a CSR with `openssl req -text -noout -verify`. The correct command and the `x509` and `verify` distractors were run with OpenSSL 3.0. Command shown in the Catalyst Center Security Best Practices Guide (cited).
- `autocor-3e-session-verify-line`: same decision as `autocor-3e-local-issuer-python` (`verify` = CA bundle). Now: standard library context, `ssl.create_default_context(cafile=...)`; distractor behaviour run on Python 3.13. https://docs.python.org/3/library/ssl.html
- `autocor-3f-au-practices`: repeated `au-token-401` and `au-verify-false`. Now: authentication of a REST endpoint that the team exposes. https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html
- `autocor-3f-iv-subprocess-list`: overlapped with `autocor-4b-ping-shell` and `autocor-4a-code-shell-true`. Now: what remains once no shell is used (argument injection, arguments validated). https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html
- `autocor-3f-sm-pyats-env`: same decision as `autocor-3d-env-markup-ci`. Now: `to_plaintext()` writes a testbed password to a log, secret strings print asterisks (run on pyATS 26.11). https://pubhub.devnetcloud.com/media/pyats/docs/utilities/secret_strings.html
- `autocor-3f-sm-pyats-enc`: same decision as `autocor-3d-secret-fernet`. Now: where the Fernet key is stored. Checked on pyATS 26.11: another key or the default configuration cannot decode the value. https://pubhub.devnetcloud.com/media/pyats/docs/configuration/index.html

## Corrected questions

- `autocor-3d-validate-missing-key`: exhibit cut from 18 to 11 lines and stem adjusted (output reproduced). https://pubhub.devnetcloud.com/media/pyats/docs/cli/pyats_validate.html
- `autocor-3e-iosxe-verify-commands`: **doubt settled**. The command reference shows the line `HTTP secure server trustpoint:` in `show ip http server secure status` (blank if no trustpoint is configured). Stem, explanation and reference aligned. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/https/command/nm-https-cr-book/nm-https-cr-cl-sh.html
- `autocor-3d-dd-exit-codes`, `autocor-3d-multi-exit-zero`: exit code 0 needs every plugin (pre-job, pre-task, post-task, post-job) to run without exception, not only the pre-job ones. https://pubhub.devnetcloud.com/media/pyats/docs/easypy/behavior.html
- `autocor-3f-au-nacm-readonly`: default deny except PRIV15, for NETCONF and RESTCONF, confirmed on the 17.17 guide. The stem no longer states an "access-denied" error for reads, because RFC 8341 omits unauthorized data from some replies. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1717/b_1717_programmability_cg/model-based-aaa.html
- `autocor-3f-sm-tf-output-json`: "root module" stated (`terraform output` reads root outputs); explanation of `ephemeral` made exact. https://developer.hashicorp.com/terraform/language/manage-sensitive-data
- `autocor-3f-sm-no-log`: explanation mentions the masking of known secrets added in ansible-core 2.22, which complements `no_log`. https://docs.ansible.com/ansible/latest/reference_appendices/logging.html
- Full page titles in the references (title read on each page): `autocor-3f-au-restconf-acl`, `au-unknown-host`, `au-verify-false`, `au-webhook-compare`, `iv-ansible-match`, `iv-dollar-newline`, `iv-fullmatch-interface`, `iv-ip-network-strict`, `order-leak`, `sm-getpass`, `sm-no-log`, `sm-update-password`, `sm-vault-encrypt-string`, `sm-vault-file-level`.

## Points checked, no change needed

- pyATS naming: the three batches use `pyats learn`, `pyats parse` and `pyats diff` everywhere; the "Genie ..." reference titles are the real page titles.
- `pyats diff` exit code: no answer, option or explanation relies on it (`autocor-3d-ai-diff-gate` speaks of diff files, `autocor-3d-gate-run-job` of the exit code of `pyats run job`).
- Diff exhibits (summary box, `-`/`+` lines, `Diff(mode="modified")`) reproduced with pyATS 26.11.
- Terraform `ephemeral` (1.10 or later, provider block allowed, omitted from state and plan) confirmed: `autocor-3f-sm-tf-ephemeral`, `autocor-3f-dd-tool-store`.
- GitLab masking rules, `hup nginx`, `remaining_days` default 10, `update_password` default `always`, `regex(match_type=...)`, one CA certificate per trustpoint, comma-separated SAN list from 17.9.1, Catalyst Center CSR, chain order and key usages: confirmed on the cited pages.
- YANG type validation: no question depends on it; source given below for chapter 35.

## Not confirmed / left as is

- The HTTP command reference that shows the trustpoint line is the general IOS HTTP book (history 12.2, example with old ciphers). The Catalyst 9300 17.15 guide lists the same command without output. The question uses only the trustpoint line.
- The service-level ACL page and the Model Based AAA page were read for 17.17; no 17.18 version was read.
- `autocor-3f-au-verify-false` (3.6.1) stays close to `autocor-1d-rc-verify-ca` and `autocor-3e-local-issuer-python`: different objectives, kept.
- `autocor-3d-ci-artifacts-always` no longer matches its id (ids must not change). `autocor-2b-artifacts-when-always` and `autocor-2c-artifacts-when-always` still test the same decision as each other, under 2.2.1 and 2.3.1 (outside this scope).
- The claim that `pyats parse --raw` saves nothing for a command without a parser comes from the Q-autocor-3d run on a mock device; it was not run again here.
- www.cisco.com answers 403 to curl from this environment; those pages were read with WebFetch only. No other command was refused.

## For FIX-autocor-course

- **Chapter 33**, trap of "Taking snapshots": "`parse` fails on a command that has no parser for that OS, while `--raw` still saves its text." Wrong in practice (pyATS 26.11 stops with "Could not find parser"). Correction: remove the second half; say that `--raw` stores the output without parsing it, for commands pyATS knows. https://pubhub.devnetcloud.com/media/genie-docs/docs/cli/genie_parse.html
- **Chapter 33**, "Its exit codes make it a gate: **0** only when every test passed (100 % success rate)". Skipped and Passx results also count as success, and every plugin must run without exception. https://pubhub.devnetcloud.com/media/pyats/docs/easypy/behavior.html
- **Chapter 33**, first section: state that `pip install pyats` alone gives no `learn`, `parse` or `diff` (now tested). https://pubhub.devnetcloud.com/media/pyats/docs/getting_started/index.html
- **Chapter 33 or 35**, secret strings: add that passwords of a testbed print as asterisks and that `to_plaintext()` reveals them, and that the Fernet representer plus a protected key is what makes `%ENC{}` secure (now tested). https://pubhub.devnetcloud.com/media/pyats/docs/utilities/secret_strings.html
- **Chapter 34**, "imported in **System > Settings > System Certificates**". Correction: **System > Settings > Certificates > System Certificates**. https://www.cisco.com/c/en/us/td/docs/cloud-systems-management/network-automation-and-management/catalyst-center/articles/hardening_guide/m_cisco_catalyst_center_security_best_practices_guide.html
- **Chapter 34**, verification commands: add that `show ip http server secure status` shows the configured trustpoint. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/https/command/nm-https-cr-book/nm-https-cr-cl-sh.html
- **Chapter 35**, table of built-in validation, "The device validates the payload against the YANG types (ranges, patterns) and rejects invalid data". The sentence is right; sources: RFC 7950 section 8.3.1 (a leaf value that breaks its type, `range`, `length` or `pattern` MUST be answered with `invalid-value`) and RFC 8040 section 7 (`invalid-value` maps to status 400, 404 or 406). https://www.rfc-editor.org/rfc/rfc7950 and https://www.rfc-editor.org/rfc/rfc8040
- **Chapter 35**, row "Least privilege": "Cisco's guide admits RADIUS or TACACS+ users defined with privilege level 15, so such an account must be held by the automation alone". Incomplete: by default NACM denies everyone except PRIV15, but a NACM rule-list can give read access to a group of lower privilege. https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/prog/configuration/1717/b_1717_programmability_cg/model-based-aaa.html
- **Chapter 35**, `assert` example: `vlan_name is match('^[A-Za-z0-9_-]{1,32}$')` accepts a name that ends with a newline, against the chapter's own "whole value" rule. Correction: `vlan_name is regex('[A-Za-z0-9_-]{1,32}', match_type='fullmatch')`. https://docs.ansible.com/ansible/latest/playbook_guide/playbooks_tests.html
- **Chapter 35**, OS command injection row: add that an argument list does not stop argument injection (a value starting with a hyphen), so arguments are validated too. https://cheatsheetseries.owasp.org/cheatsheets/OS_Command_Injection_Defense_Cheat_Sheet.html
- **Chapter 35**, authentication: add that an endpoint exposed by the team authenticates and authorizes every request, and that keys stay out of URLs. https://cheatsheetseries.owasp.org/cheatsheets/REST_Security_Cheat_Sheet.html
