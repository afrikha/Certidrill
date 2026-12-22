# FIX-dcnauto-bank-iac — correction pass, DCNAUTO question bank, domain `iac`

Date: 2026-12-22. Scope: `content/dcnauto/questions/iac/**` (171 files, `dcnauto-2a` to `dcnauto-2d`). Every file was read. 37 files were changed: 23 in their content or sources, 14 in reference titles only. None was created or deleted. Ids, objectives, types, difficulty, `status: draft` and answers are unchanged.

Checks:
- `npm run -s content:validate -- --cert dcnauto`: 683 question files, 0 problem(s), 0 warning(s).
- `CERT=dcnauto npx tsx factory/validate.ts --prefix dcnauto-2`: 171 files, 0 problem(s).
- The correct answer is the longest option in 30 of 123 `single` questions.
- `shuffle: false`: one use (`2b-collection-range`), at the level of the question.

Method: WebFetch and WebSearch (a page summariser with short quotes, not the raw page). No page refused access. **Deviation:** one www.cisco.com WebFetch (APIC Security Configuration Guide 4.1(x)) was sent in the same message as three other calls. The other www.cisco.com fetches were alone in their message.

Short names:
- NXOS = https://github.com/CiscoDevNet/terraform-provider-nxos/blob/main/docs/
- ACI = https://github.com/CiscoDevNet/terraform-provider-aci/blob/main/docs/
- NDFC = https://github.com/CiscoDevNet/terraform-provider-ndfc/blob/main/docs/
- ANS = https://docs.ansible.com/projects/ansible/latest/

## Changed files

Explanations that described a test:
- `2c-tn-selected-overrides-managed`: sentence on the test removed; precedence and `NXOS_SELECTED_DEVICES` confirmed. NXOS + guides/manage_multiple_devices.md, guides/selective_deploy.md
- `2c-tn-import-undeclared-vlan`: test replaced with the documented behavior (Terraform stops tracking, reminder not repeated after the apply); option d reworded. NXOS + guides/importing_resources.md
- `2c-ac-signature-no-login`: test removed; source on signed requests added in place of the optimizing page, which says nothing on `private_key`. https://www.cisco.com/c/en/us/td/docs/switches/datacenter/aci/apic/sw/4-x/security/b-Cisco-APIC-Security-Configuration-Guide-411/b-Cisco-APIC-Security-Configuration-Guide-411_chapter_011.html

Deciding fact that no page states, now in the stem:
- `2c-tn-save-config-trigger`: the update of the resource `nxos_save_config` in every plan is given; "Actions do not affect resource state" used in the explanation. https://developer.hashicorp.com/terraform/language/invoke-actions
- `2c-tn-firewall-flow`: the form of the URL is given (no dependence on the default ports of NX-API). NXOS + index.md
- `2a-commit-timeout-lost-access`: the stem says that the semantic validation accepted the file. https://www.cisco.com/c/en/us/td/docs/switches/datacenter/nexus9000/sw/106x/config-guides/sys-mgmt/cisco-nexus-9000-series-nx-os-system-management-configuration-guide-release-106x/m_performing_configuration_replace_9x.html
- `2a-detect-unknown-vlan`, `2b-check-mode-play`: check mode support of `nxos_vlans` is given; its page doesn't mention it. ANS + collections/cisco/nxos/nxos_vlans_module.html
- `2b-acl-exact`: option d (`match: strict`) rested on a run; replaced with `diff_against: running`. ANS + collections/cisco/nxos/nxos_config_module.html
- `2d-tc-count-list-shift`: the replacement on a new `name` is given; the resource pages don't state it. ACI + resources/vrf.md
- `2d-tc-adopt-silently`: the effect of a create request on an existing DN is given. ACI + index.md
- `2d-tc-separate-relations`: the effect of an inline list is given; second reference changed. ACI + guides/migration.md
- `2d-ts-inline-and-separate`: the exhibit already shows the effect; warning of the guide added, second reference changed. ACI + guides/migration.md

Provider `ndfc`:
- `2d-tc-ndfc-deploy-once`, `2d-tc-ndfc-dependencies`, `2d-tc-dd-provider`: release 0.3.1 named (most recent in the registry). `always_execute` and the order of the resources confirmed. NDFC + resources/configuration_deploy.md, index.md; https://registry.terraform.io/v1/providers/CiscoDevNet/ndfc/versions

Facts corrected:
- `2a-nd-one-owner`: additional VLANs are reported only with strict configuration compliance, now in the stem and explained. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuration-compliance.html
- `2a-nd-compliance-claim`: "when it differs" became "when a change conflicts with the intent". Same page.

