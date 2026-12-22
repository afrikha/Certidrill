# FIX-dcaci-bank-integrations — DCACI question bank, domain `integrations` (2026-12-22)

Scope: the 102 questions of `content/dcaci/questions/integrations/` (46 `dcaci-4a-*`, 56 `dcaci-4b-*`), all read; 6 changed. Ids, objectives, types, difficulty, correct-option letters and `status: draft` unchanged; no question created or deleted; chapters and quizzes not edited.

Checks: `npm run -s content:validate -- --cert dcaci` → 683 files, 0 problem(s), 0 warning(s). The 18 distinct reference titles were compared with the `<title>` of their pages: no mismatch. All JSON exhibits parse.

Sources:
- [NTX] Cisco ACI and Nutanix AHV Integration: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/kb/cisco-aci-nutanix-integration.html
- [VMN] Virtualization Guide 6.2(x), Cisco ACI Virtual Machine Networking: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/virtualization/cisco-aci-virtualization-guide-62x/ACI-Virtualization-Guide-62x-cisco-aci-vmn.html
- [CLI] Virtualization Guide 6.2(x), Performing NX-OS CLI Tasks: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/virtualization/cisco-aci-virtualization-guide-62x/ACI-Virtualization-Guide-62x-appendix-cli-tasks.html
- [TN214] Integrate and Troubleshoot Virtual Machine Manager: https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-policy-infrastructure-controller-apic/214111-integrate-and-troubleshoot-virtual-machi.html
- [DG] ACI Design Guide: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-application-centric-infrastructure-design-guide.html
- [PBR] PBR Service Graph Design White Paper: https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-739971.html
- [L47] L4-L7 guide 6.2(x), Configuring Policy-Based Redirect: https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l4-l7-configuration/cisco-apic-layer-4-to-layer-7-services-deployment-guide-62x/configuring-policy-based-redirect-62x.html

## Changed files

- `dcaci-4a-ntx-cluster-name-mismatch.yaml`: the symptom (no inventory) was deduced. Now a review of the settings before they are submitted; the rule (cluster name = Datacenter field) is documented. Source: [NTX].
- `dcaci-4a-ntx-duplicate-vlan.yaml`: the symptom (subnet not created) was deduced. Now a review of two planned associations; the rule (no two subnets with the same VLAN on a vSwitch) is documented. Source: [NTX].
- `dcaci-4a-ntx-bond-mac-pinning.yaml`: the symptom (intermittent loss) was deduced. Now a review before production, based on the documented table of bond types and policy groups. Source: [NTX].
- `dcaci-4a-ntx-ipam-rules.yaml`: the page says that the DHCP pool can be modified dynamically, and also that it cannot be changed while a VM uses the subnet. The correct option now adds the condition under which both statements agree (no VM uses the subnet). Source: [NTX].
- `dcaci-4a-vds-datacenter-name.yaml`: the symptom (no VDS in vCenter) was only partly documented. Now a review of the payload before it is posted; the exact match of the Datacenter name is documented. Source: [TN214].
- `dcaci-4b-imm-settings-needing-adjacency.yaml`: near-duplicate of `dcaci-4b-imm-lldp-loss-effect` (which resolution values need LLDP or CDP). Rewritten on another decision: which immediacy settings a VMM association and a static port have, and what each controls. The id no longer describes the content (ids are kept). Sources: [DG], [VMN].

## Doubts of the Q and C reports

- Origin of the `show epg ... detail` exhibit (`dcaci-4b-imm-show-epg-contract-timing`): settled. The columns are those of the CLI appendix of the 6.2(x) guide ([CLI]), not of the tech note 218032 as Q-dcaci-4b says. Exhibit kept.
- MAC address of a Layer 3 PBR destination: settled. Optional since APIC 5.2(1) with IP SLA tracking, field left empty or set to 00:00:00:00:00:00 ([PBR], [L47]).
- L1/L2 PBR (service type Other, physical domain, dedicated bridge domains, two-arm, L2Ping): settled ([L47], [PBR]).
- PBR hashing: source IP, destination IP and protocol number is still the default. A 5-tuple option exists since APIC 6.2(3) ([L47]); no answer of the bank is affected.
- Nutanix subnet name format and number of function nodes per graph: no answer depends on the points on which the pages disagree.

## Not confirmed / left as is

- Port mirroring on a VDS port group: tech note 218032 lists it as configurable by the APIC, the 6.2(x) guide does not. The guide is followed.
- `dcaci-4b-sg-ha-missing-interface`: the symptom is not written on a Cisco page; it follows from the documented rule that the VLAN is programmed on the concrete interfaces of the cluster interface.
- `dcaci-4b-sg-go-through-both-routed`, option b (separate VRF): the white paper mentions two VRFs only for a theoretical design without a service graph. Unicast routing on one bridge domain only remains the documented answer.
- `dcaci-4b-imm-leaf-state-match` / `imm-payload-silent-vm` and `imm-policy-cam-payload` / `imm-show-epg-contract-timing`: close, kept, because the evidence or the direction of the change differs.
- The questions were checked against the documentation, not on a live fabric.

## Chapter corrections to make (course task)

- `42-nutanix-vmm.en.md`, IPAM table, row "DHCP address pool": "Can be changed later" needs the condition that no VM uses the subnet (the page says that VLAN and IP address pool cannot be changed on a subnet in use). Source: [NTX].
- `42-nutanix-vmm.en.md`, symptom table: "Domain created, no inventory", "VLAN already used on the virtual switch" and the bond type mismatch are deductions from documented rules, not documented symptoms. Present them as settings to check. Source: [NTX].
- `43-service-graph.en.md`, "Several destinations": add the 5-tuple hashing option (source and destination IP and port, protocol) since APIC 6.2(3). The default stays source IP, destination IP and protocol. Source: [L47].
- `43-service-graph.en.md`, "Rules to know for Layer 3 PBR": gaps used by the bank: the PBR node must not be connected to FEX host interfaces; its bridge domain must be in the consumer or provider VRF; the fabric is the gateway of the endpoints and of the node. Source: [PBR].
- `41-vmware-vds-immediacy.en.md`, deployment immediacy: gaps used by the bank: resolution immediacy does not apply to a physical domain (only the static port has a deployment immediacy); ESG contract rules are always programmed on demand, and the bridge domain subnets are deployed on all leaves with the VRF. Source: [DG].
- No factual error found in the other parts of chapters 41 and 43 that the bank relies on.
