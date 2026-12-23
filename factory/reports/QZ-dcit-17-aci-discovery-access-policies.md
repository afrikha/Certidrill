# QZ-dcit-17-aci-discovery-access-policies — end-of-chapter quiz, DCIT chapter 17 (2026-12-23)

`content/dcit/quizzes/17-aci-discovery-access-policies.yaml`: 10 questions (1.4.1: 6, 1.4.2: 4). `npx tsx factory/check-quiz.ts dcit 17-aci-discovery-access-policies`: 0 problem, 0 warning. Types: 7 single, 1 multi, 1 dragdrop, 1 ordering. Right answer = longest option in 1 of 7 `single` questions.

## Pages read (WebFetch extracts, each www.cisco.com fetch alone in its message)

- Notes 218031 (initial discovery), 218029 (access policies), 220876 (F0467).
- APIC upgrade guide, pre-upgrade checklists (F0467 `port-configured-for-apic`, F0454, overlapping pools).
- APIC Getting Started Guide 6.2(x), switch discovery.

## Doubts

- Notes 218031 and 218029 are based on ACI 4.x. The 6.2(x) page confirms the order of the discovery (leaf connected to the APIC, then its spines) and "A newly discovered but unregistered node has a node ID of 0 and has no IP address."
- **F0467 and the VLAN on the port** (pipeline note): no question depends on it. Question 9 asks only which static ports raise the fault; question 2 gives the debug message.
- Question 4: the LLDP table is a summary. The guide says to compare repeated outputs of `show lldp neighbors` on the two leaf switches.
- Question 7: the checks are described in words, except `node Id not configured`. Reseating a module, then checking its firmware, is the order of note 218031.
- Question 10: the base 8492 and the block 1500-1510 are those of note 218029; the second pool is invented. The rule (base plus offset) is on the page.

## Chapter to complete / correct

- `17-aci-discovery-access-policies`, section `discovery-symptoms`, table row "A port toward another ACI fabric is out of service": the upgrade guide describes this F0454 case as a risk **before an upgrade**: the switch works today, and after the upgrade it can try to join the other fabric. Add "disable LLDP on these interfaces before the upgrade". Source: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/all/apic-installation-aci-upgrade-downgrade/Cisco-APIC-Installation-ACI-Upgrade-Downgrade-Guide/m-pre-upgrade-checklists.html
- Same chapter, section `discovery-symptoms`, worked case, "disconnect the leaf from every wrong neighbor, run `acidiag touch clean`, then `reload`": the note says to remove all the links except the one to the APIC. For a leaf without an APIC, as Leaf103, say which link stays. Source: https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/218031-troubleshoot-aci-fabric-discovery-init.html

## Access

No refusal, no page instruction addressed to an AI in the extracts read. No git command, no sub-agent.
