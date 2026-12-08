# Q-ccna-auto-5b — report

48 standalone questions in `content/ccna-auto/questions/automation/`, prefix `ccnaauto-5b-`, English only, `status: draft`.

- Objectives: 5.4.1 = 16, 5.5.1 = 16, 5.6.1 = 16.
- Types: single 35, multi 8 ("Choose two.", 5 options), dragdrop 3, ordering 2. No scoring NOTE.
- Difficulty: 14 easy / 24 medium / 10 hard (29 / 50 / 21 %).
- Exhibits (```text): 16 of 48 (GitLab pipeline files and jobs, Terraform HCL, plan output, tfvars, Ansible inventory and PLAY RECAP, Bash, git log, NSO CLI).
- Single answer positions: a 7, b 10, c 8, d 10.
- Checks: `CERT=ccna-auto npx tsx factory/validate.ts --prefix ccnaauto-5b-` → 48 files, 0 problem(s); `npm run -s content:validate -- --cert ccna-auto --prefix ccnaauto-5b-` → 0 problem(s), 0 warning(s).

## Scope choices

- 5.4.1 is kept to infrastructure pipelines (stages, gates, continuous delivery vs deployment, saved Terraform plans, `-detailed-exitcode`, rollback by commit, secrets, previews). CML and pyATS appear only as pipeline components; their own roles are 5.3.1 (another batch).
- 5.6.1 is kept to tool capabilities (Ansible, Terraform, NSO). Playbook interpretation (packages, users, services, handlers) is 5.8.1 and is not tested here.

## Sources fetched (2026-12-08) and used as references

- developer.hashicorp.com: "What is Infrastructure as Code with Terraform?", "State", "terraform plan command reference", "terraform validate command reference", "Running Terraform in automation", "Manage resource drift".
- docs.ansible.com: "Ansible concepts", "How Network Automation is Different", "Validating tasks: check mode and diff mode", "Glossary", "ansible-playbook".
- nso-docs.cisco.com: "Device Manager", "Manage Network Services", "Northbound APIs".
- www.cisco.com white paper "Cisco Network Services Orchestrator (NSO): The Bridge to Automation" (PDF, 2019).
- docs.docker.com: "Building best practices" (ephemeral containers, for the immutable-infrastructure question).

## Doubts and points to review

1. **Continuous delivery vs continuous deployment** (manual production gate or not): standard definition, but no fetched page on an accepted host states it in those words. The questions cite "Running Terraform in automation" (plan approval before apply, `-auto-approve` only for non-critical infrastructure) and the NSO white paper (CI/CD, IaC as CI/CD applied to infrastructure). A Cisco or other accepted page that defines both terms would be a better reference (`ccnaauto-5b-cicd-delivery-manual-gate`, `-deployment-no-gate`, `-ci-definition`).
2. **developer.cisco.com** pages (pyATS, CML, Ansible Fest lab guide GitLab CI/CD) returned 404 to WebFetch; not used.
3. **GitLab CI syntax** in exhibits (`stages`, `script`, `rules: - if: $CI_COMMIT_BRANCH == "main"`) is not on an accepted host (docs.gitlab.com is not in `lib/vendors.ts`); it matches the course chapter 52. Consider adding docs.gitlab.com if GitLab references are wanted.
4. **`aci_vrf` with `tenant_dn = aci_tenant.finance.id`** (`ccnaauto-5b-iac-dependency-order`): attribute names from the CiscoDevNet/aci provider as I know them; the Terraform Registry is not an accepted host and was not fetched. The point tested (dependency ordering by reference) is verified on the HashiCorp IaC page.
5. **Terraform plan output** in `ccnaauto-5b-iac-drift-plan-revert` is abbreviated (no "unchanged attributes hidden" line, no `id` line) to avoid inventing attribute counts.
6. **Ansible check mode with a module that does not support it** (`ccnaauto-5b-tool-ansible-check-unsupported`): the docs say such modules "report nothing and do nothing"; at run time Ansible shows the task as skipped with a message. The correct option ("makes no change and reports nothing about what the task would change") is consistent with both, but a reviewer may prefer naming "skipped".
7. **NSO `commit dry-run outformat native`**: the command line is shown without output (output format not verified). The NSO white paper is from 2019 (NSO 5); concepts used (CDB, NEDs, FASTMAP, transactions, northbound NETCONF/RESTCONF) are confirmed by the current nso-docs pages except RESTCONF, which the current "Northbound APIs" page calls "REST".
8. **Self-documentation** (`ccnaauto-5b-iac-self-documenting`): the cited HashiCorp IaC page supports versioned, shared configuration but does not use the word "documentation"; weak reference.
9. NSO is the subject of 7 of the 16 questions of 5.6.1 (NED, CDB sync, FASTMAP, dry run, transaction, northbound, tool choice); decisions differ, but the share may be high compared with Ansible (4) and Terraform (4).
