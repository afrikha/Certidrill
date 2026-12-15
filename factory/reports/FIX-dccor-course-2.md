# FIX-dccor-course, part 2: chapters 21–27 and 31–34, quizzes 21–27 and 31–34

Date: 2026-12-15. Scope: `content/dccor/course/chapters/21-*` to `27-*` and `31-*` to `34-*` and the quizzes with the same numbers. All sources were read with WebFetch on www.cisco.com, because curl gets "Access Denied" from cisco.com in this environment. No quiz or bank file was changed: every quiz answer that was unconfirmed or rested on a point the chapter did not teach is now confirmed and taught by its chapter. No bank question is made wrong by these chapter fixes. `factory/profiles/dccor.md` needed no change.

Checks:
- `npx tsx factory/check-quiz.ts dccor <quiz>`: 0 problem(s), 0 warning(s) for each of the 11 quizzes.
- `npx tsx factory/check-cert.ts dccor <11 chapters>`: course problems (your chapters) 0, all chapters 0.
- `npm run -s content:validate -- --cert dccor --course --chapters <11 chapters>`: 1103 files, 0 problem(s), 0 warning(s); course 30 chapters, 62/62 objectives, 0 problems; quizzes 29 files, 0 problem(s), 0 warning(s).

## Changed files

- `content/dccor/course/chapters/21-ucs-rack-servers.en.md`:
  - Dual-wire is a per-model option. The 4.3 integration guide marks C220/C240 M7 and all M8 servers "No" for dual-wire; C220/C240 M5 and M6 are "Yes". Added in the body and in the key points.
  - UCSX-S9108-100G (X-Series Direct) "does not support Fabric Extender, Rack servers, or adding additional chassis" in IMM. Added in the body and in the key points.
  - Shared OCP Extended accepts only active-active redundancy.
  - Sources: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c-series_integration/ucsm4-3/b_c-series-integration_ucsm4-3/m_lbmr1_c_integ_overview-4-3.html ; https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/b_Intersight_Managed_Mode_Configuration_Guide/m_review_about_imm.html (August 22, 2025) ; https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/hw/C220M7/install/b-c220-m7-installation-guide/m-installing.html
- `content/dccor/course/chapters/22-ucs-manager-setup-infrastructure.en.md`:
  - X9508 support is now "release 4.3(2)": the 4.3 release notes list it as new hardware in 4.3(2b), while the Infrastructure guide says 4.3(2a).
  - The second-FI prompt "Peer Fabric interconnect Mgmt0 IPv4 Address" is explained with the guide's step text: the mgmt0 address of the subordinate FI.
  - Primary and subordinate are management roles: both FIs carry traffic ("traffic load distribution across both Fabric Interconnects").
  - Unified ports: 6454/64108 first 16 ports, slider left to right; X-Series Direct ports 1–2. The 6536 range is presented as contradictory in the UCS Manager 6.0 guide (33–36 vs "first 16 ports"; the IMM port policy page gives 33–36). No answer depends on it.
  - Sources: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/release/notes/b_release-notes-ucsm-4_3.html ; https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Getting-Started/6-0/b-cisco-ucs-manager-getting-started-guide-release-6_0/m-initial-configuration.html ; https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Infrastructure-Mgmt/6-0/b_UCSM_GUI_Infrastructure_Management_Guide_6_0/b_UCSM_GUI_Infrastructure_Management_Guide_chapter_010.html ; https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/6-0/b_UCSM_Network_Mgmt_Guide_6_0/b_UCSM_Network_Mgmt_Guide_chapter_0100.html
- `content/dccor/course/chapters/23-ucs-network-management.en.md`:
  - The QoS-fallback trap is reworded (QZ-dccor-23). A deleted QoS policy goes to Best Effort. For a disabled class, the trap gives Best Effort in most cases and says the GUI and CLI guides word the CoS 0 exception differently. The key point is aligned.
  - MAC Registration Mode: corrected field name. The default (native VLAN only) is kept. The trunking-driver recommendation now notes the GUI/CLI difference (promiscuous or not).
  - Default vNIC behavior: "HW Inherit is used" when no policy is specified (Q-dccor-2b remark).
  - Host control: `set host-cos-control {full | none}`, which has no effect on vHBAs.
  - Lead now says "DCCOR objective 2.2.3" instead of the blueprint lettering. Leads of chapters 24 and 25 were changed the same way.
  - Confirmed without change: LACP timers, VLAN port counts (16,000 / 108,000), 200 VLAN groups, reserved VLANs, and the Ethernet switching-mode reboot sequence.
  - Sources: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/4-3/b_UCSM_Network_Mgmt_Guide_4_3/b_UCSM_Network_Mgmt_Guide_chapter_01000.html ; https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/CLI-User-Guides/Network-Mgmt/4-3/b_cli_ucsm_network_management_guide_4_3/b_CLI_UCSM_Network_Management_Guide_chapter_01000.html ; https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/4-3/b_UCSM_Network_Mgmt_Guide_4_3/b_UCSM_Network_Mgmt_Guide_chapter_01010.html ; https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/4-3/b_UCSM_Network_Mgmt_Guide_4_3/b_UCSM_Network_Mgmt_Guide_chapter_0110.html ; https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/4-3/b_UCSM_Network_Mgmt_Guide_4_3/b_UCSM_Network_Mgmt_Guide_chapter_011.html
