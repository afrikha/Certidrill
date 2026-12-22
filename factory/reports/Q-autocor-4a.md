# Q-autocor-4a — report (questions, 350-901 AUTOCOR v2.0, objective 4.1.1)

Date: 2026-12-22. English only, every question `status: draft`.

## Output

- 45 standalone questions in `content/autocor/questions/ai/autocor-4a-*.yaml`, all on 4.1.1.
- Types: single 32, multi 8 (7 "Choose two.", 1 "Choose three."), dragdrop 3, ordering 2.
- Difficulty: 11 easy, 23 medium, 11 hard.
- 16 questions with an exhibit (Python, Terraform with `terraform validate` output, Ansible task and error, `.gitlab-ci.yml`, Git output, RESTCONF request and error, redacted IOS XE configuration, prompt draft).
- Spread: benefits and accountability 6, data privacy 11, IP ownership 7, code validation 18, mixed dragdrops 3.
- Checks: `CERT=autocor npx tsx factory/validate.ts --prefix autocor-4a-` → 45 files, 0 problem(s); `npm run -s content:validate -- --cert autocor --prefix autocor-4a-` → 0 problem(s), 0 warning(s).

## Consistency with the course

The questions follow chapter 41 (benefits table, the data privacy, IP ownership and code validation sections, the trap that masking secrets is not the whole privacy problem, the trap that the provider is not responsible, and the tip that asking a model is not validation). The pyATS ordering question uses the commands of chapter 33 and does not depend on the exit status of `pyats diff`. No LLM call appears, so no model name is needed; no answer depends on an AI vendor. Questions about 4.2 topics (prompt injection, excessive agency, MCP) are left to the 4b batch. The questions about leaking data cover what developers put in prompts and editor context. 4b's questions about runtime assistants that send configurations to a hosted LLM test something different.

## Checked in the scratch folder (never in the repository)

- `terraform validate` with the CiscoDevNet/iosxe provider (registry version 1.3.0, Terraform 1.14.3): output for an unsupported `description` argument on `iosxe_vlan` copied into autocor-4a-code-terraform-unsupported. Note: this provider version rejects the `url` argument and takes `host` (NETCONF). Older examples use `url`, so a question must not show a provider block.
- ansible-core 2.22.1 with cisco.ios from Galaxy: the `Unsupported parameters for (cisco.ios.ios_vlans) module: config.vlan_name …` message, produced offline with `state: rendered`, copied into autocor-4a-code-ansible-vlan-name. ansible-lint (offline) did **not** report the invented parameter. No question claims that Ansible Lint catches invented module options.
- The redaction regex from chapter 41, run in Python: `authentication-key` matches (`\b` between the hyphen and `key`), but `snmp-server user … auth sha … priv aes 128 …` and `snmp-server host … version 2c <community>` do not match. The filter question uses only the first miss.
- `git commit --trailer` output (`git log -1 --format='%an <%ae>%n%n%B'`), the `--signoff "<text>"` error (the text is read as a pathspec) and the `git diff --stat` output in autocor-4a-code-out-of-scope-diff were all produced with real Git.

## Sources (fetched)

OWASP LLM02, LLM03 and LLM09 2025 (genai.owasp.org); NIST AI 600-1 (PDF text extracted: the 12 risks, Human-AI configuration and automation bias, data privacy, intellectual property); OWASP cheat sheets Secure Coding with AI and Secrets Management; Terraform `validate` and `plan`; iosxe provider docs (GitHub ciscodevnet); Ansible check and diff mode, patterns, `cisco.ios.ios_command`, `cisco.ios.ios_vlans`, Ansible Lint home and `args` rule; Requests Advanced Usage and Quickstart; Python `subprocess` and `re`; `git commit`; GitLab pipeline secret detection; RFC 8040 (error example in section 7.1); Catalyst Center API 3.1.6 Authentication API; Genie learn and diff.

## Doubts

- autocor-4a-code-secret-detection-stage: GitLab names a `.gitlab-ci.yml` with a `test` stage as a prerequisite and puts the job in `test`. I did not check the exact behavior when the stage is missing (pipeline not created, or the job dropped). The stem only says the job never runs, which holds in both cases.
- autocor-4a-code-requests-defects: the `response` key of Get Device list and the `hostname` and `managementIpAddress` fields come from the Catalyst Center 3.1.6 reference read by C-autocor-5. I did not re-fetch that page; I fetched only the Authentication API page.
- The NIST AI 600-1 risk names in the questions use sentence case ("Human-AI configuration", "Environmental impacts"); the PDF writes them in title case.
- Reference titles of docs.ansible.com pages use the "— Ansible Community Documentation" suffix, and requests pages carry "2.34.2" (the version label other banks use); WebFetch does not return the HTML `<title>`, so the exact suffix and version were not seen.
