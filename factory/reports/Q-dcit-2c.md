# Q-dcit-2c — QUESTIONS, DCIT (300-615 v1.2), domain compute, English only (2026-12-23)

57 questions in `content/dcit/questions/compute/`, prefix `dcit-2c-`. `CERT=dcit npx tsx factory/validate.ts --prefix dcit-2c-`: 0 problem.

| | Count |
|---|---|
| Objectives | 2.4.1: 11; 2.4.2: 9; 2.4.3: 9; 2.4.4: 9; 2.5.1: 19 |
| Types | single 41, multi 10, dragdrop 4, ordering 2 |
| Difficulty | easy 14, medium 29, hard 14 |
| Questions with an exhibit | 28 |
| Correct answer = longest option (single, ties included) | 7 of 41 |
| Position of the correct answer (single) | a 11, b 10, c 10, d 10 |

## Pages read

- www.cisco.com (WebFetch, extracts): UCS Manager faults 4.3 (SEM faults); UCS Manager 6.0 firmware guide (overview, prerequisites, managing firmware, troubleshoot firmware) and its CLI edition; UCS troubleshooting guide (I/O modules, firmware); cross-version support; driver note 116349; Intersight Alarms Reference Guide (chassis, fabric interconnect and server alarms).
- intersight.com (rendered with Playwright, needs JavaScript): troubleshooting, HCL, supported systems (IMM), IMM configuration guide, domain policies, server policies, configure servers, operate servers / chassis / fabric interconnects.

**Rule slip**: one www.cisco.com fetch (driver note 116349) was sent in the same message as a local grep. All the others were alone in their message. No page refused access. No git command, no sub-agent.

**Instructions in tool results**: no page read addressed an instruction to an AI. The output of the search tool ends with a reminder to list the sources in the answer; it was not followed, because the task asks for one line.

## Doubts

1. **Built exhibits.** Tables such as "Checks on I/O module 2", "HCL tab" or "Domain at 22:30" are summaries of findings, not screens. The commands of `upg-flogi-missing-before-primary` and `drv-sles-rpm-version` are those of the Cisco pages; in the first one, the count of FC logins is changed. In `drv-linux-running-vs-disk`, the version numbers are invented.
2. **HCL display** (`hcl-evaluation-order`): the page gives the order of the evaluation, but not the text shown for a step that isn't evaluated. The exhibit says "No result".
3. **Error of the IOM 2408** (`iom-2408-device-connector`): the cause given by Cisco ("due to the same firmware version of the Fabric Interconnects and IOM firmware") is unclear. The question uses only the documented solution, the upgrade of the infrastructure bundle.
4. **Secure FPGA** (`fi-secure-fpga-alarm`): the alarm guide limits the first alarm to the 6400 Series after release 4.1(3). The question uses a 6454.
5. **Troubleshooting guide for I/O modules** (`iom-green-led-not-recognized`, `iom-link-pinning-odd-slots`): the guide is old and has no newer edition. The pinning rule is given in the stem.
6. **Outdated blade** (`upg-imm-rma-blade`): the name of the alarm isn't on the page, so the stem describes it.
7. **UCSM Managed Mode upgrade without I/O module** (`upg-umm-evacuation-no-iom`): the page gives the requirement, not the error message. The stem says only that the upgrade doesn't succeed.
8. **Order of the migration** (`fi-order-migration-replace`): the port policy could be created earlier. The stem says that the change plan prepares the policies after the new unit is in the cluster.

Points avoided: 6652 with 100G IFMs, I/O modules 2204/2208/2304 with UCS Manager 6.0, reacknowledgment with too few links, default value of Firmware Auto Sync Server, cables of four-port VIC adapters, exact error text of a direct activation blocked by a host firmware package.

## Overlaps to know