- `content/dccor/course/chapters/24-ucs-storage-management.en.md`:
  - `clear-unmanaged-fc-zones-all` is the form of the CLI guide's procedure steps and examples; the prose form is mentioned.
  - Lead updated.
  - Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/CLI-User-Guides/Storage-Mgmt/4-3/b_cli_ucsm_storage_management_guide_4_3/m_cli_fc_zoning.html
- `content/dccor/course/chapters/25-ucs-server-management.en.md`:
  - Changing the UUID suffix pool of an updating template does not change existing UUIDs. Added the Reset UUID action, its three conditions, and Reset MAC Address / Reset WWPN. Quiz 25 Q10 now rests on the chapter.
  - Editing a named boot policy reaches profiles created from an initial template too (Reboot on Boot Order Change acts on every server that uses the policy). This is for quiz 25 Q9.
  - On Next Boot applies only if a host OS reboot goes through BIOS POST; ESXi Quick Boot does not (QZ-dccor-27 doubt 3).
  - The LVM boot trap no longer asserts an undocumented fix. Cisco's tip names the cause only, and the "Other devices must not have bootable images" note belongs to the Any LUN option.
  - X9508 release is now 4.3(2). Lead updated.
  - Sources: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Server-Mgmt/4-3/b_cisco_ucs_manager_server_mgmt_guide_4_3/m_service_profile_configuraiton.html ; https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Server-Mgmt/4-3/b_cisco_ucs_manager_server_mgmt_guide_4_3/m_server_boot_configuration.html ; https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Admin-Management/4-3/b_cisco_ucs_admin_mgmt_guide_4-3/m_gui_deferred_deployments_of_service_profile_updates.html ; https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Server-Mgmt/4-3/b_cisco_ucs_manager_server_mgmt_guide_4_3/m_server_pools_configuration.html
- `content/dccor/course/chapters/26-ucs-x-intersight-managed-mode.en.md`:
  - The lead now names the August 2025 IMM guide chapters as a source and warns that Intersight menu labels change.
  - X-Series Direct: the data-sheet growth to 20 nodes is set against the IMM restriction (no rack servers, FEXes or additional chassis in IMM). Key point aligned.
  - UCS Manager X-Series support is now 4.3(2).
  - Mode choice: initial setup; the Quick Start Guide says "only through the console".
  - Unified ports: the reboot after moving the slider is attributed to the Quick Start Guide (firmware 4.1(3c)+). Added the IMM port policy FC ranges (6454/64108 1–16, 6536 33–36, 9108 1–2).
  - Domain size (20 chassis and 160 servers) is now attributed to the IMM guide.
  - Confirmed without change: System QoS required, VSAN IDs per fabric, claim roles, Virtual Media and Local User policies, two licence tiers (At-a-Glance, updated 2026-11-09).
  - Sources: https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/b_Intersight_Managed_Mode_Configuration_Guide/m_review_about_imm.html ; https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/b_Intersight_Managed_Mode_Configuration_Guide/m_switch_policies.html ; https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/b_Intersight_Managed_Mode_Configuration_Guide/m_domain_profiles.html ; https://www.cisco.com/c/en/us/products/collateral/servers-unified-computing/ucs-x-series-modular-system/ucs-x-series-quick-start-guide.html ; https://www.cisco.com/c/en/us/products/collateral/computing/hybrid-cloud-operations/intersight-licensing-aag.html
- `content/dccor/course/chapters/27-ucs-firmware-backup-monitoring.en.md`:
  - Auto Install order: infrastructure before server "to bring all components to the same package version". The stages are independent; the claim "never run at the same time" was removed.
  - On Next Boot works with User Ack or Timer Automatic, under the BIOS POST condition.
  - Preserve Identities: what it keeps for all, system and logical configuration backups, per the 6.0 guide.
  - Traffic monitoring: 16 stored sessions are kept. The active-session count is presented as worded differently by the GUI and CLI guides. The FC destination keeps only the 6400/6500/6600 rule.
  - Read-only vs Allow Control access modes are defined (quiz 27 Q10).
  - Sources: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Admin-Management/6-0/b_cisco_ucs_admin_mgmt_guide_6_0/m-backup-and-restore.html ; https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/System-Monitoring/6-0/b-ucsm-gui-system-monitoring-guide-6-0/m_traffic_monitoring.html ; https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Admin-Management/6-0/b_cisco_ucs_admin_mgmt_guide_6_0/m-cisco-intersight-management.html ; https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Admin-Management/4-3/b_cisco_ucs_admin_mgmt_guide_4-3/m_gui_deferred_deployments_of_service_profile_updates.html
