In a classic network, one VLAN does three jobs: it is the broadcast domain, it carries the subnet, and it is the security boundary. ACI splits them. The bridge domain is the Layer 2 domain and holds the gateways; the endpoint group (EPG) is the security group; the VLAN is only a way to recognize a frame on a port. This chapter covers DCACI objectives 1.6.4 (bridge domain) and 1.6.5 (endpoint groups). The effect of each bridge domain setting on packets is in chapter 22, and the binding of EPGs to ports in chapter 32.

<!-- section: bridge-domain-role | objectives: 1.6.4 -->
## What a bridge domain is

A bridge domain (`fvBD`) defines a unique Layer 2 MAC address space, and a flood domain when flooding is enabled. It is a tenant object and can span every leaf of the fabric without any VLAN being extended between them, because the fabric identifies it by its VXLAN network identifier.

| Relation | Rule |
| --- | --- |
| Bridge domain to VRF | Exactly one VRF, mandatory even for a Layer 2 only bridge domain |
| Bridge domain to subnets | Zero, one or several; at least one unless the bridge domain is Layer 2 only |
| Subnet to bridge domain | A subnet is contained in a single bridge domain |
| EPG to bridge domain | Exactly one; a bridge domain can serve many EPGs |

Several EPGs of the same bridge domain share its subnets and its flood domain, yet they stay separate security groups.

> **Exam trap.** Contracts filter unicast traffic between EPGs. With the default flooding setting, broadcast frames still reach all the EPGs of the bridge domain.

<!-- section: subnets-gateway | objectives: 1.6.4 -->
## Subnets and the pervasive gateway

A subnet (`fvSubnet`) is entered as a **gateway address with its mask**, for example `10.10.10.1/24`. ACI turns it into a pervasive gateway: a switch virtual interface present, with the same IP address and the same MAC address, on every leaf where the bridge domain is deployed. The first hop is always the local leaf, and no first-hop redundancy protocol such as HSRP is involved. The default gateway MAC address of a bridge domain is `00:22:BD:F8:19:FF`.

Two conditions make the gateway work: the subnet exists, **and** Unicast Routing is enabled on the bridge domain. A subnet on a bridge domain without unicast routing does not route.

The subnet carries scope options:

| Option in the GUI | API value of `scope` | Meaning |
| --- | --- | --- |
| None checked (default) | `private` | The subnet stays inside its VRF and is not announced outside |
| Advertised Externally | `public` | The subnet may be advertised to external routers through an L3Out |
| Shared between VRFs | `shared` | The subnet can be leaked to other VRFs for shared services; combines with either of the other two |

**Advertised Externally** is not sufficient: the bridge domain must also be associated with the L3Out (or a route map must match the subnet), and a contract is needed with the external EPG (chapter 34).

> **Exam trap.** The "Private to VRF" checkbox of older documents is hidden in recent releases: a subnet that is not Advertised Externally is private.

<!-- section: subnet-under-epg | objectives: 1.6.4, 1.6.5 -->
## Subnet under the bridge domain or under the EPG

A subnet normally belongs under the bridge domain; one under an EPG is for special cases:

| Placement | Use |
| --- | --- |
| Bridge domain | The default gateway of the endpoints, in all ordinary designs |
| EPG, with **No Default SVI Gateway** | The provider side of a shared service between VRFs: the subnet is used to leak the route and classify the provider, not as a gateway |

Cisco recommends keeping the gateway on the bridge domain even when the same subnet is repeated under a provider EPG.

<!-- section: bridge-domain-settings | objectives: 1.6.4 -->
## The settings on a bridge domain

Bridge domains are created under **Tenants > tenant > Networking > Bridge Domains**. Memorize the defaults; chapter 22 explains what each one does to traffic.

