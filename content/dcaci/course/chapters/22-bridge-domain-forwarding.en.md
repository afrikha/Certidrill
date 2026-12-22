Three bridge domain settings decide how the fabric handles most packets: **unicast routing**, **Layer 2 unknown unicast** and **ARP flooding**. This chapter explains what each one does to a packet, how they depend on each other, which combination fits which requirement, and what happens when you change them in production.

Topology for the chapter: tenant `Prod`, VRF `VRF1`. `BD-Web` (gateway 10.1.1.254/24) has hosts attached directly to Leaf101 and Leaf103. `BD-Legacy` extends VLAN 20 of an existing switched network that connects to Leaf102 and Leaf104. The spines are Spine201 and Spine202.

<!-- section: settings-map | objectives: 2.2.1, 2.2.2, 2.2.3 -->
## Where the settings are and their defaults

Open **Tenants > tenant > Networking > Bridge Domains > bridge domain > Policy**. The **General** tab holds the Layer 2 options, the **L3 Configurations** tab holds unicast routing and the subnets.

| Setting | Values | Default | Attribute of class `fvBD` |
| --- | --- | --- | --- |
| Unicast Routing | Enabled, disabled | Enabled | `unicastRoute`: `yes`, `no` |
| L2 Unknown Unicast | Hardware Proxy, Flood | Hardware Proxy | `unkMacUcastAct`: `proxy`, `flood` |
| ARP Flooding | Enabled, disabled | Disabled | `arpFlood`: `yes`, `no` |
| Limit IP Learning To Subnet | Enabled, disabled | Enabled | `limitIpLearnToSubnets`: `yes`, `no` |
| L3 Unknown Multicast Flooding | Flood, Optimized Flood | Flood | `unkMcastAct`: `flood`, `opt-flood` |
| Multi Destination Flooding | Flood in BD, Flood in Encapsulation, Drop | Flood in BD | `multiDstPktAct`: `bd-flood`, `encap-flood`, `drop` |

The defaults are those of a bridge domain created through the API without the attribute. **Unknown unicast** and **ARP** have their own setting. Other broadcast, Layer 2 multicast and link-local traffic follows Multi Destination Flooding.

<!-- section: unicast-routing | objectives: 2.2.1 -->
## Unicast routing

Unicast routing makes the bridge domain a Layer 3 segment. Its effect depends on whether a subnet is configured:

| Unicast Routing | Subnet | Gateway in the fabric | IP learning | ARP glean | Use |
| --- | --- | --- | --- | --- | --- |
| Enabled | Yes | Yes | Yes | Yes | Normal case: ACI is the default gateway |
| Enabled | No | No | Yes, from ARP, if Limit IP Learning To Subnet is cleared | No | Not recommended |
| Disabled | Any | No, the subnet is not pushed to the leafs | No, MAC only | No | Gateway outside ACI |

With routing and a subnet, each leaf that hosts the bridge domain gets the same gateway address on a **pervasive SVI** (anycast gateway). A host always finds its gateway on its own leaf, and a move to another leaf does not change it. Routing between two bridge domains of a VRF takes place on the ingress leaf when the destination is known, or through the spine proxy when it is not.

**When to disable it.** Disable unicast routing when the default gateway is a firewall or router outside the fabric and ACI only switches. Leaving it enabled in that design is a classic mistake: the leafs learn the IP addresses of the hosts. A packet that another bridge domain routes toward one of these hosts can then go directly to it, and **bypass the external gateway**. If the gateway is a firewall, it sees only one direction of the session.

Side effects of disabling it:

- ARP is **always flooded**, whatever the ARP Flooding setting says.
- Endpoints have a MAC only: no host tracking and no glean.
- The learned IP addresses of the bridge domain are flushed.

> **Exam trap.** IP learning depends on **unicast routing**, not on the subnet. A bridge domain without a subnet but with unicast routing enabled still learns IP addresses from ARP when Limit IP Learning To Subnet is cleared.

<!-- section: unknown-unicast | objectives: 2.2.2 -->
## Layer 2 unknown unicast

This setting applies when a leaf receives a bridged frame whose destination MAC is not in its endpoint table.

| | Hardware Proxy | Flood |
| --- | --- | --- |
| Where the frame goes | To the anycast proxy TEP of the spines | To all the leafs with the bridge domain, on a multicast tree rooted in the spines |
| MAC known in COOP | The spine sends the frame to the egress leaf | COOP is not used |
| MAC unknown in COOP | The spine **drops** the frame | The frame still reaches the host through flooding |
| Fits | Directly attached hosts that talk, routing and subnet enabled | External Layer 2 networks, silent hosts, Layer 2-only bridge domains |