- `dcit-2a-` arrived during the work. Five drafts were replaced: Reset Peer IO Module, new cables in IMM, InvalidConnections, EquipmentFruReplaced (same decisions in `dcit-2a-`), and evacuation left on (`dcit-2b-path-evacuation-left-on`).
- To compare in the correction pass: `dcit-2c-iom-inaccessible-after-upgrade` and `dcit-2a-ch-iom-auto-upgrade` (both answers are to wait, for different faults).
- DCCOR (`dccor-2d-`) tests the normal procedures. This batch starts from failures and states.

## Chapter to complete / correct

- `26-vic-firmware-upgrades`, section `auto-install-failures`. Sentence: "Auto Install does not proceed | Fault on the bootflash partition | More than 80 percent used: free space". Add: above 70 percent, faults are raised but Auto Install proceeds; above 80 percent, it doesn't proceed. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Firmware-Mgmt/6-0/b_UCSM_GUI_Firmware_Management_Guide_6_0/m-guidelines-and-prerequisites.html
- `26-vic-firmware-upgrades`, same section. Not in the chapter: a validation error (for example deprecated hardware) makes the installation fail and roll back; solve it, then start again with **Force**. The Firmware Installer field shows only the infrastructure; the servers are followed on their FSM tabs. **Firmware Auto Sync Server** needs firmware in the default host firmware package and can't be used on servers of a server pool. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Firmware-Mgmt/6-0/b_UCSM_GUI_Firmware_Management_Guide_6_0/b_UCSM_GUI_Firmware_Management_Guide_chapter_011.html
- `26-vic-firmware-upgrades`, same section. Sentence: "Boot a kickstart image from bootflash or TFTP, then load the system image". Add the difference: with working images on the bootflash, no `init system`; without one, TFTP boot, then `init system`, which reformats the unit. Add the three actions to avoid with unresponsive fabric interconnects: pmon stop/start, reboot, failover. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Firmware-Mgmt/6-0/b_UCSM_GUI_Firmware_Management_Guide_6_0/b_UCSM_GUI_Firmware_Management_Guide_chapter_0101.html
- `26-vic-firmware-upgrades`, section `vic-faults`, table of faults. Missing: F0304 (deployed virtual interfaces exceed the VIF resources of the adapter) and F0625 (network-facing link on a port that doesn't belong to the earlier peer; reacknowledge the server if the cabling is correct). Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/Reference-Docs/Faults-Error-Msgs/4-3/b_cisco_ucs_faults_and_error_messages_reference-4-3/m_sem-faults_4-3.html
- `26-vic-firmware-upgrades`, section `driver-hcl`, table of statuses. Missing: **Not Found** (old patch of a release train without HCL history). Source: https://intersight.com/help/saas/resources/compliance_with_hcl
- `26-vic-firmware-upgrades`, same section, table of commands. Missing: on SLES, the version of the RPM isn't the version of the enic driver. Source: https://www.cisco.com/c/en/us/support/docs/servers-unified-computing/ucs-manager/116349-technote-product-00.html
- `26-vic-firmware-upgrades`, section `imm-upgrades`. Missing: no cluster upgrade when only one fabric interconnect is operational (https://intersight.com/help/saas/operate/fabric_interconnects); several servers in one action only with the same model and management mode, and upgrade of a replaced blade from the chassis inventory (https://intersight.com/help/saas/resources/Cisco_Intersight_Managed_Mode_Configuration); downgrade blocked by UVF-to-VLAN mappings (https://intersight.com/help/saas/configure/servers).
- `22-chassis-power-iom-fi`, I/O module and fabric interconnect sections. Check that these points are there, and add those that are missing: **Replace Fabric Interconnect** workflow (new port policy selected but not deployed, profiles of servers with 2-port adapters deployed by hand), a chassis profile isn't deployed with two IFM models, steps after swapped I/O modules (https://intersight.com/help/saas/resources/Cisco_Intersight_Managed_Mode_Configuration); breakout ports of a 6454 discover only direct-attached C-Series servers (https://intersight.com/help/saas/resources/domain_policies); alarm EquipmentIoCardLowMemory (https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/IMM_Alarms_Guide/b_cisco_intersight_alarms_reference_guide/m_intersight_chassis_fex_alarms.html).
