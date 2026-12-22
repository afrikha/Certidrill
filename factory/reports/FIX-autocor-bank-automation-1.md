# FIX-autocor-bank-automation-1 — report (batches 1a, 1b, 1e; 166 questions, domain `automation`)

Date: 2026-12-22. All 166 questions were read against chapters 11, 12 and 15. 47 files changed: 22 for content, 25 (batch 1e) only for reference titles and URLs. Ids, objectives, types, difficulty and `status: draft` are unchanged; no file created or deleted.

Check: `npm run -s content:validate -- --cert autocor --prefix autocor-1` → 0 problem(s), 0 warning(s).

## Points to settle first

- **Cisco Workflows facts (1e)**: the FAQ and the data sheet (both dated 2026-09-01) confirm licence, user tasks for approvals, "run but not edit" permission, webhook / schedule / email rules, JSON export and GitHub integration, generic HTTP Request, native Ansible and Terraform support, 90/30-day retention and the two-vCPU appliance. No answer or explanation uses the retention or sizing figures any more.
- **`established` (1a)**: confirmed (ACK or RST bit set), Cisco reference added.
- **`delegate_to: localhost`**: no question of 1a depends on it; chapter 11 to reword (last section).
- **Ordering questions of 1e**: `order-adoption-path` has one order, fixed by the principle in its stem (unchanged). `order-selection-method` now states that no effort goes into comparing an approach a hard constraint rules out, so only one order holds.
- **Terraform duplicates**: 1b, 1e and `autocor-4e-tf-validate-scope` test different decisions (4e: what `validate` proves; `1b-offline-commands`: which commands run without the routers). No change needed.
- **`count` and `removed` (1b)**: checked with `terraform plan -refresh=false` on a hand-written state (Terraform 1.17.3, provider 1.3.0): a new `vlan_id` forces replacement; `moved` from an index to a `for_each` key works; the `removed` wording is right.
- **IOS XE provider**: `protocol` appears only as a wrong answer in `netconf-yang-missing`; `url` appears nowhere.

## Changed files (content)

Batch 1a
- `1a-acl-established`: Cisco ACL reference added; explanation of `syn` corrected — https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/security/acls/acls-configuration-guide/access-control-lists.html
- `1a-acl-not-applied`: exhibit title is now "(extract)", because the `| include` filter could return more lines than shown.
- `1a-acls-merged-update`: explanation of option c made exact (entry 10 stays in the ACL).
- `1a-facts-to-host-vars`: the file defines a `vlans` variable, used as `config: "{{ vlans }}"` — https://docs.ansible.com/projects/ansible/latest/network/user_guide/network_resource_modules.html
- `1a-multi-idempotent-tasks`: option d repeated `ios-config-abbrev`; it is now `no shutdown` on an enabled port (checked with the netcommon comparison code) — https://docs.ansible.com/projects/ansible/latest/collections/cisco/ios/ios_config_module.html
- `1a-precedence-host-vars`: same decision as `order-var-precedence`; now parent group against child group (checked by a local run) — https://docs.ansible.com/projects/ansible/latest/inventory_guide/intro_inventory.html
- `1a-state-rendered-review`: `ios_vlans` replaced by `ios_l2_interfaces`, because `ios_vlans` with `state: rendered` opens a connection in cisco.ios 12.0.0 (local run); `ios_l2_interfaces` renders offline.

Batch 1b
- `1b-count-index-shift`: stem says "replaces"; explanation of the descending sort was wrong (removing the last element shifts nothing) — https://developer.hashicorp.com/terraform/language/meta-arguments/for_each
- `1b-delete-mode-facts`: same decision as `snmp-delete-mode-all` and `asset-for-each`; statements rewritten — https://github.com/CiscoDevNet/terraform-provider-iosxe/blob/main/docs/guides/destroying_resources.md
- `1b-lost-state`: option c (apply the plan as it is) could be defended; replaced, and the stem now requires no change to the routers — https://developer.hashicorp.com/terraform/language/import

