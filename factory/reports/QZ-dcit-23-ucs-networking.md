# QZ-dcit-23-ucs-networking — end-of-chapter quiz, DCIT chapter 23 (2026-12-23)

`content/dcit/quizzes/23-ucs-networking.yaml`: 10 questions, objective 2.2.2. `npx tsx factory/check-quiz.ts dcit 23-ucs-networking`: 0 problem, 0 warning. Types: 7 single, 2 multi, 1 dragdrop. Right answer = longest option in 1 of 7 `single` questions (question 3 has four numbers of the same length).

## Pages read

- www.cisco.com (WebFetch extracts): UCS Manager 6.0 Network Management guide, chapters VLANs, MAC Pools, LAN Connectivity, Quality of Service, Network-Related Policies; SEM faults reference 4.3.
- Intersight help, rendered with Playwright: server policies, domain policies, servers (configure), troubleshooting.

## Doubts

- Exhibits are summary tables written for the questions, not captures.
- Question 6: the server policies page says that overridden parameters have the label **Overridden**, then that "in the case of override-enabled parameters, the changes applied in the template are not reflected in the derived vNIC". It doesn't say what happens to a parameter that is enabled for override but not overridden. The stem gives the rule: a parameter that isn't overridden follows the template.
- Reserved VLAN range: the Intersight domain policies page gives 3915 to 4042 and 4043 to 4047 in one place, and "3916–4095" for the default range in another. Question 3 uses only 3950 (reserved in both) against IDs below 3915.
- Question 9: the MAC Pools page describes the deletion of a pool, not of a single block.

## Chapter to complete / correct

- `23-ucs-networking`, section `vlans`. Row "The VLAN is not operational | F0833 ... | The ID is already used for a VSAN | Change one of the two IDs". To correct: the conflict is with the ID of the FCoE VLAN of the VSAN, not with the VSAN ID. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/Reference-Docs/Faults-Error-Msgs/4-3/b_cisco_ucs_faults_and_error_messages_reference-4-3/m_sem-faults_4-3.html
- `23-ucs-networking`, section `vlans`. Row "The VLAN can't be created | ID 3915 to 4047, 4094 or 4095". To complete: in IMM the start of the reserved range can be changed in the **Switch Control** policy, and the fabric interconnects reboot. Source: https://intersight.com/help/saas/resources/domain_policies
- `23-ucs-networking`, section `pools`. Row "Duplicate MAC addresses in the data center | ... | Give each domain its own block". To complete: the vNICs keep the old addresses until they are assigned to a different pool, or until the vNIC or the service profile is deleted. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/6-0/b_UCSM_Network_Mgmt_Guide_6_0/b_UCSM_Network_Mgmt_Guide_chapter_0111.html
- `23-ucs-networking`, section `templates`. Sentence: "**Inconsistent** in IMM means changed but not deployed." (key points). To complete: the reason can also be Not Activated (reboot missing) or Out of Sync (the endpoint was changed by hand). Source: https://intersight.com/help/saas/configure/servers

## Access

No refusal, no page instruction addressed to an AI noticed. No git command, no sub-agent.

**Rule slip** ("a www.cisco.com fetch is the only call of its message"): two www.cisco.com fetches (SEM faults reference, last part read; Quality of Service, second reading) were sent in the same message as a local shell command. The other fetches were alone. No refusal followed.
