# QZ-dcaci-42-nutanix-vmm — end-of-chapter quiz, DCACI chapter 42

File: `content/dcaci/quizzes/42-nutanix-vmm.yaml`, 10 questions `dcaci-qz-42-01` to `-10`, objective 4.1.2, English only, all `draft`.
Check (2026-12-22): `npx tsx factory/check-quiz.ts dcaci 42-nutanix-vmm` → 1 quiz file, 0 problem(s), 0 warning(s), run again after the final reread.

## Layout

| # | Diff. | Type | Decision tested |
|---|---|---|---|
| 1 | 1 | single | Flow Network Security is the distributed firewall |
| 2 | 1 | single | The Nutanix administrator attaches the VM to the subnet |
| 3 | 2 | single | Stats Mode for VM and host statistics |
| 4 | 2 | single | Active-Active over two leafs: vPC policy group |
| 5 | 2 | single | VLAN change when no VM uses the subnet: subnet updated |
| 6 | 3 | single | Intra-EPG isolation: private VLANs on VDS, microsegmentation on Nutanix |
| 7 | 3 | dragdrop (5 targets, 7 items) | Where each setting is made |
| 8 | 3 | multi (2 of 5) | Requirements that cannot be met: Multi-Site orchestration, IPv6 to Prism |
| 9 | 3 | multi (2 of 5) | Segmentation plan: second vNIC and PBR to redesign |
| 10 | 3 | multi (3 of 6) | Rules of the middle tier, provider and consumer at the same time |

## Mock-exam overlap

The 23 bank questions of 4.1.2 were read. The closest ones, with the difference:

- 4 and `ntx-bond-mac-pinning`: plain Active-Active, opposite answer (vPC, not access ports).
- 5 and `ntx-vlan-change-cleanup`: no VM attached, so no inactive subnet and no cleanup.
- 6 and `ntx-isolation-microseg-off`: comparison of the two platforms, against a diagnosis on Nutanix.
- 7 and `ntx-association-options`, `ntx-isolation-ipv6`, `ntx-prism-port`: the quiz asks where the setting is made, not its effect or its value.
- 9 and `ntx-contract-limits`: the unsupported items are others (second vNIC, PBR).
- 10 and `ntx-contract-translation`: same translation rule, but two contracts and an ESG with both roles. This is the closest pair.

## Sources

Read with WebFetch on 2026-12-22, which returns extracts, not the raw page: "Cisco ACI and Nutanix AHV Integration", and the Virtualization Guide 6.2(x), page Intra-EPG Isolation Enforcement. A direct download of the first page with curl was refused (HTTP 403), so the text could not be compared with the raw page.

## Doubtful points avoided

No answer depends on: the default format of the subnet name; what a Read Only domain does with an EPG association; the DHCP pool on a subnet in use; symptoms deduced from documented rules (no inventory, VLAN already used, bond mismatch); resolution immediacy by release; the category names by release.

## Not confirmed

- Question 10: Cisco shows the translation for one contract between two ESGs. The rules of an ESG with two contracts are the combination of the provider and consumer cases. The page does not say whether they are in one policy or several, so the question speaks only of rules.
- Question 4: the page says "PC or VPC" for Active-Active. The choice of vPC comes from the two leafs of the scenario (general ACI rule).
- Question 9: the page lists PBR as unsupported without mentioning where the device is. The physical firewall of the exhibit is covered by this general limit.
- The exhibits are tables written for the quiz, not device output.

## Chapter 42, points to check (not edited)

- The two corrections listed in `FIX-dcaci-bank-integrations.md` for this chapter (DHCP address pool, symptom table) are still not applied.
- "IPAM", gateway and DHCP server override "fixed after creation": the page also says that the IPAM configuration can be modified if the subnet is not associated with a VM NIC. The two statements do not agree; no quiz answer uses this point.
- "Contracts": the chapter does not explain how a contract becomes inbound and outbound rules (port of the filter in one direction, any port in the other). Question 10 and the bank question `ntx-contract-translation` need it; a sentence or a small table would help.
- "With AOS 6.5, the APIC cannot create the virtual switch": the page adds that the creation needs AOS 6.6 and a Prism Central that supports the v4 APIs.
- No error found in the bank questions of 4.1.2.