- `content/dccor/course/chapters/31-fc-fabric-vsan-port-channels.en.md`:
  - Port-channel default mode: Active is no longer stated as the default. The chapter says the 9.x guide claims Active from 8.4(1) while its steps and examples still show On, and advises setting the mode explicitly (table, prose, key point).
  - Static domain ID restart: the guide's two wordings are given, with advice to plan a disruptive restart. Priority applies after either restart type.
  - Load balancing is a per-VSAN attribute: `vsan 20 loadbalancing src-dst-id` (quiz 31 Q6).
  - `show port-channel consistency` now "displays the consistency status".
  - Sources: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/system-management/cisco-mds-9000-nx-os-system-management-configuration-guide-9x/configuring_domain_parameters.html ; https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/configuring_and_managing_vsans.html
- `content/dccor/course/chapters/32-fc-zoning-device-alias-npv.en.md`:
  - The `show npv status` exhibit now follows the page layout exactly (blank lines, `====` separators, indentation).
  - NPIV default: no longer stated as a fact. The chapter quotes both wordings and says to enable `feature npiv` explicitly.
  - Added isolation recovery: `zoneset import interface ... vsan`, `zoneset export vsan`, manual fix, and "from a single switch".
  - Added `zone copy active-zoneset full-zoneset vsan` after a merge, with the fcalias warning (quiz 32 Q10 now taught).
  - Zone lock release: `no zone commit vsan` on the locking switch first, then `clear zone lock vsan` on remote switches. `clear device-alias session` works from any switch and discards pending changes (quiz 32 Q7).
  - Sources: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/interfaces/cisco-mds-9000-nx-os-interfaces-configuration-guide-9x/configuring_npv.html ; https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/configuring_and_managing_zones.html ; https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/fabric/cisco-mds-9000-nx-os-fabric-configuration-guide-9x/distributing_device_alias_services.html
- `content/dccor/course/chapters/34-mds-updates-monitoring.en.md`:
  - EPLD install command forms: no command is taught as the only form. The chapter shows only the `show version` commands and describes the two install forms and spelling variants in prose.
  - `show incompatibility system` is used, as in the procedure steps; the `-all` form is mentioned.
  - SPAN: added the three-sessions-per-Tx-port limit and the shared-source rule (one ingress, one egress). The SD port VSAN and speed claims are softened. Added `show monitor session all` replacing `show span session` on 9700.
  - RSPAN/ST ports apply to fabric switches only; on the MDS 9700, RSPAN is replaced by Remote Monitor.
  - SAN Insights: the 7-day training is kept; the "retrained every 14 days" claim is replaced by the page's inconsistent wording. Added one query type per switch and the ISL query only on storage-edge switches.
  - NX-API/SNMP polling (with automatic NX-API enablement) moved to the Congestion Analysis row, where the ND page places it.
  - Sources: https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/configuration/system-management/cisco-mds-9000-nx-os-system-management-configuration-guide-9x/monitoring_network_traffic_using_span.html ; https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/san-insights.html ; https://www.cisco.com/c/en/us/td/docs/dcn/nd/4x/articles-431/understanding-fabric-overview-for-san-fabrics.html ; https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/release-notes/epld/cisco-mds-9000-series-epld-release-notes-945a.html (cited by the chapter and the quiz, not refetched)

Not changed:
- Chapter 33: the iSCSI boot facts (SLP/iSNS discovery not supported, IPv6 from 6.0(1b) on M6 in UEFI, same IQN on both boot vNICs, iBFT) were checked on https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/CLI-User-Guides/Server-Mgmt/6-0/b_cisco_ucs_manager_server_mgmt_cli_guide_6_0/m_cli_configuring_server_boot.html and were correct.
- Quizzes 21–27 and 31–34: no question needed a change.

## Not confirmed / left as is

- The 6536 unified port range, MDS port-channel and NPIV defaults, static domain ID restart, EPLD command forms, UCS Manager 6.0 SPAN session counts and FC destination, SAN Insights recalibration, and the QoS disabled-class fallback are now presented as Cisco contradictions in the chapters. No quiz answer depends on them.
- Chapter 25 still writes the UUID prefix "Derived" as created by the system. The guide's own field text says "The system creates the suffix", a Cisco wording slip; no answer depends on it.
- Chapter 23 keeps the vNIC template MTU field (1500–9000). The CLI QoS chapter says the vNIC MTU is set through the adapter policy. Quiz 23 Q8 gives the MTU in its stem, so no answer depends on where it is set.
- Chapter 24's "no failover option" for vHBA templates rests on the absence of the field (QZ-24 confirmed that the field is absent from the template page).
- Chapter 26's Intersight menu paths and onboarding steps come from the 2023 Quick Start Guide (claim path, roles and System QoS were re-read). The Help Center is still unreadable, and the lead now warns that labels change.
- Chapter 27's Essentials/Advantage table is kept. The Licensing At-a-Glance (2026-11-09) names "two primary tiers". The Premier tier that QZ-dccor-27 saw on the data sheet was not re-read.
- Chapter 31's FSPF routing by domain and the PLOGI/PRLI target sequence are general Fibre Channel knowledge with no T11 host on the accepted list (unchanged, as C-dccor-5 reported).
- Quiz 27 overlap with the bank (Q6, Q7, Q9, Q10 combine facts that bank questions test separately). Left for review, as QZ-dccor-27 asked; the decisions differ.