**Why hardware proxy needs an up-to-date database.** Suppose that a server is silent for a long time and its entry ages out, while a client still has the server MAC in its ARP cache. The client sends a unicast frame, no ARP request is sent, and the spine drops the frame. Unicast routing with a subnet avoids this: the leaf tracks each IP endpoint with ARP before the entry expires. If you use hardware proxy without unicast routing, make the local endpoint aging interval longer than the ARP timeout of the servers.

**Why an external Layer 2 network needs flood.** In `BD-Legacy`, the active path to the external switches is Leaf102. The link fails and spanning tree opens the path through Leaf104. Leaf102 clears its endpoints, but the servers in the fabric keep their ARP entries and continue to send unicast frames. With hardware proxy, these frames are dropped until the external hosts speak again. With flood, they reach Leaf104.

With Flood, also select **Clear Remote MAC Entries**. When the port with the active path goes down, the fabric then removes the endpoints on the local leaf **and** the remote MAC entries on the other leafs. Without the option, the other leafs keep sending to Leaf102 until the remote entries expire.

> **Exam trap.** Hardware proxy does not mean "flood if the spine does not know". The spine drops unknown MAC addresses. ARP glean helps only for an IP address, in a bridge domain with unicast routing and a subnet.

> **Exam tip.** Storm control for unknown unicast has an effect only in a bridge domain in flood mode. In hardware proxy mode there is no unknown unicast flooding to limit.

<!-- section: arp-flooding | objectives: 2.2.3 -->
## ARP flooding

With ARP Flooding **enabled**, a broadcast ARP request is flooded in the whole bridge domain, as in a traditional network. With ARP Flooding **disabled** and unicast routing enabled, the leaf reads the **target IP address** in the ARP payload and forwards the request like a routed unicast packet:

1. The target IP is in the endpoint table of the leaf: the request goes directly to the right port or egress leaf.
2. The target IP is unknown: the request goes to the spine proxy.
3. COOP knows the IP: the spine sends the request to the egress leaf.
4. COOP does not know the IP: the fabric triggers **ARP glean**. The leafs with the subnet send their own ARP request from the bridge domain SVI. The target answers, the fabric learns it, and the next request of the client succeeds.

Requests for the gateway address are answered by the local leaf in both modes.

**When you need ARP flooding.** A **gratuitous ARP** announces a new IP-to-MAC mapping to all hosts of the segment. In unicast mode it is not delivered to every host, so their ARP caches stay wrong. Enable ARP Flooding for:

- clusters with a floating IP address, where the active node changes and the MAC changes with it;
- high-availability pairs of firewalls or load balancers that announce a failover with gratuitous ARP;
- NIC teaming modes that move an IP address to another MAC;
- a bridge domain extended to an external Layer 2 network.

The cost is ordinary ARP broadcast traffic, limited to the bridge domain.

**EP Move Detection Mode (GARP based detection)** in the **L3 Configurations** tab is a different option. It makes the leaf CPU process a gratuitous ARP to detect an IP address that moves to another MAC on the **same interface**. It needs ARP flooding, is disabled by default, and brings nothing on current leafs while IP data-plane learning is enabled. Enable it when learning is disabled **per subnet or per host**: gratuitous ARP packets no longer teach addresses in that case.

> **Exam trap.** Clearing ARP Flooding has no effect when unicast routing is disabled. "ARP flooding is off, but ARP requests still reach every port" is the symptom of a Layer 2-only bridge domain.

<!-- section: multidestination | objectives: 2.2.2, 2.2.3 -->
## The scope of flooding

Flood in BD sends a frame to all ports of the bridge domain, **across all its EPGs and VLANs**. The EPG is a security boundary, not a broadcast domain. Two exceptions and one option matter:

- **Spanning tree BPDUs** are never flooded in the whole bridge domain. They stay in the encapsulation VLAN they arrived on.
- **Unknown Layer 3 multicast** is a group with no IGMP report on the leaf. With Optimized Flood, this traffic goes only to multicast router ports. IGMP snooping is enabled by default.
- **Flood in Encapsulation** limits flooding to the ports with the same encapsulation VLAN from the same VLAN pool. It is used to merge several existing VLANs into one bridge domain and one subnet without merging their broadcast traffic. It can be set on the bridge domain or on selected EPGs.

Requirements of Flood in Encapsulation:

| Setting | Required value |
| --- | --- |
| Unicast routing and subnet | Enabled and configured, for traffic between the VLANs of the subnet (ACI answers with proxy ARP) |
| ARP Flooding | Enabled: ARP unicast mode cannot be used |
| MAC addresses | Unique across the VLANs of the bridge domain |
| VLAN pools | Different pools for different bridge domains |
| Microsegmentation | Not compatible |

