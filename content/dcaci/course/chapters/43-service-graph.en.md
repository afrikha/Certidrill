A service graph inserts a firewall, load balancer or other Layer 4 to Layer 7 (L4-L7) device between two groups by attaching it to the contract that already governs their traffic. This chapter covers the objects, go-to and go-through devices, policy-based redirect (PBR), the deployment order and troubleshooting. Contract mechanics are assumed knowledge.

<!-- section: why-service-graph | objectives: 4.3.1 -->
## What a service graph adds

You can connect a firewall to ACI without a service graph, with bridge domains, EPGs for its interfaces and contracts between those EPGs. This works, but every VLAN and path is stitched by hand.

A service graph makes the device part of the contract. When the graph is rendered, the APIC:

- allocates the VLANs of the service interfaces and programs them on the leaf ports (physical device) or on the port groups, with automatic vNIC placement for virtual appliances in a VMware VMM domain;
- creates an internal EPG, often called a **shadow EPG**, for each device connector, with its own class ID;
- programs the zoning rules that let traffic pass from the consumer to the device and from the device to the provider;
- with PBR, steers only the traffic that matches the contract filter to the device.

The APIC configures the **fabric side** only. Firewall rules, interface addresses and routes are configured on the appliance itself.

> **Exam trap.** A service graph is not a replacement for a contract. It is attached to a contract **subject**: with no contract between consumer and provider, the graph is never instantiated.

<!-- section: objects | objectives: 4.3.1 -->
## The objects and how they fit together

| Object | Class | What it holds |
| --- | --- | --- |
| L4-L7 device (logical device) | `vnsLDevVip` | A cluster of one or more concrete devices: service type, physical or VMM domain, function type |
| Concrete device and concrete interface | `vnsCDev`, `vnsCIf` | The real appliance (or VM) and its ports: leaf path or vNIC |
| Cluster interface (logical interface) | `vnsLIf` | Groups the matching concrete interfaces, for example the outside interface of both HA members |
| Service graph template | `vnsAbsGraph` | The sequence of function nodes between the consumer and provider terminals |
| Device selection policy | `vnsLDevCtx`, `vnsLIfCtx` | Which device renders which node, and for each connector the cluster interface, the bridge domain and the redirect policy |
| PBR policy | `vnsSvcRedirectPol`, `vnsRedirectDest` | The destinations (IP, MAC), hashing, threshold and tracking |
| Contract subject | `vzSubj`, `vzRsSubjGraphAtt` | The attachment of the template to the traffic |

The template is abstract: it says "a firewall between consumer and provider", not which firewall. The **device selection policy** is the glue. The APIC finds it by three names: contract, graph and node. Each can be set to **any**, which takes that name out of the selection.

A device can be a **Single Node**, an **HA Node** (two nodes) or a **Cluster** (three or more). In an HA pair, each cluster interface maps to the corresponding concrete interface of both members. The **Service Type** is Firewall, ADC (load balancer) or Other; Other is the one used for Layer 1 and Layer 2 PBR devices.

A graph used with PBR supports up to **five** function nodes (two in a Multi-Site configuration).

This payload, posted to `uni/tn-Prod/brc-Web-to-App`, attaches the template `FW-Graph` to a contract subject:

```json
{
  "vzSubj": {
    "attributes": { "name": "app-traffic" },
    "children": [
      { "vzRsSubjFiltAtt": { "attributes": { "tnVzFilterName": "ip-any" } } },
      { "vzRsSubjGraphAtt": { "attributes": { "tnVnsAbsGraphName": "FW-Graph" } } }
    ]
  }
}
```

<!-- section: goto-gothrough | objectives: 4.3.1 -->
## Go-to and go-through

The **function type** of the device describes how it forwards packets, and it decides the bridge domain design.

| | Go-to (routed) | Go-through (transparent) |
| --- | --- | --- |
| Behaviour | Has IP addresses; packets are sent **to** it as a next hop or virtual IP | Bridges packets between two interfaces; packets go **through** it without being addressed to it |
| Firewall mode in the template | Routed | Transparent |
| Bridge domains | One per side, or one only in one-arm mode | Always two, one per side |
| Gateway of the servers | The device, or the fabric bridge domain when PBR is used | The client-side bridge domain or an external router |
| Bridge domain settings | Unicast routing on when the fabric is the gateway | Unknown unicast flooding and ARP flooding are enabled automatically; unicast routing on **at most one** of the two bridge domains |

The default function type is **GoTo**. If both bridge domains of a go-through device have unicast routing enabled, the graph does not deploy and a fault says that both legs of the go-through node have routing enabled.

For load balancers, the arm count matters:

- **Two-arm**: separate consumer and provider interfaces.
- **One-arm**: one interface for both directions. The load balancer usually applies source NAT, so that the servers answer to the load balancer and the return traffic comes back through it. Without source NAT, PBR on the return traffic does the same job.

