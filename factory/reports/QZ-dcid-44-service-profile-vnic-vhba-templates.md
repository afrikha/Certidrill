# QZ-dcid-44-service-profile-vnic-vhba-templates: end-of-chapter quiz, DCID, chapter 44

File: `content/dcid/quizzes/44-service-profile-vnic-vhba-templates.yaml`, 10 questions. `npx tsx factory/check-quiz.ts dcid 44-service-profile-vnic-vhba-templates`: 0 problem, 0 warning.

- Objectives: 4.2.1 (1, 4, 6, 9), 4.2.2 (2, 5, 8, 10), 4.2.3 (3, 7). Types: 7 single, 1 dragdrop, 1 ordering, 1 multi.
- Right answers of the `single` questions: a 1, b 1, c 3, d 2. The right answer is the longest option in 1 of 7.
- Calculations redone: 4 × 2 = 8 templates (2); 1 + 1 + 2 = 4 edits (5); 60 + 12 = 72 hosts (10).

## Sources read on 2026-12-23

- www.cisco.com (WebFetch, extracts): UCS Manager 6.0 service profiles; network-related policies (twice, first 100,000 of 161,223 characters); deferred deployments; UCS Manager 4.3 storage-related policies.
- Intersight Help Center (Playwright, because it needs JavaScript): servers, managed mode configuration guide.

## Doubts

- Question 7: the order (new zones, pools, fabric A, fabric B, old zones) follows from the requirements of the stem. The guide documents only that the assigned WWPNs don't change and need a reset, not this procedure.
- Question 8: the additional template on fabric B is a design conclusion from the list of shared settings. The guide says that the secondary template inherits the shared settings; it has no sentence that forbids to type a VLAN in the secondary template.
- Question 10: rests on Tutorial 1 of the managed mode guide (failover propagated, overridden Ethernet adapter policy not propagated). The exhibit gives the overrides and the deployment state.
- Question 4: "attach again" as the end of a trial combines the documented detach and attach actions; no page describes a trial.
- No question depends on the doubts of C-dcid-8 and Q-dcid-4b (vHBA redundancy pairs, pair against failover, edit inside a shared policy for an initial template, mixed chain, restart after a VLAN change).
- Nearest mock-exam questions: `dcid-4c-vh-old-zones-removed` (7: complete plan instead of the result of a wrong one), `dcid-4b-sp-mu-design-review` (9: other errors), `dcid-4b-vn-role-without-pair` (8: other cause and decision).

## Chapter to complete / correct

- `44-service-profile-vnic-vhba-templates`, section `vhba-templates`, sentence "If the design uses a **SAN connectivity policy**, the vHBAs come from the policy, and vHBAs created locally in the same profile are not allowed.": add that including the policy erases the existing vHBAs of the profile, and that deleting it deletes them and stops the SAN traffic. An exception for one server therefore needs its own policy. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Storage-Mgmt/4-3/b_ucsm_gui_storage_management_guide_4_3/m_gui_storage-related_policies.html
- Same chapter, section `vnic-templates`, after the table of shared settings: add that a VLAN that exists on one fabric only can't be in a pair, and needs a template without redundancy. Source: https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/6-0/b_UCSM_Network_Mgmt_Guide_6_0/b_UCSM_Network_Mgmt_Guide_chapter_01010.html
- Same chapter, section `intersight-templates`, sentence "An overridden property no longer follows the template.": add that the other properties of the same vNIC still follow it. Source: https://intersight.com/help/saas/resources/cisco_intersight_managed_mode_configuration
- No sentence found wrong.

## Access

- Each www.cisco.com page was fetched alone in its message. No refusal, no instruction addressed to an AI, no git command, no sub-agent. Pages are only in the private scratch folder.
