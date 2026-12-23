# FIX-dcnauto-course

## Chapters 11 to 27 and their quizzes

Sentences that told how something was tested were removed in 21 to 26. Chapters 14, 21, 22 and 27 are now between 2,300 and 2,500 words, over the 2,200 target: each addition is used by a question.

### Chapters (`content/dcnauto/course/chapters/`)

- `11-yang-models`: `last-clear` replaces `hold-time` as the deviation example (output of pyang 2.7.1); `tcp-flags` replaced by `explicit-tcp-flags`. https://github.com/YangModels/yang/tree/main/vendor/cisco/nx/10.6-4
- `12-aci-network-centric`: ARP flooding option needs unicast routing (https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-application-centric-infrastructure-design-guide.html); local name before `common` (https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/aci-fundamentals/cisco-aci-fundamentals-62x/policy-model-62x.html); `pcEnfPref` on an EPG (https://github.com/CiscoDevNet/terraform-provider-aci/blob/main/docs/resources/application_epg.md); way out of an unenforced VRF (https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-743951.html).
- `13-dpu-smart-switches`: loopback limits, load-balancing mode, route advertisements, peer links, independent firewalls, `operState`. Pages "Create a loopback interface", "Configure traffic redirection" and "High Availability and Redundancy" of https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/cisco-smart-switches-configuration-guide-for-dpu-security-mode-release-106x/ ; nodes: YangModels, as above.
- `14-netconf-gnmi-grpc-gnoi`: `persist` (https://www.rfc-editor.org/rfc/rfc6241.html); deadline (https://grpc.io/docs/what-is-grpc/core-concepts/); identifier and cancel of a commit confirmed (https://github.com/openconfig/reference/blob/master/rpc/gnmi/gnmi-commit-confirmed.md); root certificate and `OS.Activate` reboot (pages `m-grpc-agent.html` and `gnoi---operation-interface.html` of https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/).
- `15-grpc-payloads`: default after `replace` (https://github.com/openconfig/reference/blob/master/rpc/gnmi/gnmi-specification.md); nested lists; gNMI off by default in a device profile (https://pubhub.devnetcloud.com/media/yang-suite/docs/user/yangsuite-gnmi/index.html).
- `21-iac-gitops`: Out-of-Sync only for a conflict by default, strict compliance, no automatic deployment (https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuration-compliance.html); saved plan (https://developer.hashicorp.com/terraform/cli/commands/apply); declared but not imported object (https://developer.hashicorp.com/terraform/language/state); inactive schedule (https://docs.gitlab.com/ci/pipelines/schedules/).
- `22-jinja2-templates`: `map("int")`, `sort`, `indent`, null value, scope of `if`, nested default, `extends` and `super()`. https://jinja.palletsprojects.com/en/stable/templates/
- `23-ansible-nx-os`: defaults of `nxos_nxapi` differ from those of NX-OS 10.6, so the task sets `http` and `https` (https://docs.ansible.com/projects/ansible/latest/collections/cisco/nxos/nxos_nxapi_module.html and page `m-nx-api-cli.html` of the programmability guide); trunk with `merged`, `purged`, `match`, `diff_against`, `save_when`, one owner per setting, no `overridden` in a loop (pages `nxos_l2_interfaces`, `nxos_bgp_global`, `nxos_config` of the same collection).
- `24-ansible-controllers`: Out-of-Sync as in 21; key of a subnet (https://docs.ansible.com/projects/ansible/latest/collections/cisco/aci/aci_bd_subnet_module.html); `status: created` (page `aci_rest`); `attach` with `replaced`, `is_l2only`, `create_additional_policy` (https://github.com/CiscoDevNet/ansible-dcnm/tree/main/docs).
- `25-terraform-nx-os`: `selected_devices`, default device, removed map entry, identity with a device (https://github.com/CiscoDevNet/terraform-provider-nxos/tree/main/docs, `index.md` and `guides/`); destroy order (https://developer.hashicorp.com/terraform/tutorials/configuration-language/dependencies); `moved` (https://developer.hashicorp.com/terraform/language/moved).
- `26-terraform-controllers`: `parent_dn` isn't an argument of every resource, move to an inline list, adopted object (https://github.com/CiscoDevNet/terraform-provider-aci/tree/main/docs, `resources/contract.md`, `contract_subject.md`, `filter.md`, `subnet.md`, `guides/migration.md`, `index.md`); limits of `prevent_destroy` (https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle); `ndfc` is "version 0.x", its deployment resource (https://github.com/CiscoDevNet/terraform-provider-ndfc/tree/main/docs); `mso_schema_template_deploy_ndo` (https://github.com/CiscoDevNet/terraform-provider-mso/blob/master/website/docs/r/schema_template_deploy_ndo.html.markdown).
- `27-troubleshooting-ansible-terraform`: `aci` reads `topSystem` unless `apic_version` is set (`index.md` of the provider); `replaced` leaves unlisted VLANs (https://docs.ansible.com/projects/ansible/latest/collections/cisco/nxos/nxos_vlans_module.html); no rollback after a failed apply (https://developer.hashicorp.com/terraform/tutorials/cli/apply); `removed` block (https://developer.hashicorp.com/terraform/language/state/remove); lost handler (https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_error_handling.html).

### Quizzes (`content/dcnauto/quizzes/`)

No answer changed. The rule that the answer needs is now in the stem; the sources are the references of each question.

- `11`: 09. `12`: 08, 09. `13`: 08, 09. `14`: 06, 10. `15`: 08. `23`: 09. `25`: 08, 10. `26`: 07 (with `ndfc` 0.3.1), 09. `27`: 08.
- `21`: 07, 09. In 09, `shuffle: false` moved from `body` to the level of the question.
- `24`: 01 (stem and explanation), 07, 09.

### Not confirmed / left as is

- No page found says that deleting an APIC object deletes its children. The sentence on unmanaged children left chapter 26. Chapter 24 and question 24-01 now start from the object tree (an object exists only below its parent), but the effect of the deletion is still a deduction.
- NX-API ports: the NX-OS guide (HTTPS 443, HTTP disabled) and the `nxos_nxapi` page (HTTP on by default) disagree. The guide also contains the older sentence "communicate over HTTP by default". No question depends on it.
- Compliance page: `vlan` and `interface vlan` are among the commands that it checks even without an intent, on two fabric templates. The page doesn't say how this combines with the strict option, so the chapters say "most of the additional configuration".
- `nxos_vlans`: its page doesn't mention check mode. The fact is in the stem of 27-08, and chapters 23 and 27 still use it.
- `aci_rest`: its page doesn't describe check mode. The fact is in the stem of 24-07 and stays in chapter 24.
- gNMI commit confirmed: the specification doesn't say what happens when the client disappears. The rule is in the stem of 14-06.
- `ndfc` order (26-07) and the default device of `nxos` (25-10): deduced from the provider pages, so the rule is in the stem.
- 12-04, 13-02, 15-04, 15-07, 15-10, 24-04, 24-06: unchanged, the stem or the chapter gives the facts.
- `course.yaml`, comment of line 20, still says that `ndfc` is pre-release (comment only, not changed).
- Bank: no question became wrong. `dcnauto-1a-ym-pyang-deviation-module` and `dcnauto-1a-ym-augment-missing-node` still use `hold-time`; the deviations file does mark `up` as not supported.
- `factory/profiles/dcnauto.md`: no outdated trap seen, not changed.

### Access

- www.cisco.com pages were opened one at a time. The ARP flooding sentence of the design guide was read in search results, not on the page. `m-yang.html` and `m-gnmi.html` weren't opened again: the facts of chapter 11 come from the published modules and from the earlier QZ report.
- WebFetch gives a summary of a page, not its full text.

