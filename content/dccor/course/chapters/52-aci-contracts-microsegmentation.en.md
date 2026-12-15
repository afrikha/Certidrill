Cisco ACI applies an allow-list model. Endpoint groups (EPGs) in different groups cannot talk until a contract says which traffic is allowed. Microsegmentation goes one step further and filters traffic between endpoints of the same EPG, or regroups endpoints by attributes such as VM name or IP address. This chapter covers objective 5.1.2: contracts, subjects, filters, scope, vzAny, preferred groups, taboos, intra-EPG isolation, microsegmented EPGs and endpoint security groups (ESGs). It follows the [Cisco ACI Contract Guide](https://www.cisco.com/c/en/us/products/collateral/networking/cloud-networking/application-centric-infrastructure/contract-guide.html) and the APIC 6.2(x) Security Configuration Guide.

<!-- section: contract-model | objectives: 5.1.2 -->
## The contract model

By default, a VRF is **enforced**. Endpoints in the same EPG communicate freely, and endpoints in different EPGs need a contract. A contract has two sides: one EPG **provides** it (the server side) and the other **consumes** it (the client side). Filters are written from the consumer's point of view: an entry for destination TCP 443 lets the consumer open connections to port 443 on the provider.

| Object | Role | Defined under |
| --- | --- | --- |
| Contract | Container with a scope; provided and consumed by EPGs | Tenant > Contracts > Standard |
| Subject | Groups filters and defines direction options and actions (such as permit, deny, redirect to a service graph or QoS marking) | Inside the contract |
| Filter | Named list of entries | Tenant > Contracts > Filters |
| Filter entry | Layer 2 to Layer 4 match: EtherType, IP protocol, source and destination ports | Inside the filter |

Contracts apply to **unicast** traffic. Broadcast, unknown unicast and multicast within a bridge domain are permitted implicitly. Each EPG has a class ID (pcTag). The ingress leaf writes the source class ID into the VXLAN header and enforces the policy if it already knows the destination class. Otherwise, the egress leaf enforces it. The rules are programmed in leaf TCAM as **zoning rules**, which you can check with `show zoning-rule` and `show zoning-filter`.

> **Exam trap.** Two endpoints in the same EPG need no contract. A contract between EPG Web and EPG App does not change whether two Web servers can talk to each other. That is controlled by intra-EPG isolation or an intra-EPG contract.

<!-- section: subjects-filters-scope | objectives: 5.1.2 -->
## Subjects, filters and scope

A subject has two options that are **both enabled by default**:

- **Apply Both Directions**: the filters apply from consumer to provider and back.
- **Reverse Filter Ports**: in the provider-to-consumer direction, source and destination ports are swapped. A filter for destination TCP 443 therefore also permits replies from source port 443.

If you clear Apply Both Directions, you define filter chains for each direction separately.

| Filter entry option | Default or meaning |
| --- | --- |
| Match Only Fragments | Disabled |
| Match DSCP | Unspecified |
| TCP flags | Optional extra match; Established means ACK or RST |
| Stateful | Disabled; checks the ACK bit in the provider-to-consumer direction and cannot be combined with policy compression |

The **scope** decides which EPGs can share the same contract:

| Scope | Contract applies between EPGs in |
| --- | --- |
| Application profile | The same application profile |
| VRF (default) | The same VRF |
| Tenant | Any VRF of the tenant |
| Global | Any tenant |

Communication between VRFs needs a contract whose scope is not VRF **and** route leaking. The Contract Guide words the scope rule two ways ("application, tenant, or global", then tenant or global when the EPGs are in different application profiles); across tenants it must be global. On the consumer side, the BD subnet is marked "Shared between VRFs". On the provider side, a subnet under the EPG is marked "Shared between VRFs" and "No Default SVI Gateway". For L3Outs, the external EPG subnets use "Shared Route Control Subnet" and "Shared Security Import Subnet". The inter-VRF rules are enforced in the **consumer** VRF.

Contracts can also carry QoS. The precedence order is the QoS priority of the subject, then the QoS class of the contract, then the EPG custom QoS, then the EPG QoS class.

<!-- section: vzany-preferred-taboo | objectives: 5.1.2 -->
## vzAny, preferred groups, inheritance and taboos

Several features reduce the number of contracts or change their reach:

| Feature | Behavior | Configured at |
| --- | --- | --- |
| VRF Policy Control Enforcement **Unenforced** | Any-to-any permit in the VRF; no contracts, no deny, no PBR | VRF |
| **vzAny** ("EPG Collection for VRF") | One object representing every EPG of the VRF, including L3Out external EPGs; saves TCAM | Tenant > Networking > VRFs > VRF > EPG Collection for VRF |
| **Preferred group** | Member EPGs talk without contracts. Non-members still need contracts. Disabled by default; the VRF must stay enforced. | VRF, then each EPG ("Included"; default "Excluded") |
| **Contract inheritance** | An EPG inherits the contracts of its EPG Contract Master, one way only: a contract added to the child is not added to the master; no TCAM saving | EPG |
| **Taboo contract** | Deny rules, applied to the EPG that carries the taboo | Tenant > Security > Contracts > Taboos |

vzAny can consume an inter-VRF contract but cannot provide one. vzAny providing and consuming the same contract creates an any-to-any rule in the VRF. Do not use application-profile scope with vzAny.

When several rules match, the leaf uses the rule **priority**: a lower number wins. At equal priority, deny beats permit or redirect. A specific EPG rule beats a vzAny rule, a specific Layer 4 port beats "any", and a specific destination port beats a specific source port. Selected priorities:

| Priority | Rule |
| --- | --- |
| 5 | Taboo |
| 7 | EPG-to-EPG with specific filter |
| 9 | EPG-to-EPG with default (any) filter |
| 10 to 11 | ESG with vzAny (ESGs use global class IDs) |
| 13 and 14 | EPG to vzAny and vzAny to EPG, specific filter |
| 15 and 16 | EPG to vzAny and vzAny to EPG, default filter |
| 17 | vzAny to vzAny with specific filter |
| 20 | Preferred group permit |
| 21 | Implicit deny (`any_any_any`) |

This excerpt of the Contract Guide example shows how a contract between vzAny (consumer, class ID 0) and EPG DB (provider, class ID 49155) appears on a leaf:

```text
Pod1-Leaf1# show zoning-rule scope 2850817
+---------+--------+--------+----------+---------+---------+---------+-------------------+----------+----------------------+
| Rule ID | SrcEPG | DstEPG | FilterID |   Dir   |  operSt |  Scope  |        Name       |  Action  |       Priority       |
+---------+--------+--------+----------+---------+---------+---------+-------------------+----------+----------------------+
|   4250  |   0    |   0    | implicit | uni-dir | enabled | 2850817 |                   | deny,log |   any_any_any(21)    |
|   4246  |   0    |   0    | implarp  | uni-dir | enabled | 2850817 |                   |  permit  |  any_any_filter(17)  |
|   4215  |   0    | 49155  |    67    | uni-dir | enabled | 2850817 | tenant1:Contract1 |  permit  | any_dest_filter(14)  |
|   4222  | 49155  |   0    |    68    | uni-dir | enabled | 2850817 | tenant1:Contract1 |  permit  |  src_any_filter(13)  |
+---------+--------+--------+----------+---------+---------+---------+-------------------+----------+----------------------+
```

The scope is the VRF identifier. Rules 4215 and 4222 implement Contract1 in both directions. Adding more consumer EPGs adds no new rules, which is why vzAny saves TCAM.

> **Exam trap.** A taboo contract does not permit anything. It only denies, and its priority (5) beats normal contract permits (7 and above). ESGs do not support taboos.

<!-- section: microsegmentation | objectives: 5.1.2 -->
## Microsegmentation inside and across EPGs

**Intra-EPG isolation** (EPG > Policy > General, default "Unenforced") blocks all traffic between endpoints of the same EPG. On a VMware VDS, ACI implements it with private VLANs. If isolated endpoints of the same subnet must still communicate, enable proxy ARP: the leaf answers their ARP requests and routes the traffic, so contracts can filter it. With a UCS fabric interconnect between the leaf and the hosts, configure the private VLANs there too. An **intra-EPG contract** (3.0) is the selective version: endpoints of the EPG talk only through the filters of a contract the EPG provides and consumes to itself. Proxy ARP and private VLANs are then configured automatically.

A **microsegmented EPG** (uSeg EPG) classifies endpoints by attribute instead of by VLAN or port:

- It needs a **base EPG** in the same bridge domain and the same domain. The BD needs a subnet.
- Classification with VM attributes (VM name, guest OS, tag, vNIC, hypervisor) requires a **VMM domain** such as VMware vCenter, because APIC learns these attributes from the virtual machine manager. On a VDS, check "Allow Micro-Segmentation" on the base EPG (unchecked by default). Physical endpoints can be classified by IP or MAC address in a physical domain with static leafs.
- The VRF must use **ingress** policy enforcement.
- Attribute matching is Match Any (OR) or Match All (AND), since 2.3. When an endpoint matches several uSeg EPGs, attribute precedence decides: MAC address (1), IP address (2), vNIC DN (3), VM identifier (4), VM name (5), hypervisor (6), then VMM domain, datacenter, custom attribute, operating system and tag.

**Endpoint security groups** (ESGs, 5.0 and later) separate security from forwarding. An ESG belongs to one **VRF**, not to a bridge domain, so a single ESG can hold endpoints from many subnets.

| | EPG | ESG |
| --- | --- | --- |
| Tied to | One bridge domain | One VRF |
| Membership | VLAN, port, VMM attributes | Selectors: tag (5.2(1)), EPG or external EPG (5.2(1), inherits its contracts), IP subnet (5.0(1)), service EPG (5.2(4)), external subnet and VXLAN BD (6.1(2), for ACI border gateways) |
| Contracts | EPG to EPG | ESG to ESG, L3Out external EPG, in-band EPG or vzAny |
| Not supported | | Contracts with application EPGs or uSeg EPGs; taboos |

Endpoints in the same ESG communicate without a contract by default. To migrate from EPGs, map the EPGs with EPG selectors so that contracts are inherited. The matched EPG must be in the same tenant and VRF as the ESG, can no longer provide or consume new contracts, and takes the ESG pcTag, which can cause a brief traffic disruption. During the migration, use vzAny or the preferred group for traffic between ESGs and EPGs that are not yet migrated.

> **Exam tip.** Choose a uSeg EPG to split one EPG by VM attributes inside one bridge domain. Choose an ESG to group endpoints across bridge domains of a VRF, for example every database server whatever its subnet.

<!-- section: key-points -->
## Key points

- ACI is allow-list: inter-EPG unicast needs a contract (consumer to provider), intra-EPG traffic and BUM do not.
- Contract > subject > filter > entry. Apply Both Directions and Reverse Filter Ports are on by default. Stateful is off.
- Scope: application profile, VRF (default), tenant, global. Inter-VRF needs a non-VRF scope (tenant or global when the EPGs are in different application profiles, global across tenants) plus leaked subnets and is enforced in the consumer VRF.
- vzAny represents all EPGs of a VRF, saves TCAM, and can consume but not provide an inter-VRF contract. The preferred group lets members talk without contracts.
- Lower priority wins: taboo 5, specific EPG rules 7, EPG-vzAny rules 13 to 16, vzAny-to-vzAny 17, implicit deny 21. At equal priority, deny wins.
- Intra-EPG isolation blocks same-EPG traffic (private VLANs, proxy ARP). An intra-EPG contract filters it selectively.
- uSeg EPGs need a base EPG in the same BD, ingress enforcement and, for VM attributes, a VMM domain. MAC and IP attributes have the highest precedence.
- ESGs are VRF-wide security groups built from selectors. They cannot have contracts with EPGs and do not support taboos.
