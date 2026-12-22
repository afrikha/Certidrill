# FIX-dcaci-bank-external — DCACI question bank, domain `external` (2026-12-22)

Scope: the 137 questions of `content/dcaci/questions/external/` (3a 35, 3b 34, 3c 34, 3d 34), all read; 6 changed. Ids, objectives, types, difficulty, correct-option letters and `status: draft` unchanged; no question created or deleted; chapters not edited.

Checks: `npm run -s content:validate -- --cert dcaci` → 683 files, 0 problem(s), 0 warning(s). The 44 reference pages were downloaded (all HTTP 200) and the reference titles compared by eye with the `<title>` of the pages: one mismatch, fixed. Exhibits are all in the `exhibits:` field.

Sources:
- [DG] ACI Design Guide: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-application-centric-infrastructure-design-guide.html
- [L3WP] ACI Fabric L3Out White Paper: https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/guide-c07-743150.html
- [EIGRP] EIGRP external routed networks, 6.2(x): https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-62x/routing-protocol-support-layer3-config-62x/eigrp-external-routed-networks.html
- [CTRL] Controls enabled for subnets, 6.2(x): https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-62x/g-wan-and-other-external-network-forwarding-v2/controls-enabled-for-subnets-configured-under-layer3-outside-network-instance-profile.html
- [F0467] Tech note 220876: https://www.cisco.com/c/en/us/support/docs/software/aci-data-center/220876-address-aci-fault-code-f0467-invalid-vl.html
- [EXT] Tech note 218046: https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/218046-troubleshoot-aci-external-forwarding.html

## Changed files

- `dcaci-3a-bpdu-guard-server-port.yaml`: reference title completed with "— Ansible Community Documentation". Source: https://docs.ansible.com/projects/ansible/latest/collections/cisco/aci/aci_interface_policy_spanning_tree_module.html
- `dcaci-3a-mst-vs-rpvst.yaml`: near-duplicate of `mst-native-epg` and `mst-region-policy`. Rewritten on another decision: where the instance-to-VLAN mapping is configured and how it is applied to the leafs. The id no longer describes the content exactly. Source: [DG], "EPG and Fabric Access Configurations for Multiple Spanning Tree".
- `dcaci-3b-port-down-programming.yaml`: the answer depended on a port that is down, where Cisco sources disagree ([DG]: resolution whether the port is up or down; [EXT]: bridge domain or VRF not deployed if the static path is on a down interface). The port is now up and the server has sent no packet; same answer. The id no longer describes the content exactly. Sources: [DG], [EXT].
- `dcaci-3b-show-vlan-encap.yaml`: `show vlan encap-id N extended` lists only the EPG row; the EPG and bridge domain rows shown come from `show vlan extended | egrep "Encap|----|1/13"`. Command of the exhibit corrected. Source: [F0467].
- `dcaci-3b-static-leaf-exception.yaml`: explanation of b said that the static port adds a second VLAN; reworded, because an EPG cannot use more than one VLAN per port with a physical domain. Source: [DG].
- `dcaci-3d-import-eigrp-ignored.yaml`: the stem selected Import on an EIGRP L3Out, but [EIGRP] says that it cannot be configured directly there, while [CTRL] says that it is ignored. The question now asks whether the plan can work; both pages agree that EIGRP is not supported. Sources: [EIGRP], [CTRL], [L3WP].

## Doubts of the Q reports

- Storm control shutdown (3a): settled, "Beginning with release 4.1(1), Storm Control Action is not supported" (Fundamentals 6.2(x)). No question depends on it.
- EPG without a domain, `invalid-vlan` or `invalid-path` (3b): both appear in Cisco notes (see below). No question depends on it.
- Static leaf and L3Out (3b): still two wordings, see below. Not asked.
- Missing external EPG, invalid VLAN on an SVI (3c): wording kept, consistent with [EXT].
- Aggregate option for host routes, association ignored with Match Routing Policy Only, bridge domain present on a border leaf through local endpoints, shared BGP outbound route map, pcTag 15 and VRF pcTag for 0.0.0.0/0 (3d): confirmed ([DG], [L3WP], tech note 218113).
- EIGRP stub routing not supported (`3c-eigrp-l3out-facts`): confirmed by [EIGRP].

## Not confirmed / left as is

- `dcaci-3b-same-pool-other-domain`: the fault is deduced from the documented rule; no page shows this exact case.
- `dcaci-3d-zoning-rule-quad0`: class 0 for vzAny in a distractor explanation was not found on the pages read; the answer does not depend on it.
- `dcaci-3b-port-local-conditions` / `port-local-fault` and `dcaci-3d-default-export-only` / `route-map-only-design`: same rules, but a list of conditions against a diagnosis; kept.
- Outputs and payloads were compared with the layouts of Cisco pages, not run on a fabric.

## Corrections for the course task (chapters not edited)

- Ch. 32, "Verification and faults": the output is given for `show vlan encap-id 420 extended`, but the bridge domain row appears only with `show vlan extended | egrep "Encap|----|1/13"` ([F0467]).
- Ch. 31, storm control table: "optional shutdown" → the action is not supported from 4.1(1). Source: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/aci-fundamentals/cisco-aci-fundamentals-62x/fundamentals-62x.html
- Ch. 31, MCP table: "Initial delay 180 seconds" not found on the pages read; [DG] recommends 0 without external STP. To check.
- Ch. 33, BFD: "no multihop BFD, so a loopback BGP session cannot use it" → multihop BFD is supported from 5.0(1). Source: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-62x/routing-protocol-support-layer3-config-62x/bgp_external_routed_networks_with_bfd_support.html
- Ch. 33, IP SLA (tip and list): add that IP SLA for static routes is not supported in a vPC topology. Source: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l3-configuration/cisco-apic-layer-3-networking-configuration-guide-62x/apic-ip-slas-layer3-config-62x/c-l3-about-ip-sla.html
- Ch. 13 and 32, F0467 tables: an EPG without a domain can also give `invalid-path` ("There is no domain, associated with both EPG and Port, that has required VLAN"). Sources: tech notes 218029, https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/218029-troubleshoot-aci-access-policies.html, and 225402, https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-centric-infrastructure-simulator/225402-understand-simplified-epg-deployment.html
- Ch. 32, static leaf: the 6.2(x) guide says that the interfaces of the leaf cannot be used for L3Outs; the chapter allows an SVI. Source: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l2-configuration/cisco-apic-layer-2-networking-configuration-guide-62x/epgs-62x/endpoint-groups.html
