# QZ-dcit-24-ucs-storage-boot — end-of-chapter quiz, DCIT chapter 24 (2026-12-23)

`content/dcit/quizzes/24-ucs-storage-boot.yaml`: 10 questions. Objectives: 2.2.3 (4), 2.2.4 (6). `npx tsx factory/check-quiz.ts dcit 24-ucs-storage-boot`: 0 problem, 0 warning. Types: 7 single, 2 multi, 1 dragdrop. Right answer = longest option in 1 of 7 `single` questions.

The corrections of `Q-dcit-2b.md` for this chapter were followed: no question depends on a sentence that they change.

## Pages read

- www.cisco.com (WebFetch extracts): notes 115764, 222553, 218130, 221638; UCS Manager 6.0 Storage guide (Named VSANs) and Server Management guide (Server Boot, Server Pools, Server-Related Policies); SEM faults reference 4.3.
- Intersight help, rendered with Playwright: server policies, IMM configuration guide, servers (configure).

## Doubts

- Exhibits are built from the layouts of the notes, with other values. The `lunlist` line under "Nameserver Query Response" (question 8) is shortened.
- Notes 222553 and 218130 give zoning **or** LUN masking as the cause of a target with `fc_id 0x000000` and an empty name server answer. The chapter names the zoning first. Question 6 therefore has no option about masking.
- Question 9: the Server-Related Policies page is too long for the reading tool, and the part about the qualification wasn't reached. The stem gives the rule (comparison at discovery, new discovery by a re-acknowledgement). The fault F0463 supports it: re-acknowledge the server if the policy changed.
- Question 4 and the restricted range: F0796 says 3840 to 4078, the 6.0 guide 3840 to 4079 in end-host mode. VSAN 3850 is in both.

## Chapter to complete / correct

- `24-ucs-storage-boot`, section `boot-policy`. Row "Boot mode | UEFI on M7 and later servers: legacy is not supported". The UCS Manager 6.0 guide says M7 and later, the Intersight page says "not supported on Cisco UCS M6 and later servers". Say which source applies to which mode. Sources: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Server-Mgmt/6-0/b_cisco_ucs_manager_server_mgmt_guide_6_0/m-server-boot.html and https://intersight.com/help/saas/resources/server_policies
- `24-ucs-storage-boot`, section `vhba-vsan`. Row "The VSAN is not operational (UCS Manager) | F0796 ...". To complete: UCS Manager moves such a VSAN and its vHBAs to the default VSAN; without trunking and SAN port channels, the VSANs 3840 to 4078 work again. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/6-0/b_ucsm_gui_storage_management_guide_6_0/m-named-vsans.html
- `24-ucs-storage-boot`, section `storage-target`. Row "FLOGI, empty name server answer, target `fc_id 0x000000` | Zone missing or not active, or target absent from the VSAN". To complete: the Cisco notes also ask to check the LUN masking and the initiator WWPNs on the array. Source: https://www.cisco.com/c/en/us/support/docs/servers-unified-computing/unified-computing-system/222553-configure-boot-from-san-in-ucs-manager.html

## Access

No refusal, no page instruction addressed to an AI noticed. No git command, no sub-agent.

**Rule slip** ("a www.cisco.com fetch is the only call of its message"): one www.cisco.com fetch (note 221638) was sent in the same message as a local shell command. The other fetches were alone. No refusal followed.
