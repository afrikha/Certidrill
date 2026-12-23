# QZ-dcit-16-vxlan-evpn — end-of-chapter quiz, DCIT chapter 16 (2026-12-23)

`content/dcit/quizzes/16-vxlan-evpn.yaml`: 10 questions, objective 1.3.1. `npx tsx factory/check-quiz.ts dcit 16-vxlan-evpn`: 0 problem, 0 warning. Types: 7 single, 2 multi, 1 dragdrop. Right answer = longest option in 1 of 7 `single` questions.

## Pages read (WebFetch extracts, each www.cisco.com fetch alone in its message)

- VXLAN guide 10.6(x): "Configure VXLAN BGP EVPN" (both parts) and "Configure VXLAN" (first 100,000 characters); same guide 10.3(x), "Configuring VXLAN BGP EVPN" (first part); note 118978 ("Configure VXLAN").

## Doubts

- Question 9: the sentence that explains `retain route-target all` ("Allows the spine to retain and advertise all EVPN routes", required for eBGP when no local VNI has a matching import route target) and the format of the automatic route target (ASN:VNI) were read in the 10.3(x) guide. The 10.6(x) extracts show the command in the spine configuration and say "Manually configured route targets are required for eBGP and for asymmetric VNIs", without the explanation. Both guides are cited.
- Question 6: "N9K-3 is not in its replication list" is written in prose, because no page read prints a missing type 3 route.
- Question 8: the 10.6(x) guide says that the loopback used by NVE is brought down on the vPC secondary when the peer link is shut. `Admin Shut` is the wording of the chapter; the table is a summary, not a command output.
- Questions 4 and 10: comparison tables, not outputs. Nothing depends on what a leaf displays for a route that it does not import (doubt 1 of C-dcit-2).

## Chapter to complete / correct

- `16-vxlan-evpn`, section `evpn-l3vni`, table row "L3VNI up, no remote /32 in the VRF": give the reason why different L3VNIs break the import with automatic route targets (the value contains the VNI: AS 65001 and L3VNI 50001 give `65001:50001`). Question 10 depends on it. Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/103x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-103x/m_configuring_vxlan_bgp_evpn.html
- `16-vxlan-evpn`, section `evpn-vpc-vtep`, "NVE loopback is `Admin Shut` on the secondary": confirmed by "When the peer-link is shut, the loopback interface used by NVE on the vPC secondary is brought down". Source: https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/vxlan/cisco-nexus-9000-series-nx-os-vxlan-configuration-guide-release-106x/m_configuring_vxlan_93x.html
- No wrong sentence found.

## Access

No refusal, no page instruction addressed to an AI in the extracts read. No git command, no sub-agent.
