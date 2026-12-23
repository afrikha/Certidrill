# QZ-dcit-26-vic-firmware-upgrades — end-of-chapter quiz, DCIT chapter 26 (2026-12-23)

`content/dcit/quizzes/26-vic-firmware-upgrades.yaml`: 10 questions. Objectives: 2.4.1 (2), 2.4.2 (3), 2.5.1 (5). `npx tsx factory/check-quiz.ts dcit 26-vic-firmware-upgrades`: 0 problem, 0 warning. Types: 8 single, 1 multi, 1 ordering. Right answer = longest option in 1 of 8 `single` questions.

## Pages read

- www.cisco.com (WebFetch extracts): UCS Manager 6.0 Firmware Management guide (Guidelines and Prerequisites, Managing Firmware through Cisco UCS Manager, Troubleshoot Firmware); SEM faults reference 4.3; driver note 116349.
- Intersight help, rendered with Playwright: compliance with HCL, custom HCL, supported systems for Intersight Managed Mode, troubleshooting.

## Doubts

- Exhibits are summary tables written for the questions. The driver versions are examples, given with the listed versions in the exhibit.
- Question 10: the driver name `nfnic` isn't in note 116349, which lists `fnic`, `enic` and `nenic`. It comes from the chapter (note 225942, read by C-dcit-5, not read again here).
- Question 8: the faults reference gives an I/O module that doesn't work as a cause of an unreachable adapter. That four adapters of one chassis fail in the same minute is the evidence of the exhibit.
- Question 5: the rule on manual reboots is clear in the guide ("A manual reboot of the servers does not cause Cisco UCS to apply the firmware package"), with the exception of **On Next Boot**, which the stem excludes.
- 2.5.1 is tested on UCS Manager only. The Intersight upgrades are well covered by the `dcit-2c-upg-imm-*` questions.

## Chapter to complete / correct

- `26-vic-firmware-upgrades`, section `update-activate`. Row "Host firmware package changed, servers unchanged | The maintenance policy is **User Ack** ... | Acknowledge each server there". To complete: a manual reboot of the server doesn't apply the package, unless **On Next Boot** is selected. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Firmware-Mgmt/6-0/b_UCSM_GUI_Firmware_Management_Guide_6_0/b_UCSM_GUI_Firmware_Management_Guide_chapter_011.html
- `26-vic-firmware-upgrades`, section `update-activate`. Row "**Activate-Status: Pending Next Boot** ... | Reboot the server in its maintenance window". To complete: on a server without a service profile, UCS Manager doesn't activate the firmware until the server is associated, or is rebooted by hand. Same source.
- `26-vic-firmware-upgrades`, section `driver-hcl`. Sentence: "A driver *newer* than the recommended one also gives **Not Listed**." The source is the custom HCL page, not the status page that the section cites. Source: https://intersight.com/help/saas/configure/custom_hcl

## Access

No refusal, no page instruction addressed to an AI noticed. No git command, no sub-agent.

**Rule slip** ("a www.cisco.com fetch is the only call of its message"): two www.cisco.com fetches (Guidelines and Prerequisites; Managing Firmware, first part) were sent in the same message as a local shell command; for the second one, this command also rendered an intersight.com page. The other fetches were alone. No refusal followed.
