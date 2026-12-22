# Q-autocor-1e — report (questions, 350-901 AUTOCOR v2.0, objective 1.5.1)

Date: 2026-12-22. 55 standalone questions in `content/autocor/questions/automation/`, prefix `autocor-1e-`, all `status: draft`, English only. The run was cut off by the usage limit after 6 questions. I checked those 6 with the validator (0 problems) and kept them unchanged, then wrote the other 49.

- Types: single 40, multi 9 (8 "Choose two.", 1 "Choose three."), dragdrop 4, ordering 2. No scoring NOTE.
- Difficulty: 14 easy / 27 medium / 14 hard.
- Exhibits: 18 of 55 questions. They show requirement and policy lists, an Ansible playbook with its recap, `terraform plan` output, a `.gitlab-ci.yml`, RESTCONF script output, an `ansible-playbook` command template and an AI assistant recommendation.
- Correct option positions (single): a 9, b 11, c 12, d 8.
- Check: `CERT=autocor npx tsx factory/validate.ts --prefix autocor-1e-` → `55 files, 0 problem(s)`. `npm run -s content:validate -- --cert autocor --prefix autocor-1e-` → 0 problems, 0 warnings.
- The questions agree with chapter 15 (`15-automation-approach.en.md`): three approaches, comparison criteria, requirement-to-approach table, business factors and the progression. Each question tests a different decision: eliminating constraint, drift, plan/state, combinations, controller level, governance, rollback, TCO, portability, Workflows capabilities, declarative vs imperative, and so on.
- No other batch had a question on 1.5.1 or Workflows when I wrote mine, so there is no overlap.

## Sources fetched (2026-12-22)

- cisco.com: "Cisco Agentic Workflows FAQ" (page updated 2026-09-01) and "Cisco Agentic Workflows Data Sheet"; "Understand Templates on Catalyst Center" (tech note 225714).
- developer.hashicorp.com: terraform/intro, the IaC tutorial, the resource-drift tutorial.
- docs.ansible.com: introduction, network_differences, network_resource_modules, playbooks_checkmode, cisco.ios.ios_vlans, the cisco.meraki collection index, intro_inventory.
- docs.gitlab.com: ci/ and ci/yaml/.
- git-scm.com git-revert; RFC 8040.
- dnacentersdk quickstart.
- github.com: meraki/dashboard-api-python, CiscoDevNet/terraform-provider-catalystcenter, terraform-provider-iosxe (README and the docs/resources/interface_ethernet.md page).

## Doubts and deviations

1. **Workflows facts come from Cisco marketing pages**: the FAQ and the data sheet, as in chapter 15. The questions that depend on them:
   - parent run logs kept 90 days, nested activities 30 days (`run-log-retention`);
   - Automation Remote, a two-vCPU appliance (`automation-remote`);
   - RBAC for running approved workflows only (`run-not-edit-rbac`);
   - automation rules on webhooks, schedules or email (`webhook-automation-rule`);
   - AI-generated workflows reviewed before they run, and deterministic execution (`ai-generated-workflow`);
   - user tasks for approvals (`approval-user-task`);
   - JSON export and GitHub integration (`workflow-version-control`);
   - access included with an active licence for any Cisco network management console (`workflows-licensing`).

   These figures and features may change. The FIX pass should check them again.
2. **Terraform registry pages render only with JavaScript.** Provider facts were read on the CiscoDevNet GitHub repositories. The iosxe README now says that provider uses NETCONF. Chapter 15 doesn't name the protocol, and no question depends on it. The `terraform plan` exhibit (`terraform-plan-drift`) uses `iosxe_interface_ethernet` with its documented `type`, `name` and `description` attributes. I wrote the plan layout from Terraform's standard output, not from a documentation sample.
3. **The `ansible-lint` command** in the `.gitlab-ci.yml` exhibit (`pipeline-risk-reduction`) is a real tool, but I did not fetch its documentation page; its host (ansible.readthedocs.io) isn't in the cisco list. No answer depends on it. Using `rules: - if … when: manual` at job level is standard GitLab syntax. The part of the ci/yaml page I fetched showed `rules:if` with `$CI_DEFAULT_BRANCH` only in a `workflow:rules` example.
4. **The two ordering questions** (`order-adoption-path`, `order-selection-method`) put in order the method from chapter 15: the "sensible progression" and "decide on the eliminating constraint first". The stems state the principle so that only one order holds. A reviewer should still confirm that the order is fair as exam content.
5. **References for approach-level judgements.** Some statements have no official page, for example "a custom application has the highest maintenance". For those I cite the closest page I fetched (the Workflows FAQ or Terraform intro), as chapter 15 does.
6. **Process.** I edited one of my own files once (a reference swap in `growth-data-driven`) with a short Python one-liner run from the repository folder instead of the scratch folder. It touched only that file. Everything else was written with heredocs or the editor, and I ran no git commands.