Sources only (plus one sentence for the first):
- `2d-ts-accounting-log`: 10.3(x) page replaced with the 10.6(x) page; "every management session" added. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/security/cisco-nexus-9000-series-nx-os-security-configuration-guide-release-106x/m-configuring-aaa.html
- `2b-loop-overridden`: the page on resource modules doesn't mention loops; replaced with ANS + playbook_guide/playbooks_loops.html
- `2c-tn-plan-map-entry-removed`, `2c-tn-requirements-for-terraform`: the `bridge_domain` page doesn't describe removed or undeclared entries; replaced with NXOS + guides/deletion_policy.md
- `2c-ac-module-defaults-group`: the `aci_bd` page doesn't mention the group `all`; replaced with https://github.com/CiscoDevNet/ansible-aci/blob/master/meta/runtime.yml

Reference titles completed with "— Ansible Community Documentation" (ANS pages): `2c-ac-contract-direction`, `2c-ac-create-only-if-missing`, `2c-ac-dd-requirement-module`, `2c-ac-httpapi-two-variables`, `2c-ac-legacy-vlan-flooding`, `2c-ac-order-present-requests`, `2c-ac-query-all-epgs`, `2c-ac-removed-segment-cleanup`, `2c-ac-rest-missing-method`, `2c-ac-rest-status-created`, `2c-ac-sent-minimal-diff`, `2c-ac-static-pool-tasks`, `2c-ac-subnet-scope-public-shared`, `2c-ac-vpc-binding-arguments` (and in `2c-ac-signature-no-login` and `2c-ac-module-defaults-group`).

## Doubts settled without a change

- `2a-continuous-not-instant`: the OpenGitOps glossary is already cited and accepted by the validation.
- `2a-replace-rendered-file`: complete file and sequence numbers confirmed by the Cisco page.
- `2c-ac-dcnm-policy-duplicates`: "even if an identical policy already exists", default yes, confirmed (`dcnm_policy` page).
- `2c-tn-bgp-asn-replacement`, `2c-tn-order-retain-handover`: confirmed by the "Deletion Policy" guide.
- `2c-tn-missing-device-argument`: first entry of `devices` if `url` is absent, confirmed by the index.
- `2d-ts-topsystem-rbac`: the index names tenant-scoped RBAC as a cause, with `apic_version` as the solution.
- `2d-tc-prevent-destroy-scope`: confirmed by the `lifecycle` page.
- `2d-tc-mso-deploy`: the page says that a destroy takes no action unless `undeploy_on_destroy` is true; the question doesn't use it.
- `2d-tc-static-path-vpc`: the `protpaths` form is confirmed by the example file of the provider.
- `2b-bgp-purged`, `2b-rescue-next-peer`: confirmed by their pages.
- QZ-dcnauto-21 to 27 report no error in the mock-exam questions; the point of QZ-dcnauto-24 on strict compliance led to the two Nexus Dashboard corrections.

## Not confirmed / left as is

- `2c-tn-selected-overrides-managed`: a plan can still list a skipped device (seen by Q-dcnauto-2c), while the guide says "skipped during plan and apply". The question asks only which switches receive the VRF.
- The `ndfc` index has no pre-release statement, and GitHub marks 0.3.1 as "Latest"; only 0.2.0 is described as a pre-release. The stems name the release and don't call it a pre-release. Recheck when a new release appears.
- `2c-ac-signature-no-login`: the 6.2(x) guide has the same section, but its HTML address was not found; the reference is the 4.1(x) guide.
- `2b-match-state-commands`, `2b-overridden-mgmt0`: the command lists come from runs of the module against a simulated switch (Q-dcnauto-2b). The documentation shows the same kinds of commands; the exhibits and options give the lists.
- `2d-tc-name-alias`: no page says in words that `name_alias` is updated in place. The attribute isn't part of the DN format of the VRF page.
- Similar questions kept because the decision or the objective differs: `2d-ts-two-owners` and `2d-ts-annotation-conflict`; `2c-tn-drift-without-resource`, `2d-tc-rest-managed` and `2d-ts-nxos-cli-no-drift`; `2c-ac-vpc-binding-arguments` and `2d-tc-static-path-vpc`.
- Pages of the other questions were not all reopened; the batch reports list them as read.

## Chapter to complete / correct

- `21-iac-gitops`, section `desired-actual-drift`, sentence "marks them In-Sync or Out-of-Sync": add that, by default, only a conflict with the intent is reported, and that additional configuration is reported and removed only with strict configuration compliance. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuration-compliance.html
- The other chapter points are in the Q-dcnauto-2* and QZ-dcnauto-2* reports.