| Setting | Default | In one line |
| --- | --- | --- |
| L2 Unknown Unicast | Hardware Proxy | Unknown destination MAC: ask the spine, or **Flood** |
| ARP Flooding | Disabled | ARP requests can be sent as unicast when unicast routing is on |
| Unicast Routing | Enabled | Allows the gateway function and IP address learning |
| Limit IP Learning to Subnet | Enabled | Learn an IP address only if it belongs to a subnet of the bridge domain |
| Multi Destination Flooding | Flood in BD | Scope of broadcast, Layer 2 multicast and link-layer frames; alternatives are Flood in Encapsulation and Drop |
| IGMP snooping | Enabled | Sends multicast only to ports with receivers. Without a multicast router (PIM), the segment needs a **querier**: enable it in the IGMP snooping policy and set **Querier IP** on a subnet |

Three usual profiles:

| Need | Typical bridge domain |
| --- | --- |
| Routed workloads, gateway in ACI | One or more subnets, Unicast Routing on, Hardware Proxy |
| Gateway still outside ACI, migration from a classic network | No active gateway, L2 Unknown Unicast set to Flood, ARP Flooding on |
| Very many VLANs on a leaf, bridging only | Scaled L2 Only mode (formerly legacy mode): one EPG and one VLAN per bridge domain, no routing, no contracts |

Changing the unknown unicast mode on a live bridge domain flushes the endpoints already learned: do it in a maintenance window.

> **Exam tip.** An existing Layer 2 domain connected to ACI usually calls for unknown unicast flooding, because silent hosts behind the external switches may not yet be known to the spine proxy.

<!-- section: epg-role | objectives: 1.6.5 -->
## What an endpoint group is

An EPG is a collection of endpoints that share the same policy requirements. Policies are applied to the EPG, never to an individual endpoint, and an endpoint belongs to one EPG at a time. Each EPG receives a class ID (also called pcTag), and this number, not the IP address, is what contract rules compare.

| Type | Class | Members |
| --- | --- | --- |
| Application EPG | `fvAEPg` | Servers and virtual machines, in an application profile |
| Microsegmentation (uSeg) EPG | `fvAEPg` with attributes | Endpoints selected by MAC address, IP address or virtual machine attributes |
| Layer 3 external EPG | `l3extInstP` | External prefixes behind an L3Out |
| Layer 2 external EPG | `l2extInstP` | Endpoints behind an L2Out |
| Management EPG | `mgmtInB`, `mgmtOoB` | In-band and out-of-band management |

By default, endpoints **inside** an EPG communicate freely, on any leaf; **between** EPGs, unicast needs a contract, even in the same subnet.

An EPG is created by right-clicking **Application EPGs** under **Tenants > tenant > Application Profiles > profile**; the name and the bridge domain are the essential fields. Two EPGs in one bridge domain, posted to `/api/mo/uni.json`:

```json
{
  "fvTenant": {
    "attributes": { "name": "ExampleCorp" },
    "children": [
      { "fvBD": {
          "attributes": { "name": "BD_Prod", "unicastRoute": "yes", "arpFlood": "no" },
          "children": [
            { "fvRsCtx": { "attributes": { "tnFvCtxName": "Prod" } } },
            { "fvSubnet": { "attributes": { "ip": "10.10.10.1/24", "scope": "public" } } }
          ] } },
      { "fvAp": {
          "attributes": { "name": "Store" },
          "children": [
            { "fvAEPg": { "attributes": { "name": "Web" }, "children": [
              { "fvRsBd": { "attributes": { "tnFvBDName": "BD_Prod" } } } ] } },
            { "fvAEPg": { "attributes": { "name": "App" }, "children": [
              { "fvRsBd": { "attributes": { "tnFvBDName": "BD_Prod" } } } ] } }
          ] } }
    ]
  }
}
```

Both use the gateway `10.10.10.1`; `Web` cannot reach `App` without a contract.

<!-- section: endpoint-classification | objectives: 1.6.5 -->
## How an endpoint gets into an EPG

| Method | What identifies the endpoint | Typical use |
| --- | --- | --- |
| Static port | Leaf interface, port channel or vPC, plus VLAN | Bare-metal servers, external switches |
| Static leaf | VLAN on the whole leaf | A leaf fully dedicated to one kind of host |
| EPG on the AAEP | VLAN on all interfaces that use the AAEP | The same VLAN on many ports |
| VMM domain | Port group created by APIC for the EPG | Virtual machines |
| uSeg attributes | MAC, IP or virtual machine attribute | Finer groups inside a base EPG |
| External prefix | Longest prefix match on the source or destination address | Traffic through an L3Out |

