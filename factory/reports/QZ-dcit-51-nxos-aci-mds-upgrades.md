# QZ-dcit-51-nxos-aci-mds-upgrades — end-of-chapter quiz, DCIT chapter 51 (2026-12-23)

`content/dcit/quizzes/51-nxos-aci-mds-upgrades.yaml`: 10 questions, objective 5.1.1. `npx tsx factory/check-quiz.ts dcit 51-nxos-aci-mds-upgrades`: 0 problem, 0 warning. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Right answer = longest option in 1 of 7 `single` questions, plus question 10, whose options have equal lengths.

## Pages read (WebFetch extracts, not full pages)

- NX-OS 10.6(x): upgrade guidelines; "Upgrade the NX-OS software"; troubleshooting guide, installations, upgrades and reboots; FPGA/EPLD release notes 10.6(4)M.
- MDS 9.x upgrade guide. ACI installation and upgrade guide: pre-upgrade checklists, general failure considerations, troubleshoot upgrade resume, common reasons for download failure.

**Rule slip**: one www.cisco.com fetch (second reading of the NX-OS troubleshooting chapter) was sent in the same message as a local `ls`. All the others were alone. No refusal, no git command, no sub-agent, no page instruction addressed to an AI in the extracts.

## Doubts

1. Question 7: the page describes the general case (the refused configuration can be deployed first after a reload, and a working one can break). The names, the date and the unused L3Out are mine. The exhibit keeps the field names of the example of the page.
2. Question 8: the page says that the EPG can be deployed on the port when the link flaps, that the APIC then can't rejoin, and that the EPG must be removed. "The upgrade of APIC3 continues by itself" is given in the stem.
3. Question 9: "three minutes" is an invented value above the 80 seconds of the guide. The guide links raised logging levels, a longer interruption and a disruptive upgrade.
4. Question 1: the exhibit shows two lines of the example of the troubleshooting guide, without its last line, which gives the answer.

## Chapter to complete / correct

Base: MDS = https://www.cisco.com/c/en/us/td/docs/dcn/mds9000/sw/9x/upgrade/cisco-mds-9000-software-upgrade-downgrade-guide-9x/upgrading-mds-nxos-release-9x.html

- Section `mds-upgrade`. Row "Routes over the ISL are lost during the upgrade | FSPF timers were changed": one extract of the guide says that the upgrade is blocked when the FSPF timers don't have their default values. Read the sentence on the page and correct the symptom if needed. No quiz question depends on it. Source: MDS.
- Section `mds-upgrade`. Row "New release, old BIOS on a 32G fabric switch": the guide says that the way to activate a BIOS update changed with 9.4(5): by default, it is installed but not loaded before a disruptive reload. Add the release. Source: MDS.
- Section `mds-upgrade`. Not in the chapter: ISSUs may run at the same time on switches connected by Fibre Channel ISLs (question 10 explains it). Source: MDS.
- Section `aci-apic-upgrade`. Not in the chapter: F0467 with `port-configured-as-l2` or `port-configured-as-l3`, and two external EPG subnets with `prefix-entry-already-in-use`. The refused configuration can be deployed first after the reload, and the working one breaks (question 7 explains the first case). Source: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/apic-installation-aci-upgrade-downgrade/Cisco-APIC-Installation-ACI-Upgrade-Downgrade-Guide/m-pre-upgrade-checklists.html
- Section `nxos-upgrade`. Row "The installer ends with an error": add a wrong image path, a power cut, and a second installation less than 10 seconds after another one. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/troubleshooting/cisco-nexus-9000-series-nx-os-troubleshooting-guide-106x/m-troubleshooting-installations-upgrades-and-reboots.html

No error was found in the mock-exam questions of this objective.
