# QZ-dcid-18-service-insertion: end-of-chapter quiz, DCID, chapter 18

File: `content/dcid/quizzes/18-service-insertion.yaml`, 10 questions. `npx tsx factory/check-quiz.ts dcid 18-service-insertion`: 0 problem, 0 warning.

- Objectives: 1.3.4 (1, 3, 7, 10), 1.4.4 (2, 4, 5, 6, 8, 9). Types: 5 single, 3 multi, 1 dragdrop, 1 ordering.
- Right answers of the `single` questions: b 2, c 2, d 1. The right answer is the longest option in 1 of 4 (by one character), without the numbers of question 5.
- Calculations redone: 110 / 40, then 3 + 1 = 4 members (5); 12 VLANs for 6 subnets (7).

## Sources read on 2026-12-23

- www.cisco.com (WebFetch, extracts): ACI PBR service graph paper (first 100,000 characters of 261,000), Multi-Site and service nodes (characters 0 to 200,000 of 313,000), transparent or routed firewall mode (Secure Firewall 7.6), ePBR L3 for NX-OS 10.6(x) (read, not cited). The vPC guide was read from the PDF that WebFetch stores.

## Doubts

- As the pipeline notes ask, no question depends on the ACI action when all the PBR nodes are down.
- That two active transparent devices between the same VLANs make a loop is reasoning, and the Secure Firewall page says that BPDUs pass by default. No question depends on it.
- Question 3: the flows follow from the VLANs and gateways given in the exhibit.
- Question 8: 9 ms and 5 ms are invented values, given in the exhibit. The paper says only to check the limit of the vendor.
- Question 9: the last step (virtual address as source) is the general behavior of a load balancer. The paper describes the redirection of the return traffic.

## Chapter to complete / correct

- `18-service-insertion`, section `transparent`, table row "A second active bridge between the same two VLANs is a Layer 2 loop": add that a transparent Cisco Secure Firewall passes BPDUs by default, so that spanning tree can block such a loop. Source: https://www.cisco.com/c/en/us/td/docs/security/secure-firewall/management-center/device-config/760/management-center-device-config-76/get-started-tfw.html
- Same chapter, section `redirection`, table row "Action when the devices are down", cell "Permit (default), deny or bypass": the first part of the ACI paper gives deny for Layer 1 and Layer 2 devices with tracking in APIC 4.1, and thresholds from release 5.0. State the release, or remove "default". Source: https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-739971.html
- Same section, row "Layer 1 and Layer 2 devices": add that tracking is required for an active/standby pair. Question 10 uses it. Same source.

## Access

- Each www.cisco.com page was fetched alone in its message. No refusal, no instruction addressed to an AI, no git command, no sub-agent. Private files only in the scratch folder.
