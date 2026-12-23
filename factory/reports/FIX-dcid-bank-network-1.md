# FIX-dcid-bank-network-1 — DCID question bank, domain `network`, batches 1a, 1b, 1c (2026-12-23)

Scope: the 139 questions `dcid-1a-*` (50), `dcid-1b-*` (46) and `dcid-1c-*` (43), all read; 32 changed: 7 rewritten, 7 with a wording correction, 18 with a reference title only. The questions of 1d and 1e were read for the comparison and not modified. Ids, objectives, types, difficulty and `status: draft` unchanged; no question created or deleted.

Checks: `CERT=dcid npx tsx factory/validate.ts --prefix dcid-1a-`, `dcid-1b-`, `dcid-1c-`: 50, 46 and 43 files, 0 problem(s). `npm run -s content:validate -- --cert dcid`: 684 files, 0 problem(s), 0 warning(s). Deciding figures recomputed: no error. The correct answer is alone as the longest option in 6 of 37, 2 of 33 and 7 of 32 `single` questions.

Sources:
- [ROCE] RoCE storage over VXLAN: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/roce-storage-implementation-over-nxos-vxlan-fabrics.html
- [DLB] Dynamic load balancing 10.6(x): https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/unicast-routing-configuration/cisco-nexus-9000-series-nx-os-unicast-routing-configuration-guide/m-configure-dynamic-load-balancing.html
- [AIML] AI/ML network challenges: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-addressing-ai-ml-network-challenges.html
- [EPBR] ePBR L2 10.6(x): https://www.cisco.com/c/en/us/td/docs/dcn/nx-os/nexus9000/106x/configuration/epbr/cisco-nexus-9000-series-nx-os-epbr-configuration-guide/m-configuring-epbr-l2.html
- [MSITE] ACI Multi-Site: https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-739609.html
- [SVC] VXLAN Multi-Site and service nodes: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-vxlan-multi-site-and-service-node-integration.html
- [VPC] vPC design guide (cover: revised March 2021): https://www.cisco.com/c/dam/en/us/td/docs/switches/datacenter/sw/design/vpc_design/vpc_best_practices_design_guide.pdf
- [ROCEV2] https://networking-docs.nvidia.com/doca/sdk/RDMA-over-Converged-Ethernet
- [BF] https://networking-docs.nvidia.com/doca/archive/3-6-1/bluefield-modes-of-operation
- [RDMA] https://networking-docs.nvidia.com/doca/archive/3-6-0/rdma-aware-networks-programming-guide

## Rewritten (near-duplicates)

- `dcid-1a-rv-senders-never-slow.yaml`: same decision as `dcid-1d-qos-ecn-host-behavior`. Now the CNPs are sent but lost in the default class; answer: a high-priority queue for them. Source: [ROCE].
- `dcid-1a-rv-overlay-congestion-signal.yaml`: close to `dcid-1d-qos-vxlan-marking`. The stem gives the outer DSCP and the outer mark; the question asks only how the mark reaches the receiver. Source: [ROCE].
- `dcid-1a-et-link-speed-large-flows.yaml`: same principle as `dcid-1c-vpc-one-large-flow` (one flow, one link). Now 100G uplinks that stay, flows of 300 Gbps without gaps and adapters that accept reordering; answer: per packet. `dcid-1a-et-order-and-link-load` has the opposite result, and both stems give the reason. Sources: [DLB], [AIML].
- `dcid-1b-svc-epbr-l2-fail-actions.yaml`: same decision as `dcid-1d-svc-dd-failure-behavior`. Now bypass on every service of the chain for symmetry, and a mandatory probe with a fail-action. Source: [EPBR].
- `dcid-1c-mob-dd-aci-between-sites.yaml`: two targets repeated `dcid-1b-mob-aci-which-bd-floods` and `dcid-1b-mob-dd-need-to-option`. Replaced by intersite L3Out and the home site; the stem says that the release supports the designs. Source: [MSITE].
- `dcid-1c-mob-remote-host-routes.yaml`: close to `dcid-1d-svc-host-routes-symmetry`. Now four pairs of sites; the filter is optional with BGP (longer AS path) and required with another protocol. Source: [SVC]; the paper says "a different routing protocol" without naming OSPF.
- `dcid-1b-mob-false-duplicate-teaming.yaml`: the stem now requires the loss of a leaf, and the exhibit says that both leaves learn the address in turn, so the answer no longer rests on a deduction. Source: https://www.cisco.com/c/en/us/td/docs/dcn/whitepapers/cisco-vxlan-bgp-evpn-design-and-implementation-guide.html