> **Exam tip.** Read who owns the default gateway. Servers whose gateway is the firewall: classic go-to, no redirect needed. Servers whose gateway must stay on the bridge domain subnet, with traffic still inspected: go-to with PBR. Firewall without IP addresses in the data path: go-through, or L1/L2 PBR.

<!-- section: pbr | objectives: 4.3.1 -->
## Policy-based redirect

With PBR, the consumer and provider EPGs keep the fabric as their gateway. The leaf that applies the contract finds a **redirect** action instead of a permit, rewrites the destination MAC address to that of the service node and forwards the packet to the bridge domain of that node. The device routes the packet back to the fabric, where a permit rule from its shadow EPG lets it continue. No NAT, separate VRF or change of gateway is needed.

Rules to know for Layer 3 PBR:

- The device is in **routed (go-to)** mode.
- Each destination needs an **IP address**. The MAC address was mandatory before 5.2(1); since then it can be left empty and the leaf resolves it, provided that **tracking** is enabled on the destination.
- The endpoint IP addresses must not be learned behind the service leaf. On EX/FX and later leaf switches, data-plane IP learning is disabled automatically for the PBR node's EPG when the graph is deployed.
- The PBR node can share a bridge domain with the consumer or the provider on EX/FX and later leaf switches.
- The fabric must be the gateway of the endpoints and of the PBR node. The node connects to leaf ports, not to FEX host interfaces, and its bridge domain is in the consumer or the provider VRF.
- PBR applies to unicast IP traffic. Multicast and broadcast redirection is not supported. Use a filter with EtherType IP and leave **No Filter (Allow All Traffic)** unchecked, so that ARP and non-IP traffic is not matched.
- An intra-EPG contract with a service graph cannot also serve as an inter-EPG contract: create two contracts.

**One direction or both.** A firewall is stateful, so it needs a redirect policy on the consumer connector **and** on the provider connector. A load balancer receives client traffic on its virtual IP, so it needs no redirect in that direction; without source NAT it needs one on the return direction only (**unidirectional PBR**). When a graph combines a PBR node with a load balancer that is not redirected, select **L3 Destination (VIP)** on both connectors of the load balancer in the device selection policy: traffic to its addresses is then redirected to the PBR node before it.

**Several destinations.** A redirect policy can list several active nodes. The leaf hashes each flow on source IP, destination IP and protocol by default; source IP only and destination IP only are options, and release 6.2(3) adds an optional 5-tuple hash. **Symmetric PBR** sends both directions of a flow to the same node. With *source IP only* in one direction, the other direction needs *destination IP only*, because the addresses are swapped.

**L1/L2 PBR** redirects to a device without an IP address, such as an inline IPS. Service type is Other, the domain is physical, the design is two-arm with two dedicated service bridge domains that have unicast routing enabled and hardware proxy for unknown unicast.

<!-- section: tracking-threshold | objectives: 4.3.1 -->
## Tracking, health groups and threshold

Without tracking, a leaf keeps redirecting to a failed node. Three objects fix this:

| Object | Role |
| --- | --- |
| IP SLA monitoring policy | The probe: ICMP, TCP or HTTP for Layer 3 PBR, L2Ping for L1/L2 PBR. The service leaf probes the node and tells the other leaves |
| Redirect health group | Ties the consumer-side and provider-side addresses of the **same** node: if one is down, both are considered down |
| Threshold | Minimum and maximum percentage of available destinations, with a **down action** |

When the availability drops below the minimum, the down action applies until the maximum is reached again:

| Down action | Traffic |
| --- | --- |
| **Permit** (default) | Goes directly to the destination, without inspection |
| **Deny** | Is dropped |
| **Bypass** | Skips the failed function and continues to the next node of a multi-node graph (not in one-arm mode) |

Without a threshold, traffic is dropped when all the tracked destinations are down. Use the same down action on both connectors of a node; otherwise the APIC raises a fault. **Resilient hashing** limits rehashing to the flows of the failed node, and a **backup policy** (which requires resilient hashing) supplies standby destinations.

> **Exam trap.** The default down action is Permit: when all firewalls fail, traffic flows **uninspected**. If the requirement says that traffic must never bypass the firewall, set the down action to Deny.

<!-- section: deployment | objectives: 4.3.1 -->
## Deployment order

Prerequisites: the tenant, VRF, bridge domains, EPGs, and a physical or VMM domain with its VLAN pool. Then, in the tenant:

1. **Services > L4-L7 > Devices**: create the L4-L7 device with its service type, domain, function type, concrete interfaces and cluster interfaces.
2. **Services > L4-L7 > Service Graph Templates**: create the template, drag the device between the consumer and provider EPGs, choose Routed or Transparent (firewall) or One-Arm or Two-Arm (ADC), and check **Route Redirect** for PBR.
3. **Policies > Protocol > L4-L7 Policy Based Redirect**: create one redirect policy per connector that redirects, with its IP SLA policy and health groups.
4. Right-click the template and choose **Apply L4-L7 Service Graph Template**: select the consumer and provider EPG, external EPG or ESG, the contract and its filter, then for each connector the bridge domain, the redirect policy and the cluster interface.

The wizard in step 4 creates the **device selection policy** and attaches the graph to the contract subject. If you attach the template to the subject by hand, you must create the policy yourself under **Services > L4-L7 > Devices Selection Policies**.

> **Exam trap.** Route Redirect in the template and the redirect policy in the device selection policy are two separate settings. With the first and without the second, the graph raises an "invalid service redirect policy" fault.

<!-- section: verification | objectives: 4.3.1 -->
## Verification and troubleshooting

Start with **Services > L4-L7 > Deployed Graph Instances**: a healthy instance is in the **applied** state, and its function node shows the class IDs of the connectors. If no instance exists, check that the contract is provided and consumed and that the graph is attached to its subject. A faulty instance usually raises F1690:

| Fault text | Look at |
| --- | --- |
| No device context found for LDev | Device selection policy: missing, or its contract, graph or node name does not match |
| ID allocation failure | VLAN pool of the device's domain |
| No BD found | Bridge domain of the connector in the device selection policy |
| No cluster interface found | Cluster interface of the connector |
| Invalid service redirect policy | Redirect policy of the connector |

Next, check the zoning rules on the leaf that applies the policy. Here 49155 is the consumer EPG, 49156 the provider EPG, 16387 and 49157 the shadow EPGs of the consumer and provider connectors:

```text
Leaf101# show zoning-rule scope 2162692
| Rule ID | SrcEPG | DstEPG | FilterID |       Dir      |  operSt |  Scope  | Name |      Action      |
|   4565  |  49155 |  49156 |  default |     bi-dir     | enabled | 2162692 |      | redir(destgrp-8) |
|   4565  |  49156 |  49155 |  default | uni-dir-ignore | enabled | 2162692 |      | redir(destgrp-9) |
|   4973  |  16387 |  49155 |  default |     uni-dir    | enabled | 2162692 |      |      permit      |
|   4564  |  49157 |  49156 |  default |     uni-dir    | enabled | 2162692 |      |      permit      |
```

Two redirect rules (one per direction) and two permit rules (device to consumer, device to provider) are the expected result for a firewall. Then `show service redir info` lists every group and destination with its IP address, vMAC, VRF and operational state. A mistyped vMAC is a common cause of "redirected, but nothing reaches the firewall".

By default, endpoints and the service node cannot talk to each other directly: no rule permits the provider EPG **to** the device. A load balancer that must run health checks against its servers needs **Direct Connect** set to True on that connection of the template.

<!-- section: key-points -->
## Key points

- Graph template = what; device selection policy = which device, bridge domain, cluster interface and redirect policy; contract subject = for which traffic.
- Go-to is routed, go-through is transparent with two bridge domains and routing on at most one of them.
- PBR keeps the gateway on the bridge domain; firewalls need redirect in both directions, load balancers without source NAT on the return only.
- Tracking = IP SLA policy plus health group; the default threshold down action is Permit, which bypasses inspection.
- Route Redirect in the template and the redirect policy in the device selection policy are both required.
- Troubleshoot in order: Deployed Graph Instances and F1690, `show zoning-rule`, `show service redir info`, then the device's own rules and routes. Direct Connect allows health checks.

Sources: Layer 4 to Layer 7 Services Deployment Guide 6.2(x): [Defining a Logical Device](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l4-l7-configuration/cisco-apic-layer-4-to-layer-7-services-deployment-guide-62x/defining-a-logical-device-62x.html), [Selecting a Device to Render a Graph](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l4-l7-configuration/cisco-apic-layer-4-to-layer-7-services-deployment-guide-62x/selecting-a-layer-4-to-layer-7-device-to-render-a-graph-62x.html), [Configuring Policy-Based Redirect](https://www.cisco.com/c/en/us/td/docs/dcn/aci/apic/6x/l4-l7-configuration/cisco-apic-layer-4-to-layer-7-services-deployment-guide-62x/configuring-policy-based-redirect-62x.html); [PBR design white paper](https://www.cisco.com/c/en/us/solutions/data-center-virtualization/application-centric-infrastructure/white-paper-c11-739971.html), [Service Graph Design white paper](https://www.cisco.com/c/en/us/solutions/collateral/data-center-virtualization/application-centric-infrastructure/white-paper-c11-2491213.html), [Troubleshoot PBR in ACI](https://www.cisco.com/c/en/us/support/docs/cloud-systems-management/application-centric-infrastructure-simulator/224936-troubleshoot-pbr-in-aci.html).
