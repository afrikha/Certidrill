# Q-dcnauto-2d — 52 questions, domain `iac` (2026-12-22)

English only, draft. `2.4.2`: 22 questions (`dcnauto-2d-tc-*`), `2.5.1`: 30 questions (`dcnauto-2d-ts-*`).
Types: single 38, multi 8, dragdrop 4, ordering 2. Difficulty: 13 easy, 26 medium, 13 hard. 30 questions have an exhibit. The correct answer is the longest option in 8 of 38 `single` questions.
Check: `CERT=dcnauto npx tsx factory/validate.ts --prefix dcnauto-2d-` → 0 problem(s).

## How the outputs were obtained

- Run in the scratch folder with Terraform 1.17.3, `CiscoDevNet/aci` 2.22.0, `CiscoDevNet/nxos` 0.24.2, ansible-core 2.22.1, `cisco.nxos` 14.1.0 and `cisco.aci` 3.0.0, against simulated APIs (APIC REST, NX-API CLI, NX-API REST). **No Cisco device.** Messages, plans, graphs and recaps are real tool output, shortened, with addresses and names adapted.
- Run: `count` shift, VRF rename, `prevent_destroy` (rename, and block removed), import, takeover of an existing object, `ignore_changes`, inline list against separate relation (four runs), annotation conflict between the two tools, cycle, graph, lock error, lock file error, provider source error in a child module, `-refresh-only`, exit codes 1 and 2, first `nxos` plan with a closed port, handler not run after a failed task, TLS and 401 messages.
- Documentation only: `ndfc`, `mso`, the RBAC cause of the `topSystem` message (the message itself was obtained with an API that returned no data), the names of the TLS port commands of NX-API.
- `ts-ephemeral-state`: the two job logs are consistent with the runs (8 and 6 instances, takeover of existing objects), but this exact pipeline was not run.

## Doubts

- `tc-ndfc-deploy-once` and `tc-ndfc-dependencies` depend on the documentation of `ndfc`, a pre-release provider: recheck before publication.
- `tc-mso-deploy`: the page of `mso_schema_template_deploy_ndo` contradicts itself on what a destroy does. The question doesn't depend on it.
- `ts-accounting-log`: the 10.6(x) page of the Security guide was not found at the guessed address (404); the reference is the 10.3(x) page. It doesn't list the fields of the log, so the question asks only where to look.
- `tc-static-path-vpc`: the resource page shows only a port path; the `protpaths` form comes from an example file in the repository of the provider.
- `developer.hashicorp.com/.../meta-arguments/prevent_destroy` returned 404; the `lifecycle` page was used. No site refused access.

## Chapter to complete / correct

1. `27-troubleshooting-ansible-terraform`: "The `aci` provider logs in to the APIC earlier, so its plan fails at once." True with the default settings only: the provider reads `topSystem` to find the release. With `apic_version` (or `ACI_APIC_VERSION`) set, a first plan with an empty state ended normally with a wrong URL (tested). The chapter should also give the message `Data for topSystem class could not be retrieved` for an account limited to a tenant. Source: https://github.com/CiscoDevNet/terraform-provider-aci/blob/main/docs/index.md
2. `26-terraform-controllers`: "so protect tenants and VRFs with `lifecycle { prevent_destroy = true }`: a plan that would destroy them ends with an error." Add that the rule disappears when the resource block is removed: the plan then destroys the object (tested). Source: https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle
3. `26-terraform-controllers`: "A child names its parent with `parent_dn`." Not for every resource: in the documentation of 2.22, `aci_contract` and `aci_filter` still require `tenant_dn`, and `aci_contract_subject` requires `contract_dn`. Source: https://github.com/CiscoDevNet/terraform-provider-aci/blob/main/docs/resources/contract.md (read in a downloaded copy of the repository)
4. `26-terraform-controllers`, section on Nexus Dashboard: "so check that the configuration includes the deployment." Add `ndfc_configuration_deploy` with `always_execute` (default `false`: runs once), and for Orchestrator `mso_schema_template_deploy_ndo`. Sources: https://github.com/CiscoDevNet/terraform-provider-ndfc/blob/main/docs/resources/configuration_deploy.md and https://github.com/CiscoDevNet/terraform-provider-mso/blob/master/website/docs/r/schema_template_deploy_ndo.html.markdown
5. `27-troubleshooting-ansible-terraform`: "A handler runs at the end of the play, and not at all on a host where a later task failed, unless `--force-handlers` is set." Add the consequence: the next run reports `ok`, notifies nothing, and the handler never runs. Source: https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_error_handling.html
6. `27-troubleshooting-ansible-terraform`, "Two owners make endless drift": the annotation alone is enough on ACI (`orchestrator:ansible` against `orchestrator:terraform`, tested). Sources: https://docs.ansible.com/projects/ansible/latest/collections/cisco/aci/aci_bd_module.html and https://github.com/CiscoDevNet/terraform-provider-aci/blob/main/docs/resources/bridge_domain.md
