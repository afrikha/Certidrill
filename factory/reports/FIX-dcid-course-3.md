# FIX-dcid-course-3: correction pass, chapters 31 to 35 and 41 to 47, and their quizzes (2026-12-23)

12 chapters changed. The 12 quizzes were reread and none changed: no wrong answer found, and no correction makes one wrong. No bank question changed.
Checks: `check-cert.ts dcid` 0 problem; `check-quiz.ts dcid` 31 files, 0 problem, 0 warning; `content:validate -- --cert dcid` 0 problem, 0 warning. Length without table pipes: 2,210 words at most (chapter 44).

`FIX-dcid-bank-automation.md` didn't exist when chapters 41 to 47 were edited. It arrived before the end: its four chapter remarks (42, 44, 45, 47) are applied.

## Changed chapters

- `31-iscsi-design`
  - Portal, and login redirected by a virtual portal. https://www.rfc-editor.org/rfc/rfc7143
  - Path policies. https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/9-0/vsphere-storage/understanding-multipathing-and-failover-in-the-esxi-environment/vmware-psps.html
  - Port binding with one subnet per fabric: the two sources disagree, and the chapter says so. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_m7_vmware_8_ufs_fc.html and https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/9-0/vsphere-storage/configuring-iscsi-and-iser-adapters-and-storage-with-esxi/setting-up-network-for-iscsi-and-iser-with-esxi/multiple-network-adapters-in-iscsi-or-iser-configuration.html
  - Crossed array ports on the vPC pair, routing between VLANs; unsupported value of eight sessions removed. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/ucs_flashstack_vsi_m5_multipod.html
- `32-storage-qos`
  - Order of the weights, rate limit as a percentage, zone QoS against policy map. https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/qos/cisco-mds-9000-nx-os-qos-configuration-guide-9x/configuring_qos.html and https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/configuring_and_managing_zones.html
  - Priorities and the slow virtual link. https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/congestion_avoidance_isolation.html
  - Queuing policy and trust on Nexus 9000. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/m-configuring-queuing-and-scheduling.html and https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/qos/cisco-nexus-9000-series-nx-os-quality-of-service-configuration-guide-106x/configuring-marking.html
  - UCS Fibre Channel class, disabled class, MTU. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/6-0/b_UCSM_Network_Mgmt_Guide_6_0/b_UCSM_Network_Mgmt_Guide_chapter_01000.html
- `33-fibre-channel-ports-isl`
  - Conditions of a trunk, VSANs at both ends, other vendors. https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_trunking.html
  - NPV limits. https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_npv.html
  - Port mode, in-order delivery. https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_interfaces.html and https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/configuring_fc_routing_services.html
- `34-san-oversubscription`: extended credits and receive credits; slow drain moves back to the array port; cost of the example. https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_interface_buffers.html
- `35-storage-deployment-options`
  - Shared Nexus pair with one SAN fabric on each switch. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flexpod_m7_imm_vmware_design.html
  - NFS over RDMA. https://www.rfc-editor.org/rfc/rfc8267.html
  - RoCEv2 limits of the VIC. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/VIC-Configuration-Guide/4-3/b-vic-configuration-guide-4-3/m_guidelines-and-limitations.html
  - No volume over two protocols, no NVMe-oF boot. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/UCS_CVDs/flashstack_m7_vmware_8_ufs_fc.html
  - Uplink example recomputed (saving of 86, then 70 ports).
- `41-intersight-rest-api`
  - Direct claim of a switch, change between the managed modes. https://intersight.com/help/saas/getting_started/claim_targets
  - LDAP, client address filter. https://intersight.com/help/saas/getting_started/supported_features_matrix
  - Assist services in the appliances. https://intersight.com/help/appliance/getting_started/overview
  - Emulator limits. https://intersight.com/help/saas/intersight_emulator/overview
  - Pages of 100 and 1,000 objects; webhook certificate; POST as an update. https://intersight.com/apidocs/introduction/query/ , https://intersight.com/apidocs/introduction/security/ , https://intersight.com/apidocs/introduction/methods/
  - Error options for configuration commands only, extra show commands ignored. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-nx-api-cli.html
- `42-model-driven-programmability`
  - Confirmed commit, end of the session and `persist`. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-netconf-agent.html
  - gNMI: 20 paths, calls per VRF, commit confirmed extension (was "An optional extension"), one active on-change agent. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-gnmi.html
  - Interval 0 for dial-out on change. https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/chapter-3.html
- `43-ansible-python-terraform`
  - `replaced`. https://docs.ansible.com/projects/ansible/latest/network/user_guide/network_resource_modules.html
  - Batches, `strategy: free`, failure percentage, `rescue`, execution environments. https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_strategies.html , https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_error_handling.html , https://docs.ansible.com/projects/ansible/latest/playbook_guide/playbooks_blocks.html , https://docs.ansible.com/projects/ansible/latest/getting_started_ee/introduction.html
  - Virtual environment; `python3` on NX-OS. https://docs.python.org/3/tutorial/venv.html , https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/programmability/cisco-nexus-9000-series-nx-os-programmability-guide-106x/m-n9k-python-api-101x.html
  - Exit code 1, saved plan, workspaces, remote state, `-refresh-only`. https://developer.hashicorp.com/terraform/cli/commands/plan , https://developer.hashicorp.com/terraform/tutorials/automation/automate-terraform , https://developer.hashicorp.com/terraform/cli/workspaces , https://developer.hashicorp.com/terraform/language/state/remote-state-data , https://developer.hashicorp.com/terraform/tutorials/state/resource-drift
