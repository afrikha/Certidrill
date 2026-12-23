# FIX-dcid-bank-automation: correction pass, DCID bank, domain `automation` (2026-12-23)

137 questions reread, 34 files changed. `CERT=dcid npx tsx factory/validate.ts --prefix dcid-4`: 137 files, 0 problem(s). `content:validate -- --cert dcid`: 0 problem(s), 0 warning(s). Correct option the longest in 19 of 100 `single` questions. All the calculations that decide an answer were redone: no error.

## Orchestrator notes and QZ-dcid-46

- **Rollback (`wf-mu-rollback-stops`)**: the help page presents the stop as an option (*Abort rollback, if rollback for a task fails*), and its note states it without condition. The stem now says that the option is enabled.
- **Shared organization (`wf-two-subsidiaries`)**: the page says that the users of the participating organizations can execute a shared workflow, and also that the organization "must match where it was created". The stem now gives the rule. No other question uses either point.
- **Default resolution of UCS Central policies**: no question depends on it. `gl-mu-local-categories` says that all categories are global today, and in `gl-ord-join-production` the team sets the resolution after the registration. The two guides opened today (Getting Started 2.0 and User Guide 2.1) agree: infrastructure and catalog firmware local, all the others global.
- **Edit inside a shared policy, profiles of an initial template** (Q-dcid-4b): the service profile page says nothing. The questions on UCS Manager speak only of edits of the template: checked one by one.
- **Nexus Dashboard secondary nodes**: no question of this domain.

## Changed files (`content/dcid/questions/automation/`)

- `dcid-4c-wf-mu-rollback-stops`: rule in the stem, explanation. https://intersight.com/help/saas/orchestration/run_automation_workflows/workflow_rollbacK
- `dcid-4c-wf-two-subsidiaries`: rule in the stem, explanations. https://intersight.com/help/saas/orchestration/workflow_designer
- `dcid-4c-wf-many-independent-servers`: current name, Cisco Intersight Automation. https://intersight.com/help/saas/orchestration/configure
- `dcid-4a-ra-portal-and-owner`: the exhibit (`no vlan` pending) is possible only with strict compliance, now in the stem; explanations. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuration-compliance.html
- `dcid-4a-md-prepare-and-lock`: explanation of gNMI no longer says "no lock and no candidate" (the page mentions a lock state, a candidate and a confirmed commit). https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-gnmi.html
- `dcid-4a-ra-vpc-pair-rollback`: scope of the error option in the stem (it was a deduction). https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-nx-api-cli.html
- `dcid-4a-is-domain-mode-change`: explanation of option d limited to the documented rule. https://intersight.com/help/saas/getting_started/claim_targets
- `dcid-4a-is-mu-emulator-goals`: option d and explanation follow the page (test a change before it is applied). https://intersight.com/help/saas/intersight_emulator/overview
- `dcid-4b-is-initial-equivalent`: explanation of option c. https://intersight.com/help/saas/configure/servers
- `dcid-4b-vn-mu-local-vnics-to-policy`: the page excludes "a combination of connectivity policies and locally created vNICs or vHBAs", against the explanation of option a. vHBAs removed from the stem, option a replaced. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/6-0/b_UCSM_Network_Mgmt_Guide_6_0/b_UCSM_Network_Mgmt_Guide_chapter_01010.html
- `dcid-4b-sp-apply-at-host-restart`: full restart in the stem, because a software-only restart (ESXi Quick Boot) doesn't trigger *On Next Boot*. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Admin-Management/6-0/b_cisco_ucs_admin_mgmt_guide_6_0/m-deferred-deployments-of-service-profile-updates.html
- `dcid-4b-py-intersight-sdk`: GitHub reference replaced (access refused), stem and explanation no longer rest on the signature made by the SDK. https://intersight.com/apidocs/downloads/
- `dcid-4b-tf-dd-safeguards`: `prevent_destroy` protects only as long as the block stays in the configuration. https://developer.hashicorp.com/terraform/language/meta-arguments/lifecycle
- `dcid-4c-nd-dd-fabric-types`: the interface says Classic LAN, also known as Enhanced Classic LAN. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/creating-lan-aci-fabrics-and-fabric-groups.html
- `dcid-4c-nd-overlay-mode-import`: the mode can change again once all the VRF and network attachments are removed (explanation of c). Same source.
- `dcid-4c-nd-spare-switches`: explanations (Cisco asks for the same model; another one gives a warning), title. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/working-with-inventory-lan-ipfm.html
- `dcid-4c-nd-night-operator`: release 4.3.1 named. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/using-change-control-rollback.html
- `dcid-4c-nd-detection-delay`: release 4.3.1 named. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuration-compliance.html
- `dcid-4c-nd-mu-before-import`: release 4.3.1 named. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-data-center-vxlan.html
- Full page titles only:
  - `dcid-4c-nd-bootstrap-groups`, `dcid-4c-nd-routed-in-production`, `dcid-4c-nd-serials-unknown`, `dcid-4c-nd-three-groups`: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/working-with-inventory-lan-ipfm.html
  - `dcid-4c-nd-designer-candidate`: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/working-with-fabric-designer.html
  - `dcid-4b-tf-which-project`, `dcid-4b-tf-plan-creates-everything`: https://developer.hashicorp.com/terraform/language/state/purpose (the title of the page is "State", its heading "Purpose of Terraform State")
  - `dcid-4b-tf-ord-existing-tenants` (and the previous one): https://developer.hashicorp.com/terraform/language/backend
  - `dcid-4b-tf-mu-pipeline-review`: https://developer.hashicorp.com/terraform/tutorials/automation/automate-terraform
  - `dcid-4b-tf-share-names-not-secrets`: https://developer.hashicorp.com/terraform/language/state/remote-state-data
  - `dcid-4b-py-author-left`, `dcid-4b-py-effort-two-years`, `dcid-4b-py-placement-file`: https://docs.ansible.com/projects/ansible/latest/dev_guide/developing_modules.html
  - `dcid-4b-py-mu-stopped-run`: https://docs.ansible.com/projects/ansible/latest/reference_appendices/test_strategies.html
  - `dcid-4b-py-dd-where-code-runs`: https://docs.ansible.com/projects/ansible/latest/dev_guide/developing_modules_general.html