With a static binding, the IP address plays no part: port and VLAN decide. Moving a server to another EPG therefore means changing its VLAN or its binding. Endpoint security groups (chapter 17) remove that constraint.

The tenant side is only half of the configuration. The EPG must be associated with a **domain**, the domain's VLAN pool must contain the VLAN, and the domain must reach the port through the AAEP and the policy group (chapter 13). When one link is missing, the VLAN is not deployed and APIC raises a fault on the EPG.

> **Exam trap.** The EPG-to-domain association does not put a physical server in the EPG. It allows the EPG to use the VLANs of the domain; a static binding or an AAEP binding is still needed.

<!-- section: epg-vlan-rules | objectives: 1.6.5 -->
## EPG and VLAN mapping rules

A VLAN ID is local to the leaf (or to the port), so its number does not have to match across the fabric. With the default interface VLAN scope, **Global**:

| Case | Allowed? |
| --- | --- |
| The same EPG with VLAN 10 on `Leaf101` and VLAN 20 on `Leaf102` | Yes |
| The same EPG with two VLANs on different ports of one leaf | Yes |
| The same EPG with two VLANs on the same port, through one physical domain | No |
| VLAN 10 for EPG `Web` on `Leaf101` and for EPG `App` on `Leaf102` | Yes |
| VLAN 10 for EPG `Web` and for EPG `App` on the same leaf | No, whether or not the bridge domains differ |

The last case becomes possible with the VLAN scope **Port Local** on the interfaces, under strict conditions: the two EPGs are in **different** bridge domains, on different ports, and the ports use different physical domains with different VLAN pools. Two EPGs of the same bridge domain can never share a VLAN on a leaf.

Cisco recommends unique VLANs per EPG in a bridge domain, because EPGs that reuse a VLAN on different leaves share its flood domain for BPDUs.

<!-- section: epg-options | objectives: 1.6.5 -->
## Options that change EPG behavior

| Option | Default | Effect |
| --- | --- | --- |
| Intra EPG Isolation | Unenforced | **Enforced** blocks traffic between endpoints of the same EPG; contracts with other EPGs still work |
| Preferred Group Member | Exclude | **Include** lets the EPG talk without contracts to the other members (chapter 16) |
| Shutdown | Off | Removes the EPG's VLANs and policy entries from the leaves while keeping its configuration on APIC |

<!-- section: design-styles | objectives: 1.6.4, 1.6.5 -->
## Network-centric and application-centric designs

| | Network-centric | Application-centric |
| --- | --- | --- |
| Mapping | 1 bridge domain = 1 EPG = 1 VLAN | Several EPGs per bridge domain |
| EPG meaning | A former VLAN | An application tier or a security zone |
| Contracts | Often open: vzAny, preferred group or unenforced VRF | Specific, between tiers |

A fabric can begin with the first and evolve toward the second. Adding EPGs to a bridge domain requires no new subnet: security groups and addressing are independent.

<!-- section: key-points -->
## Key points

- A bridge domain is a Layer 2 domain attached to one VRF; it holds the subnets. An EPG is a security group attached to one bridge domain.
- The gateway is pervasive: same IP and MAC address on every leaf where the bridge domain is present. It needs a subnet and Unicast Routing.
- Subnets are private by default; Advertised Externally and Shared between VRFs are explicit choices, and the first also needs an L3Out association and a contract.
- Keep subnets on the bridge domain. A subnet under an EPG is mainly for the provider of a shared service, with No Default SVI Gateway.
- Defaults: Hardware Proxy, ARP Flooding off, Unicast Routing on, Limit IP Learning to Subnet on, Flood in BD.
- Endpoints of one EPG talk freely; endpoints of two EPGs need a contract, even in the same subnet.
- Physical endpoints are classified by port and VLAN, virtual machines by the VMM domain, external addresses by prefix.
- With the Global VLAN scope, one VLAN maps to one EPG on a given leaf, and can map to another EPG on another leaf.
