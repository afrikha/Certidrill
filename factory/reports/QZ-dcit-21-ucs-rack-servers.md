# QZ-dcit-21-ucs-rack-servers (2026-12-23)

`content/dcit/quizzes/21-ucs-rack-servers.yaml`: 10 questions, objective 2.1.1. `check-quiz.ts dcit 21-ucs-rack-servers`: 0 problem, 0 warning.

- Types: 6 single, 2 multi, 1 dragdrop, 1 ordering. Positions 6 to 10: single, multi, dragdrop, ordering, single.
- Right answers of the `single` questions: b, d, a, c, b, d. The right answer is the longest option in 2 of 6.
- Decisions: tool of a server managed by UCS Manager, dark DIMM LED on a running server, NIC mode against the cabled port, effects of Decommission Only, port policy saved but not deployed, IP blocking against IP filtering, comparison of three servers before discovery, next step for five tickets, integration of a standalone server, NIC redundancy with a port channel.

## Sources read on 2026-12-23

- www.cisco.com, with WebFetch (extracts, not full text), one fetch per message, with the slip below: UCS Manager CLI infrastructure guide 4.3 (rack server chapter), C-Series direct connect 4.3, Cisco IMC GUI guide 6.0 network settings (two reads), C240 M7 service guide (two reads, whole page), C-Series IMC faults reference.
- intersight.com/help, with Playwright: servers, troubleshooting, domain policies, chassis policies, Intersight Managed Mode configuration guide, supported systems.
- **Rule slip, twice:** the second read of the C240 M7 service guide and the read of the IMC faults reference were each sent in the same message as a local command. No effect on the facts.
- No page refused access, and no text read contained an instruction addressed to an AI. No git command, no sub-agent.

## Doubts

- Exhibits are summary tables with fictional values, not screens of the product.
- Question 6: the guide says "user" for the lockout of IP blocking and "IP addresses" for the ban. The question treats the station as locked out; the stem gives the symptom, and the exhibit the values.
- Question 7: "SFP types on one uplink" follows the sentence "Do not mix SFP types on an uplink". The guide doesn't describe the symptom; chapter 21 gives **Discovery Failed**.
- Question 8, target 3: the service guide says that the header forces a boot from the alternate image, without a list of symptoms. The symptom is the one of chapter 21.
- Question 9: the order "update, then factory defaults" is the order of chapter 21, and the stem fixes it ("with the settings as the last point"). The direct connect page gives the cables, the power and the start of the discovery, but not the update with the Host Upgrade Utility.
- Not used: four-port VIC cabling as a cause (doubt 8 of C-dcit-3; question 7 shows ports 1 and 3 on all servers), F0743 as a consequence of F0883, prompt of the RAID controller about a foreign configuration (source of 2016).

## Chapter to complete / correct

- `21-ucs-rack-servers`, section `imc-access`, row "Unstable access in active-active redundancy ... | Remove the port channel": add the other fix, active-standby redundancy, with which a port channel is allowed ("A port-channel can be configured when using active-standby."). Question 10 uses it. https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/sw/gui/config/guide/6_0/b-cisco-ucs-c-series-imc-gui-configuration-guide-m7-and-later-rack-servers-release-6-0/m-configuring-network-related-settings.html
- `21-ucs-rack-servers`, same section, row "IP filtering is enabled": add IP blocking (lockout after failed logins, for the penalty time of 300 to 900 seconds), the cause of an access that comes back alone. Question 6 uses it, with the values in the exhibit. Same source.
- `21-ucs-rack-servers`, section `after-discovery`, row "Management controller of the server does not respond | Reset the CIMC | –": the dash is wrong for Intersight Managed Mode. The server actions include **Reboot Management Controller** ("Reboots the Cisco IMC"). https://intersight.com/help/saas/operate/servers
- `21-ucs-rack-servers`, same section, "Re-acknowledge or rediscover before you decommission": say that a re-acknowledgement in UCS Manager is disruptive too (the direct connect page says that the server reboots, in the migration procedure). https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c-series_integration/ucsm4-3/b_c-series-integration_ucsm4-3/m_lbmr1_directconnect.html
- No mock-exam question of 2.1.1 was found wrong.
