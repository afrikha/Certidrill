# Q-dcit-4b: 49 questions, DCIT, domain `automation` (Python, Ansible, Terraform, Intersight)

Files: `content/dcit/questions/automation/dcit-4b-*.yaml`. `CERT=dcit npx tsx factory/validate.ts --prefix dcit-4b-`: 49 files, 0 problem.

| Objective | 4.2.4 | 4.2.5 | 4.2.6 | 4.2.7 |
|---|---|---|---|---|
| Questions | 11 | 14 | 13 | 11 |

- Types: single 36, multi 8, dragdrop 3, ordering 2. Difficulty: 12 easy, 24 medium, 13 hard. 17 questions have an exhibit.
- Right answers of the `single` questions: 9 in each position. The right answer is the longest option in 10 of 36, always by three characters at most.

## Sources read on 2026-12-23

- www.cisco.com (WebFetch: extracts, not full text): NX-OS 10.6(x) Python API troubleshooting, Python API, NX-API CLI (first 100,000 characters); APIC REST API configuration guide 4.2(x) and later, "Using the REST API" (first 100,000 characters). No newer edition of this APIC guide was looked for.
- docs.ansible.com: network debug guide, NXOS platform options, error handling, check mode, strategies, variables, patterns, `ansible-playbook`, `network_cli`, modules `nxos_config`, `nxos_command`, `nxos_zone_zoneset`, `intersight_server_profile`.
- developer.hashicorp.com: plan, apply, init, validate, untaint, state push, state list, show, providers, providers lock, workspaces, variables, `for_each`, `lifecycle`, dependency lock file, debugging, apply tutorial.
- requests.readthedocs.io (quickstart, advanced, API) and docs.python.org (json, exceptions, errors, ElementTree, venv).
- intersight.com: API docs (query, methods, security) and help pages (servers, settings, troubleshooting, workflow designer, schedule a workflow). These pages are built with JavaScript, so they were read with a local headless browser.
- Terraform and Ansible were also run locally, without a device, to check the logic of some exhibits. No explanation relies on these tests alone.

## Doubts

- **Fictional values** in all the exhibits, with shortened outputs.
- `py-two-commands-list`: the NX-API page has a JSON sample for one command only. The list for two commands is shown in the exhibit, so the answer doesn't depend on the page.
- `py-apic-token-lost`: the APIC guide doesn't say what a request without a token receives. The stem states the refusal, without a code.
- `an-log-text-read-as-error`: the example of the Ansible guide is for IOS. The variable belongs to `network_cli`, which NX-OS also uses.
- `an-mds-zoneset-module`: "unreliable results" is a fact of the stem. The page only says "Unsupported for Cisco MDS".
- `tf-lock-file-other-platform`: the message is the one of the HashiCorp page, with the name and a version of the ACI provider.
- `is-bulk-delete-refused`: the methods page gives a status code for DELETE on a collection. The stem says only "an error", because the 401/403 definitions are on the list of points to avoid.
- `is-retry-not-available`: the two weeks count from the last update to the workflow, as the page says. It doesn't say if an execution counts as an update.
- `is-order-new-vlan`: the order comes from the two remedies of the troubleshooting page. The stem asks for the uplinks first, which makes it unique.

## Overlaps to check in the correction pass

- `an-half-batch-not-stopped` and `dcid-4a-an-failure-threshold` (choice of the value there, reading of a result here).
- `is-inventory-stops-at-100` and `dcid-4a-is-inventory-pages`; `is-tags-disappear` and `dcid-4a-is-concurrent-tags`.
- `tf-plan-wrong-workspace` and `dcid-4b-tf-plan-creates-everything`: same symptom, other cause.
- `is-order-new-vlan` and `dcit-2a-nt-imm-split-uplinks`: same pinning rule.
- `py-json-loads-cli-text` and `dcit-4a-enc-dd-parser-messages`: same parser message.

## Chapter to complete / correct

- `43-ansible-terraform`: missing and used by questions.
  - Ansible: `max_fail_percentage` must be exceeded, not equaled; a `failed_when` list is an `and`; `any_errors_fatal` (https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_error_handling.html); `check_mode: false` changes the device during `--check` (https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_checkmode.html); `run_once` with `serial` (https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_strategies.html); proxy command for a jump host and `ansible_terminal_stderr_re` (https://docs.ansible.com/projects/ansible/latest/network/user_guide/network_debug_troubleshooting.html); `prompt` and `answer` (https://docs.ansible.com/projects/ansible/latest/collections/cisco/nxos/nxos_command_module.html).
  - Terraform: workspaces (https://developer.hashicorp.com/terraform/cli/workspaces); order of precedence of the variables (https://developer.hashicorp.com/terraform/language/values/variables); `-migrate-state` and `-reconfigure` (https://developer.hashicorp.com/terraform/cli/commands/init); tainted objects (https://developer.hashicorp.com/terraform/cli/commands/untaint); checksums of other platforms (https://developer.hashicorp.com/terraform/language/files/dependency-lock); serial check of `state push` (https://developer.hashicorp.com/terraform/cli/commands/state/push).
- `42-rest-json-xml-python`, section `python-worked-case`, "An HTTP error raised by `raise_for_status()` concerns the login or the request.": add that without this call, an HTTP error raises nothing, and that `requests` has no default timeout (https://requests.readthedocs.io/en/latest/user/quickstart/). Also missing: `json=` against `data=`, `Session` for the APIC cookie, XML namespaces (https://docs.python.org/3/library/xml.etree.elementtree.html).
- `44-intersight-automation`, section on the workflows: missing and used by questions: a suspended schedule and its `Resume` action (https://intersight.com/help/saas/orchestration/run_automation_workflows/schedule_workflow), 100 objects by default with `$top` (https://intersight.com/apidocs/introduction/query/), an array replaced by a PATCH, no DELETE on a collection, `x-starship-traceid` (https://intersight.com/apidocs/introduction/methods/), webhook redirections (https://intersight.com/help/saas/settings).

## Access

- Each www.cisco.com fetch was alone in its message. No refusal (401, 403, 429) and no page instruction addressed to an AI. Three pages answered "not found" (two Intersight help addresses, one Ansible scenario guide) and aren't cited.
- No git command, no sub-agent, no page saved in the repository.
