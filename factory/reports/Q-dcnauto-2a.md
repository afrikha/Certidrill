# Q-dcnauto-2a — questions, objectives 2.1.1 and 2.2.1 (2026-12-22)

53 questions in `content/dcnauto/questions/iac/` (2.1.1: 23, 2.2.1: 30). 38 single, 9 multi, 4 dragdrop, 2 ordering. Difficulty 13 / 27 / 13. 21 questions have an exhibit. The correct option is the longest in 8 of the 38 `single`. `CERT=dcnauto npx tsx factory/validate.ts --prefix dcnauto-2a-`: 0 problems.

## Run and read

- Jinja 3.1.6: the template options of 2.2.1 that are whole expressions, tags or macro calls were rendered with the data of the question, right and wrong. The others (`loop.last`, `StrictUndefined` in `removed-vlan-stays`, the wrong options of `super-block-features`, the counter variants, the error messages) were run on equivalent data or answered from the documentation.
- Not run: the Terraform, Ansible and GitLab extracts of 2.1.1, and nothing was sent to a switch or an APIC. The plan extract of `aci-plan-deleted-epg` is written from the format of chapter 26 and shortened.
- Read (through a page summariser): opengitops.dev and the OpenGitOps glossary on GitHub; Cisco Network as Code white paper (first 100,000 characters); NX-OS 10.6(x) guides for Layer 2 and Layer 3 interfaces, configuration replace and VXLAN BGP EVPN; Nexus Dashboard 4.3.1 configuration compliance; Terraform plan, apply, state locking and sensitive data; GitLab resource groups, protected branches, rules and schedules; git revert; Ansible template, split, check mode, `nxos_vlans`, `nxos_config`; Jinja templates and API.

## Doubts

- **`continuous-not-instant`**: the definition of "continuous" is in the OpenGitOps glossary on GitHub (`open-gitops/documents`, `GLOSSARY.md`, tag `release-v1.0.0`). The question cites `https://opengitops.dev/`, which gives the principle but not that definition; `https://opengitops.dev/glossary` returns 404. If the GitHub path can be accepted in `lib/vendors.ts`, use it.
- **`commit-timeout-lost-access`**: that `verify-and-commit` accepts the removal of a default route is deduced from its description (semantic validation), not tested.
- **`replace-rendered-file`**: the guide recommends a file taken from the device and advises against files edited by hand. The question asks only what the file must contain, and the explanation repeats the warning.
- **`detect-unknown-vlan`**: the behavior of `overridden` comes from the module page; the check mode run was not tested on a device.
- `drift-during-deploy` uses Ansible, not Terraform, on purpose: a Terraform state lock could change the symptom.

## Access

No site refused access. One guessed cisco.com address (configuration replace under `/td/docs/dcn/`) returned 404; the address already used in the repository answered.

## Chapter to complete / correct

No error found in chapters 21 and 22. Points used by questions and missing or only implied there:

- `21-iac-gitops`, section `desired-actual-drift`, after "marks them In-Sync or Out-of-Sync": add that Nexus Dashboard deploys nothing automatically, a user deploys the pending configuration. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuration-compliance.html
- `21-iac-gitops`, section `push-pull`, after "`deploy` computes a new plan. If the fabric changed after the review, it can differ from the plan that the reviewers read.": add the solution, `terraform plan -out` and `terraform apply` with this file. Source: https://developer.hashicorp.com/terraform/cli/commands/apply
- `21-iac-gitops`, section `change-rollback`, step 2 "rules on the data (VLAN in range, unique VNI)": name the two levels, schema (syntax) and semantic validation. Source: https://www.cisco.com/c/en/us/solutions/collateral/executive-perspectives/technology-perspectives/automate-network-infrastructure-code-wp.html
- `22-jinja2-templates`, source for all: https://jinja.palletsprojects.com/en/stable/templates/
  - section `filters`: `default(x, true)` also replaces the value `false`; a filter applies before `+`; `indent` skips the first line unless `first=true`; `tojson` escapes `&`, `<`, `>` and `'`; a missing parent key needs `(p.qos | default({})).mtu`.
  - section `conditionals`: `role == "leaf" or "border"` is always true; `selectattr` without `list` is always true.
  - section `reuse-and-check`: `extends`, `block` and `super()` are absent.