## Wording corrected

- `dcid-1a-tr-or-restart-after-failure.yaml`: rule added to the stem (all servers start from the same saved state). Source for the halt of the job: [AIML].
- `dcid-1a-hw-stateful-filtering-place.yaml`: explanation, every port is an enforcement point. Source: https://www.cisco.com/c/en/us/products/collateral/switches/9300-series-smart-switches/n9300-series-smart-switch-faq.html
- `dcid-1a-su-mu-less-facility-energy.yaml`: explanation, what the paper says about containment and economizers. Source: https://www.cisco.com/c/en/us/solutions/collateral/enterprise/cisco-on-cisco/cisco-it-dc-sustainability-wp.html
- `dcid-1b-mob-silent-recorder.yaml`: the stem says that the fabric and the hypervisors can be changed. Source: https://www.rfc-editor.org/rfc/rfc9135.txt
- `dcid-1b-mob-aci-which-bd-floods.yaml`: BUM defined in the stem. Source: [MSITE].
- `dcid-1b-rdma-keep-application-change-network.yaml`: the stem says that the program connects by IP address with the RDMA connection manager. Source: [RDMA].
- `dcid-1b-conv-peer-switch.yaml`: date of the guide in the explanation, and title. Source: [VPC].
- `dcid-1a-hw-tenant-administrators.yaml`, `dcid-1a-hw-bluefield-mode-per-network.yaml`, `dcid-1a-hw-free-cpu-cores.yaml`, `dcid-1a-et-tcp-sufficient.yaml`, `dcid-1a-rv-filter-only-rocev2.yaml`, `dcid-1a-rv-hash-field-queue-pairs.yaml`, `dcid-1a-rv-routed-growth.yaml`, `dcid-1a-rv-mu-existing-fabric-needs.yaml`: full NVIDIA page titles only. Sources: [BF], [ROCEV2].
- `dcid-1b-conv-no-topology-change.yaml`, `dcid-1b-conv-one-legacy-switch.yaml`, `dcid-1b-conv-peer-returns-too-early.yaml`, `dcid-1b-mob-third-data-center.yaml`, `dcid-1b-red-compare-attachments.yaml`, `dcid-1b-red-keep-stp-with-vpc.yaml`, `dcid-1b-red-uplinks-after-loss.yaml`, `dcid-1b-svc-count-vlans-transparent.yaml`, `dcid-1b-svc-same-subnet-inspection.yaml`, `dcid-1b-svc-transparent-pair-attachment.yaml`: reference title only (the vPC guide says "Cisco Nexus Series Switches", not "Nexus 7000"; full title of the ACI PBR paper). Source: [VPC], https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-739971.html

## Notes of the pipeline

- Operational sustainability, SmartNIC against DPU: no question of 1a depends on a definition.
- OSPF restart after a supervisor failure: the OSPFv2 10.6(x) chapter lists stateful restart for the first recovery of the process and for `system switchover`, and graceful restart for a second failure within 4 minutes, `restart ospf`, the removal of the active supervisor and `reload module active-sup`. No question of 1a, 1b or 1c uses the disputed case.
- BFD during a supervisor switchover: no question depends on it.
- Auto-recovery: the vPC 10.6(x) chapter says "not enabled by default on Cisco Nexus 9000 Switches"; default delay 240 seconds, range 240 to 3600. No question assumes that it is enabled without saying so.
- Delay restore: the 2021 guide gives 30 seconds (range 1 to 3600). The parts of the 10.6(x) chapter that were read give no default. The 240 seconds of that chapter belong to auto-recovery. No question of 1a, 1b or 1c depends on the value.
- ACI PBR with all nodes down, maximum number of border gateways, HSRP beside the anycast gateway: not used as a deciding fact in 1a, 1b or 1c.