- `44-service-profile-vnic-vhba-templates`
  - *On Next Boot*, ESXi Quick Boot, actions never deferred, edit inside a shared policy; frozen servers now need their own policies (table, option E, key points). https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Admin-Management/6-0/b_cisco_ucs_admin_mgmt_guide_6_0/m-deferred-deployments-of-service-profile-updates.html
  - LAN connectivity policy, native VLAN, binding of a vNIC. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/6-0/b_UCSM_Network_Mgmt_Guide_6_0/b_UCSM_Network_Mgmt_Guide_chapter_01010.html
  - SAN connectivity policy, binding of a vHBA, one VSAN. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/4-3/b_ucsm_gui_storage_management_guide_4_3/m_gui_storage-related_policies.html
  - Intersight overrides, *Out of Sync*, identifiers kept as a best effort. https://intersight.com/help/saas/resources/cisco_intersight_managed_mode_configuration and https://intersight.com/help/saas/configure/servers
- `45-global-local-policies`
  - Search order, effect of a different configuration. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-central/GUI-User-Guides/Operations/b_UCSC_Ops_Guide/b_UCSC_Ops_Guide_chapter_0111.html
  - Default resolution. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-central/GUI-User-Guides/Getting-Started/2-0/b_CiscoUCSCentral_Getting_Started_Guide-2-0/b_CiscoUCSCentral_Getting_Started_Guide-2-0_chapter_0100.html
  - Ungrouped domains, qualification policy. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-central/GUI-User-Guides/User-Guide/2-1/b_UCSC_User_gui-Guide_2-1/ucs-domainmanagement.html
  - Suspended state (was mixed with a lost UCS Central), two cleanup modes. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Server-Mgmt/4-3/b_cisco_ucs_manager_server_mgmt_guide_4_3/m_gui_registering_ucs_domains_with_ucsc_4_3.html
- `46-intersight-workflows`
  - Content of a serial loop, end of a parallel loop, *Enum* and regular expression, shared organization. https://intersight.com/help/saas/orchestration/workflow_designer
  - Versions. https://intersight.com/help/saas/orchestration/managing_workflows
  - Rollback that stops: now tied to its option. https://intersight.com/help/saas/orchestration/run_automation_workflows/workflow_rollbacK
- `47-nexus-dashboard-deployment`
  - Extra lines not reported by default; fabric types of strict compliance. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/configuration-compliance.html
  - Import: spines, equal values, ToR switches, order, overlay mode. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/editing-fabric-settings-data-center-vxlan.html
  - Refused rollback, effect of disabling change control. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/using-change-control-rollback.html
  - Pre-provisioning blocked by Fabric Designer, *Bulk swap*. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/working-with-fabric-designer.html
  - *Provision RMA*, dummy serial numbers. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/working-with-inventory-lan-ipfm.html
  - Name Classic LAN. https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/creating-lan-aci-fabrics-and-fabric-groups.html

## Pipeline notes on these chapters

- Port channel in place of iSCSI multipathing (31): no page settles it as a rule. The chapter compares what each one protects (links, or whole paths). No quiz question depends on it.
- SCSI and NVMe on one Fibre Channel fabric (35): settled, with its conditions in the chapter.
- Default resolution of UCS Central (45): settled and taught. Infrastructure and catalog firmware local, all the others global.
- The other DCID notes concern chapters 11 to 26 and 110 to 113.

## Not confirmed / left as is

- `44`, shared policy and initial template: the guide lists a change to a policy included in a profile among the changes to deploy. "Even with an initial template" is a deduction from that sentence. No question should depend on it.
- `42`: the gNMI page says that a new on-change subscription overwrites the existing one. It doesn't say what happens with two gNMI collectors.
- `46`: the help page gives the stop of a rollback once as an option and once without condition. It also says both that a shared workflow can be executed from other organizations and that the organization must match where it was created. The chapter follows the section on shared organizations.
- `47`: the overlay mode page was read in extracts; "before the import" is the safe reading.
- `32`: the congestion page contradicts itself on one virtual link between its text and its table. The UCS page gives two values for the vNIC MTU (9158 and 9000). Neither is taught.
- `45`: the limit of five levels of subgroups isn't on the page read today. Left as written by C-dcid-8.
- `43`: the danger of `deleted` without a list isn't on the pages read, so it isn't taught.
- Intersight Help Center, API documentation, Ansible, Terraform and most Python pages: read from text copies made the same day by earlier tasks, not reopened.
- WebFetch returns extracts, and long pages were read in part.

## Access

- **One rule slip**: the fetch of the Nexus 9000 queuing page went out in the same message as a local command (reading two bank questions). No effect on the facts. Every other www.cisco.com fetch was alone in its message.
- No refusal, no instruction addressed to an AI, no git command, no sub-agent. Private files only in the scratch folder.

## Priority for the human review

- `44`, frozen servers with their own policies (section on updating templates, option E).
- `31`, port binding: disagreement between FlashStack and the VMware documentation.
- `42`, one active on-change agent per switch, and the gNMI commit confirmed extension.
