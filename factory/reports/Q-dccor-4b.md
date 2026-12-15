# Q-dccor-4b — questions, DCCOR domain automation (objectives 4.2.1 to 4.2.7)

Date: 2026-12-15. 55 standalone questions in `content/dccor/questions/automation/`, prefix `dccor-4b-`, English only, all `status: draft`.

| Objective | Count | Types |
| --- | --- | --- |
| 4.2.1 Ansible | 8 | single 6, multi 1, dragdrop 1 |
| 4.2.2 Python | 8 | single 6, multi 2 |
| 4.2.3 POAP | 8 | single 5, multi 1, dragdrop 1, ordering 1 |
| 4.2.4 Cisco Nexus Dashboard | 8 | single 6, multi 1, dragdrop 1 |
| 4.2.5 PowerShell | 8 | single 7, multi 1 |
| 4.2.6 Terraform CLI | 8 | single 5, multi 2, ordering 1 |
| 4.2.7 Intersight | 7 | single 5, multi 1, dragdrop 1 |

Totals: single 40, multi 9, dragdrop 4, ordering 2; difficulty 14 / 27 / 14; 18 exhibits (playbooks, Python, PowerShell, HCL in `text` fences, one ISC DHCP host entry, one `show system poap` output copied from the layout of the NX-OS 10.6 POAP chapter). Correct single answers spread a 11, b 8, c 11, d 10.

Checks: `CERT=dccor npx tsx factory/validate.ts --prefix dccor-4b-` → 55 files, 0 problem(s); `npm run -s content:validate -- --cert dccor --prefix dccor-4b-` → 0 problems, 0 warnings.

## Sources fetched (2026-12-15)

- cisco.com: NX-OS 10.6(x) Fundamentals guide, Using PowerOn Auto Provisioning; NX-OS 10.6(x) Programmability Guide chapters NX-API CLI, NETCONF Agent, NX-API REST, Using Ansible with Cisco NX-OS; Nexus Dashboard 4.3.1 articles Templates Overview and Operations for ACI Fabrics, Editing Data Center VXLAN Fabric Settings, Exploring Your Nexus Dashboard, Configuring Users, Roles, and Security; Nexus Dashboard 4.3.x deployment guide (overview and requirements); UCS Manager PowerTool User Guide 3.x (Introduction, Getting Started, Examples); Intersight hardening guide, data sheet, Virtual Appliance Dashboard Settings.
- docs.ansible.com: NXOS Platform Options, How Network Automation is Different, check mode and diff mode, `nxos_vlans`, `nxos_config`, `nxos_command`, `nxos_nxapi`.
- developer.hashicorp.com: `terraform init`, `plan`, `apply`, `destroy`, `validate`, `state rm`, State.
- ncclient.readthedocs.io (manager), requests.readthedocs.io (Advanced Usage).
- github.com/CiscoDevNet (README or docs read through raw.githubusercontent.com, titles through WebFetch): terraform-provider-nxos `docs/index.md`, terraform-provider-aci, terraform-provider-mso, terraform-provider-nd, terraform-provider-intersight `USERGUIDE.md`, intersight-powershell, intersight-python, intersight-ansible, ansible-nd.

## Overlap with other batches

- Intersight claiming, Device Connector and license tiers are already tested in compute (dccor-2c, 2e); the 4.2.7 questions test the API, API keys, SDK and IaC tools instead. The workflow designer appears only as one dragdrop target (tool for a need), while dccor-2c-advantage-features asks for its license tier.
- Nexus Dashboard: dccor-1e-nd-orchestration-capability answers Orchestration; dccor-4b-nd-controller-nxos-fabric answers Controller for an NX-OS fabric (different decision).
- Some 4.2.2 Python questions use NX-API (TLS verification in `requests`, two-step client certificate mode) and NETCONF; dccor-4a (4.1.4 NX-API) was written in parallel: FIX should check that no 4a question takes the same decision.

## Doubts and points for review

1. Pipeline contradictions avoided: no answer depends on the NX-API default state (dccor-4b-ans-enable-nxapi-first states that NX-API is off), on the Intersight Help Center menu paths, or on DCNM.
2. POAP HTTPS: the POAP chapter's setup steps say "HTTPS is not supported" for the script server, while the secure POAP section (10.2(3)F) uses an HTTPS script server with option 43. dccor-4b-poap-secure-dhcp-option rests only on the secure POAP section (option 43 for IPv4); the contradiction does not change its answer.
3. dccor-4b-py-ncclient-candidate-default: the answer combines the ncclient documentation (`edit_config` default target `candidate`) with the NX-OS NETCONF chapter (candidate datastore supported, changes reach running only after commit). The stem states that the reply reports success, so the answer does not depend on whether a given switch advertises the candidate capability.
4. dccor-4b-nd-change-control-approvers: the guide gives "at least as many unique users with Approver role as the minimum number of approvals"; the distractor about self approval is ruled out by a stated company policy, not by the guide.
5. dccor-4b-dd-nd-automation-tools: the mapping of `CiscoDevNet/nd` to registering an ACI fabric rests on its README example (`nd_site` with `type = "aci"`); the provider documentation on registry.terraform.io is rendered with JavaScript and was not read.
6. dccor-4b-ps-transaction-undo: the PowerTool guide lists Start-, Complete- and Undo-UcsTransaction only by name ("start", "end", "undo"); the question uses only those meanings.
7. dccor-4b-ps-module-choice-imm: `Connect-Imc` appears in the UCS Manager PowerTool guide examples; the option names "UCS PowerTool" without asserting its module.
8. UCS Manager PowerTool: the current cisco.com user guide is Release 3.x (updated 2021); no newer guide was found.
9. GitHub pages return 403 to curl from this environment; their content was read on raw.githubusercontent.com and their titles through WebFetch. The ND and MSO Terraform providers and the Intersight user guide were cited from their GitHub READMEs (accepted path `/ciscodevnet/`).