<!-- section: combinations | objectives: 2.2.1, 2.2.2, 2.2.3 -->
## Choosing the combination

| Requirement | Unicast routing | L2 unknown unicast | ARP flooding | Also |
| --- | --- | --- | --- | --- |
| Hosts attached to the leafs, ACI is the gateway | Enabled, with subnet | Hardware Proxy | Disabled, or enabled if teaming or floating IP | Limit IP Learning To Subnet |
| Cluster or firewall pair with a floating IP address | Enabled, with subnet | Hardware Proxy | **Enabled** | |
| VLAN extended to external switches, gateway still outside | Disabled | **Flood** | Enabled | Clear Remote MAC Entries |
| Same network after the gateway moves to ACI | Enabled, with subnet | **Flood** | Enabled | Clear Remote MAC Entries |
| Firewall is the gateway of the hosts | **Disabled** | Flood | Enabled | |
| Several existing VLANs merged in one subnet | Enabled, with subnet | Flood | Enabled | Flood in Encapsulation |

The network-centric migration follows rows 3 and 4: extend the VLAN first, then move the gateway into the fabric. When the external switches are gone, the bridge domain can change to hardware proxy.

A REST payload for row 4, posted to `/api/mo/uni/tn-Prod.json`:

```json
{
  "fvBD": {
    "attributes": {
      "name": "BD-Legacy",
      "unicastRoute": "yes",
      "unkMacUcastAct": "flood",
      "arpFlood": "yes",
      "limitIpLearnToSubnets": "yes"
    },
    "children": [
      { "fvRsCtx": { "attributes": { "tnFvCtxName": "VRF1" } } },
      { "fvSubnet": { "attributes": { "ip": "10.1.20.254/24" } } }
    ]
  }
}
```

<!-- section: changes | objectives: 2.2.1, 2.2.2, 2.2.3 -->
## Changing the settings in production

Many bridge domain changes make the leafs remove MAC and IP entries. Plan them in a maintenance window.

| Change | Effect |
| --- | --- |
| Flood to Hardware Proxy | The bridge domain VNID differs between the two modes, so the endpoints are flushed. Hosts that still have valid ARP entries send unicast frames that the spine drops, until each destination has spoken again |
| Any change of L2 Unknown Unicast | Interfaces to devices attached to the EPGs of the bridge domain go down and up |
| Unicast Routing disabled | The IP endpoints of the bridge domain are flushed, and the gateway disappears from the leafs |

The design guide recommends starting with hardware proxy and changing to flood later if necessary. After a change to hardware proxy, pinging the hosts from a script repopulates the endpoint database.

<!-- section: verify | objectives: 2.2.1, 2.2.2, 2.2.3 -->
## Verification and symptoms

Read the settings of a bridge domain on the APIC with `moquery -c fvBD -f 'fv.BD.name=="BD-Web"'`: the output lists the attributes of the first table. On a leaf, `show ip interface brief` with the VRF shows the pervasive SVI, and `show endpoint ip` shows what was learned.

| Symptom | Likely cause |
| --- | --- |
| Endpoints have a MAC but no IP address | Unicast routing disabled, or the address is outside the subnets (Limit IP Learning To Subnet) |
| Traffic to a silent host fails in a Layer 2-only bridge domain | Hardware proxy with no COOP entry: use Flood |
| Traffic fails for some minutes after a cluster failover | ARP flooding disabled: the hosts did not receive the gratuitous ARP |
| Traffic to external hosts fails for some minutes after a spanning tree change | Hardware proxy, or Flood without Clear Remote MAC Entries |
| A firewall that is the gateway sees only half of the sessions | Unicast routing left enabled on the Layer 2-only bridge domain |

<!-- section: key-points -->
## Key points

- Defaults: unicast routing enabled, unknown unicast to hardware proxy, ARP flooding disabled, multidestination traffic flooded in the bridge domain.
- Unicast routing with a subnet gives the anycast gateway, IP learning, host tracking and ARP glean. Disable it when the gateway is outside ACI.
- Hardware proxy sends unknown MAC addresses to the spines, which drop them if COOP has no entry. Flood does not use COOP.
- Without ARP flooding, ARP is forwarded as unicast to the target IP address. This works only with unicast routing.
- Enable ARP flooding when gratuitous ARP must reach all hosts: floating IP addresses, clusters, some teaming modes.
- Bridge domain connected to an external Layer 2 network: Flood, ARP flooding and Clear Remote MAC Entries.
- Flood in Encapsulation limits flooding to one VLAN and requires ARP flooding, unicast routing and a subnet.
- Changing the unknown unicast mode flushes endpoints and interrupts traffic.
