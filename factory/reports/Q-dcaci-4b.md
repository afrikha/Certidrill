# Q-dcaci-4b — questions report (2026-12-22)

56 questions, domain `integrations`, prefix `dcaci-4b-`: 28 on 4.2.1 (`imm-*`) and 28 on 4.3.1 (`sg-*`).

- Types: 41 single, 9 multi, 4 dragdrop, 2 ordering. Difficulty: 14 easy, 28 medium, 14 hard.
- Exhibits: 22, in the `exhibits:` field only (`text` and `json`).
- Check: `CERT=dcaci npx tsx factory/validate.ts --prefix dcaci-4b-` → 56 files, 0 problem(s).

## Sources

- Immediacy: Cisco ACI Virtualization Guide 6.2(x) (chapter Virtual Machine Networking), ACI Design Guide, tech note 218032, documentation of the Ansible module `aci_epg_to_domain`.
- Service graph: white papers "Service Graph Design" and "Policy-Based Redirect Service Graph Design", Layer 4 to Layer 7 Services Deployment Guide 6.2(x) (chapters on PBR, device selection, logical device, service graph, monitoring), tech note 224936.
- The relevant parts of these pages were read in full text, not in summaries.

## Exhibits

- `show zoning-rule`, `show service redir info`, `show system internal epm endpoint` follow the layout of tech note 224936, shortened and with changed values. `show epg … detail` follows tech note 218032. No output was taken from a real fabric.
- JSON payloads use the classes and attributes of the Cisco examples and were not posted to an APIC. The other `text` exhibits are lists of settings, not device output.

## Doubts and points for review

1. **`imm-preprovision-candidates` and `imm-vcenter-before-integration`**: Cisco gives two recommendations for the vCenter VM: Pre-provision if it is behind the managed VDS (Virtualization Guide, Design Guide), and a physical domain with a static path if it exists before the integration (tech note 218032). Each stem describes only one of the two situations.
2. **`imm-cluster-name-mismatch`, `imm-cluster-aware-conditions`**: the feature exists since 6.2(1). The stems name APIC 6.2 for this reason.
3. **`imm-apic-cluster-down`**: the Design Guide describes the loss of connectivity after a migration. The scenario with a full APIC outage follows its text.
4. **`imm-stale-inventory`**: the inventory sync as first step is documented. The exact symptom in the APIC inventory is deduced.
5. **`imm-vmm-and-static-port`, `imm-leaf-state-match`**: the results are deduced from the documented rules of each setting.
6. **`sg-go-through-both-routed`**: the fault text is in the guide. The white paper also describes a theoretical design with two routed bridge domains outside the wizard. The stem quotes the fault, so only one correction clears it.
7. **`sg-threshold-not-recovered`**: Cisco is not consistent about the exact boundary values. The question uses 25 and 50 percent with thresholds of 40 and 70, so no value is on a boundary.
8. **`sg-ha-missing-interface`**: the mapping of both members to each cluster interface is documented. The symptom after the failover is deduced.
9. **`sg-vmac-typo`**: the comparison of the two MAC addresses is the method of the tech note. The outputs are shortened to the useful fields.
10. **`sg-direct-connect-probe`, `sg-one-arm-intra-interface`**: the behavior is documented for load balancers and for Cisco ASA. The stems use a neutral device.
11. **`sg-optional-node-bypass`**: the white paper mentions caveat CSCvy31805 for Bypass, without a consequence for the answer.
12. **Avoided**: the maximum number of nodes in a graph, the class of the relation to the redirect policy, the subnet name of Nutanix, and "contract not provided and consumed" as the cause of a missing graph instance (only the course chapter says so).
13. The default immediacy of a static port is already covered by `dcaci-3b-static-port-defaults` and `dcaci-3b-contracts-before-first-packet`. It appears here only as context.