Batch 1e
- `1e-approval-user-task`: requirement on the audit trail removed (not documented for the approval itself) — https://www.cisco.com/c/en/us/products/collateral/networking/software/workflows/agentic-workflows-ds.html
- `1e-automation-remote`: sizing removed, outbound connection sourced — https://documentation.meraki.com/Platform_Management/Workflows/Targets/Automation_Remote
- `1e-check-diff-before-run`: repeated the `--check --diff` preview of `1a-order-safe-rollout`; now asks which modules make the preview complete — https://docs.ansible.com/projects/ansible/latest/collections/ansible/builtin/raw_module.html
- `1e-custom-app-signals`: repeated `closed-loop-custom` and `portal-data-model`; now the findings that do not justify a custom application.
- `1e-declarative-imperative`: option d repeated `ordered-upgrade-imperative`; now the task order of a play — https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_intro.html
- `1e-multivendor-team-iac`: same answer as `extend-existing-iac`; now what to verify before choosing — https://docs.ansible.com/projects/ansible/latest/network/getting_started/network_differences.html
- `1e-order-selection-method`: stem made unambiguous (see above).
- `1e-requirements-custom-app`: same decision as `closed-loop-custom`; now the fact that removes the need for a custom application.
- `1e-run-log-retention`: policy rewritten, no retention figure — https://www.cisco.com/c/en/us/products/collateral/networking/software/workflows/network-auto-cloud-workflows-faq.html
- `1e-separation-of-duties`: GitLab CE cannot require merge request approvals (Premium and Ultimate only); answer now uses a protected main branch and a merge by another engineer — https://docs.gitlab.com/user/project/merge_requests/approvals/ and https://docs.gitlab.com/user/project/repository/branches/protected/
- `1e-terraform-plan-drift`: exhibit follows the reproduced plan layout (`type` is a hidden attribute) — https://developer.hashicorp.com/terraform/tutorials/state/resource-drift
- `1e-total-cost-ownership`: repeated `highest-maintenance` and `workflows-licensing`; now a cost table to compute (totals after 1 and 3 years: IaC 75/105, low code 50/130, custom 65/155).

Other 1e files: full page titles for the Ansible, HashiCorp, GitLab, dnacentersdk and Catalyst Center template references; Ansible URLs moved to `/projects/ansible/latest/`.

## Not confirmed / left as is

- `www.cisco.com` refuses `curl` (403), so the Cisco pages were read through WebFetch only, as extracts. Browser titles of the Workflows FAQ and data sheet are kept as WebFetch gives them.
- No device was available: Terraform plan extracts omit the `id` line, whose exact value was not checked. No answer depends on it.
- Approach-level judgements in 1e (highest upkeep, hardest to unit test) have no official page; they follow chapter 15 and cite the closest page.
- The dnacentersdk reference title contains the documentation version (2.11.5) and will change with it.

## For FIX-autocor-course

- Chapter 11, "Asset management with facts": "`delegate_to: localhost` writes the file on the control node, not on the switch." With `network_cli`, `ansible.builtin.copy` already runs on the control node: say that the line only makes this explicit and is not required. https://docs.ansible.com/projects/ansible/latest/network/getting_started/network_differences.html
- Chapter 11, table of states, `rendered` "No (offline)": the documentation says so, but `ios_vlans` in cisco.ios 12.0.0 opens a connection even with `rendered`. Avoid `ios_vlans` as the offline example. https://docs.ansible.com/projects/ansible/latest/collections/cisco/ios/ios_vlans_module.html
- Chapter 12, "State, drift and secrets", lost state: "it plans to create them again, and fails or duplicates; import them back". "Fails or duplicates" is not documented for this provider: write "it plans to create them again; import them back". https://developer.hashicorp.com/terraform/language/import
- Chapter 15, "Business factors", compliance row ("merge-request approvals"): add that GitLab Free/CE approvals are optional and that required approvals need Premium or Ultimate; on CE, use a protected branch and a merge by another person. https://docs.gitlab.com/user/project/merge_requests/approvals/