## Doubts of the Q- reports settled without a change

- `an-lost-access-return`: the page on blocks says that unreachable hosts trigger neither `rescue` nor `always`; the NETCONF page confirms the automatic return.
- `md-change-larger-than-set`: 20 paths and the `Set` transaction confirmed; RFC 6241 says that the running configuration must remain unchanged if the commit can't apply everything.
- `nd-import-with-tor`: full import with ToR switches not supported; incremental import with *Preserve Config* mandatory.
- `nd-routed-in-production`: no import into a Routed fabric; an import into an external fabric keeps the configuration of the switches.
- `nd-overlay-mode-import`, `nd-importable-fabric`, `nd-pause-change-control`, `nd-outside-change-control`: confirmed.
- `gl-naming-rule`, `gl-invalid-design`, `gl-approval-place`: confirmed on the operations guide, the last one also on the 2.1 guide.
- `is-keep-wwpn-new-template`, `is-pools-too-small`, `vh-forbid-overrides`: confirmed on the help pages.

## Close pairs

- `sp-new-uuid-pool` and `vh-old-zones-removed`: same rule (assigned identities don't change), different decisions (content of a plan; result on the LUNs). Left.
- `ra-parallel-clients`, `py-waiting-threads`, `tf-parallelism-window`, `an-forks-for-window`: same kind of calculation, other tools, limits and wrong answers. Left.
- `wf-mu-rollback-stops` and `wf-what-remains`: rollback that fails, against a task without a rollback. Left.
- `sp-fewest-templates` and `sp-ten-servers-other-bios`; `wf-one-host-at-a-time` and `wf-many-independent-servers`: the stems give the reason of the different results. Left.

## Not confirmed / left as is

- `vn-monthly-vlan-chain`: no page shows this chain; the exhibit gives the type of each template and the answer follows from the definition of an initial vNIC template.
- `vn-native-vlan-order`: the interruption of 20 to 40 seconds is on the page; one fabric after the other is design advice, and the stem gives the behavior of the hosts.
- `gl-spare-servers-saved`: no page says that a local profile can't leave its domain; the rule is in the stem.
- `an-ord-upgrade-batch`, `is-ord-key-rotation`, `py-*`, `tf-which-project`: the choice follows from the requirements of the stem.
- `gl-single-domain`: the introduction of the UCS Central guide wasn't reopened.
- WebFetch returns extracts: the wording of the `www.cisco.com` pages can't be compared word for word. The second half of the telemetry page and the end of the inventory, NX-API CLI and fabric creation pages weren't read.

## Access

- **Rule slip:** the fetch of the change control article went out in the same message as a local `grep` on the repository. The other `www.cisco.com` fetches were alone. No effect on the facts.
- github.com answered 403 (repository not enabled for the session): not worked around, another official source is used.
- No git command, no sub-agent, no instruction addressed to an AI on a page. Pages are only in the private scratch folder.

## Priority for the human review

- `dcid-4c-wf-two-subsidiaries`: the Intersight page contradicts itself on running a workflow from another organization; the stem gives the rule, but a reader of the help may object.
- `dcid-4b-vn-monthly-vlan-chain`: the result of the mixed chain comes from a definition, not from a documented example.

## Chapter to complete / correct

- `44-service-profile-vnic-vhba-templates`, maintenance policy table: with *On Next Boot*, a software-only restart such as ESXi Quick Boot doesn't apply the pending changes. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Admin-Management/6-0/b_cisco_ucs_admin_mgmt_guide_6_0/m-deferred-deployments-of-service-profile-updates.html
- `42-model-driven-programmability`, section `protocols`, table row "Automatic return if nobody confirms", gNMI cell "An optional extension": the gNMI page of release 10.6(x) describes the confirmed commit of a `Set` as available on NX-OS. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-gnmi.html
- `45-global-local-policies`: the default resolution can be taught with its two sources (firmware local, the others global), if no other page contradicts them. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-central/GUI-User-Guides/User-Guide/2-1/b_UCSC_User_gui-Guide_2-1/ucs-domainmanagement.html
- `47-nexus-dashboard-deployment`, table row "**Enhanced Classic LAN**": the interface of 4.3.1 calls this type Classic LAN. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/creating-lan-aci-fabrics-and-fabric-groups.html