## Confirmed, not changed

- OSPF helper mode and planned-only options, maximum paths (default 8, range 1 to 16), stub router time (600 seconds, or until BGP converges): OSPFv2 10.6(x) chapter.
- BGP stale-path time (5 minutes), hold time (180 seconds), fast external fallover, PIC not compatible with VXLAN: BGP 10.6(x) chapter.
- BFD not supported over an SVI carried by a vPC: BFD 10.6(x) chapter. ISSU 90 to 120 seconds, enhanced ISSU 3 to 6 seconds: NX-OS high availability paper.
- vPC fabric peering (three VTEPs, not a Multi-Site border gateway), ESI multihoming (up to four switches, one mode per VTEP, no peer link, not on a border gateway): VXLAN 10.6(x) guide.
- Resilient hashing disabled by default, minimum links: port channel 10.6(x) chapter.

## Not confirmed / left as is

- `dcid-1a-tr-or-restart-after-failure`: no Cisco page read describes the restart from a checkpoint step by step; the stem gives the rules that decide the order.
- `dcid-1b-mob-third-data-center`: the limit of two data centers for a vPC interconnection comes from the 2021 guide only.
- Not opened again in this pass: Cisco AI POD design guide, "What are AI workloads?", industry trends paper, Secure Firewall 7.6 chapters, ACI PBR paper, spanning tree, storm control and PFC chapters, and the VXLAN BGP EVPN chapter (5 moves in 180 seconds, given in the exhibit). The questions that cite them rest on the reading recorded in the Q- reports.
- Close pairs kept, because the facts or the decision differ: `1a-rv-one-hop-missing` / `1d-qos-lossless-between-buildings`, `1a-rv-pause-origin` / `1d-qos-order-pause-propagation`, `1a-rv-threshold-plan` / `1d-qos-headroom-distance`, `1a-et-mu-converged-functions` / `1d-qos-critical-tcp-database`, `1b-svc-same-subnet-inspection` / `1e-sg-same-subnet-nxos`, `1c-vpc-keepalive-dual-supervisors` / `1e-mg-keepalive-dependency`, `1c-mob-no-host-routes-firewalls` / `1d-svc-host-routes-symmetry`, `1c-conv-spine-count` / `1d-dci-bgw-count`.

## Priority for the human review

- `dcid-1a-rv-senders-never-slow`: the queue for the CNPs comes from one Cisco paper on storage; the AI/ML blueprint doesn't mention it.
- `dcid-1c-mob-remote-host-routes`: the source requires the filter with "a different routing protocol", and the question applies this to OSPF.
- `dcid-1b-mob-third-data-center`: the recommendation is from 2021 and was written for an older generation of switches.

## Chapter to complete / correct

- `12-ai-network-needs-sustainability`: do not apply the proposal of Q-dcid-1a on containment ("only evaluated"). The same paper also describes "Cold-air supply containment with direct hot-air exhaust ducting into the return plenum" in one of its data centers. Source: https://www.cisco.com/c/en/us/solutions/collateral/enterprise/cisco-on-cisco/cisco-it-dc-sustainability-wp.html
- `16-endpoint-ip-mobility`, section "Incoming traffic: subnet or host routes": intersite L3Out is missing. Without it, an endpoint uses only a local L3Out; ACI 4.2(1) introduced it. One question uses it. Source: [MSITE].
- `18-service-insertion`, section "Redirection: ACI PBR and NX-OS ePBR": add that symmetry is kept only if bypass is set on all the services of the chain. Source: [EPBR].

## Access

- **Two slips**: two www.cisco.com fetches (ACI Multi-Site paper, first part; NX-OS high availability paper) went out in the same message as a local command. The other www.cisco.com pages were fetched alone. No `curl` on that site.
- No refusal (401, 403, 429). No page addressed an instruction to an AI. No git command, no sub-agent. Pages were saved only in the private scratch folder.
