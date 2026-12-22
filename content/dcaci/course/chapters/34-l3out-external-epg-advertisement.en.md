Chapter 33 brought up the border leaves, the interfaces and the routing adjacency. An adjacency alone carries no traffic: the external routes must reach the other leaves, the bridge domain subnets must be announced to the outside, and an external EPG with a contract must permit the packets. This chapter covers DCACI objective 3.2.2 in that order. Contract mechanics (subjects, filters, scope) are in chapter 16. The options that serve only transit routing or route leaking between VRFs are named so that you recognize them as distractors, but they are outside the exam topic.

<!-- section: four-steps | objectives: 3.2.2 -->
## The four tasks behind a working L3Out

| Task | Where it is configured | If it is missing |
| --- | --- | --- |
| 1. Learn external routes on the border leaf | L3Out protocol or static route | No route anywhere |
| 2. Distribute them to the other leaves | MP-BGP route reflectors, once per fabric | Routes on the border leaf only |
| 3. Advertise internal subnets | Bridge domain subnet scope and L3Out association | External router has no return route |
| 4. Permit the traffic | External EPG subnets and a contract | Routes are correct, packets are dropped |

Tasks 1 to 3 are routing. Task 4 is policy. They are independent: a route can be present in every table while traffic is dropped, and a contract never creates an external route by itself.

<!-- section: route-reflector | objectives: 3.2.2 -->
## MP-BGP route reflectors: external routes inside the fabric

The fabric distributes external routes with MP-BGP in the infra VRF (`overlay-1`). The border leaf redistributes what it learns from OSPF, EIGRP or static routes into BGP, exports it as VPNv4 or VPNv6, and the spines reflect it to the leaves where the VRF is deployed. The redistribution on the border leaf is automatic; the route reflectors are not.

1. In **System > System Settings > BGP Route Reflector**, enter the fabric AS number and add the spines as route reflector nodes.
2. In **Fabric > Fabric Policies > Pods > Policy Groups**, create a pod policy group that uses this BGP route reflector policy.
3. In the pod profile (**Fabric > Fabric Policies > Pods > Profiles**), select that pod policy group.

At least one route reflector per pod is required, and Cisco recommends two for redundancy. The leaves become clients automatically. The same AS number is used for every BGP L3Out of the fabric.

This Cisco example shows an external route on a non-border leaf. It is an iBGP route (distance 200) whose next hop is the TEP address of the border leaf in `overlay-1`:

```text
leaf101# show ip route 172.16.20.1 vrf Prod:Vrf1
172.16.20.1/32, ubest/mbest: 2/0
    *via 10.0.72.64%overlay-1, [200/20], 00:21:24, bgp-65001, internal, tag 65001
```

If the route exists on the border leaf but on no other leaf, check the three steps above first. On a leaf, `show processes | grep bgp` must show state `S`; `NR` (not running) means that the policy did not reach the switch, usually because step 2 or 3 is missing.

> **Exam trap.** The route reflectors are needed even when the L3Out uses only OSPF, EIGRP or static routes. With a BGP L3Out the omission is even more visible: BGP does not start on the switches at all without this policy.

<!-- section: advertise-bd-subnet | objectives: 3.2.2 -->
## Advertising a bridge domain subnet

ACI announces no internal subnet by default. The basic method has three conditions:

1. **Scope of the subnet**: select **Advertised Externally** on the bridge domain subnet (`fvSubnet` with `scope` equal to `public`).
2. **Association**: in **Tenants >** tenant **> Networking > Bridge Domains >** bridge domain **> Policy > L3 Configurations**, add the L3Out to **Associated L3 Outs** (class `fvRsBDToOut`).
3. **Contract** between an EPG of the bridge domain and the external EPG. It makes the APIC install the bridge domain subnet on the border leaf. Without a contract, the subnet exists there only if the border leaf has local endpoints of that bridge domain, and a route that is absent from the table cannot be advertised.

```json
{
  "fvBD": {
    "attributes": { "dn": "uni/tn-Prod/BD-Web", "name": "Web", "unicastRoute": "yes" },
    "children": [
      { "fvRsCtx": { "attributes": { "tnFvCtxName": "VRF1" } } },
      { "fvSubnet": { "attributes": { "ip": "192.168.1.1/24", "scope": "public" } } },
      { "fvRsBDToOut": { "attributes": { "tnL3extOutName": "L3Out-Core" } } }
    ]
  }
}
```

On the border leaf, the subnet appears as a pervasive static route toward the spine proxy. This Cisco output confirms condition 3:

```text
leaf103# show ip route 192.168.1.0/24 vrf Prod:Vrf1
192.168.1.0/24, ubest/mbest: 1/0, attached, direct, pervasive
    *via 10.0.120.34%overlay-1, [1/0], 00:00:06, static
```

Conditions 1 and 2 add the prefix to an internal route map. The subnet is not carried by MP-BGP: each border leaf redistributes its own copy.

| Protocol | How the route map is applied | Consequence |
| --- | --- | --- |
| OSPF, EIGRP | Redistribution route map, shared by the OSPF and EIGRP L3Outs of the same VRF on the leaf | A subnet advertised through one of them is also advertised by the others on that leaf |
| BGP | Outbound route map of the L3Out, applied to all its peers | Each BGP L3Out has its own list |

> **Exam trap.** Associating the L3Out with the bridge domain does nothing if the subnet is not Advertised Externally, and the scope alone does nothing without the association or a route map.

<!-- section: other-advertisement | objectives: 3.2.2 -->
## Route maps, host routes and default routes

**Route map instead of association.** Under the L3Out, open **Route map for import and export route control** and create the profile named `default-export`, with a match rule on the bridge domain prefix. The subnet must still be Advertised Externally. The type decides what else counts:

| Type | Effect |
| --- | --- |
| Match Prefix AND Routing Policy | The route map is combined with the prefixes already allowed by the bridge domain association |
| Match Routing Policy Only | The route map decides alone: bridge domain associations no longer count |

`default-export` works without being attached to anything; the name itself activates it. Cisco recommends using one method consistently rather than mixing them. A `default-export` profile with a deny action, or of the type Match Routing Policy Only without the prefix, is a classic reason for a missing subnet.

**Host routes.** **Advertise Host Routes** on the bridge domain announces a /32 or /128 for each learned endpoint in addition to the subnet. It needs the same three conditions, and only border leaves in the same pod as the endpoint advertise it. The route is withdrawn when the endpoint ages out or moves to another pod.

**Default route.** A **Default Route Leak Policy** on the L3Out advertises a default route to the external routers. **Always** sends it even if the fabric has no default route itself; this option is ignored for BGP. The criteria are **Leak Default Route Only**, which denies every other prefix of the L3Out, bridge domain subnets included, and **Leak Default Route in Addition**.

**Import direction.** By default, all routes received from the external router are accepted. **Route Control Enforcement: Import** on the L3Out, with BGP or OSPF only, limits them to the prefixes marked **Import Route Control Subnet**. Export enforcement is always on.

<!-- section: external-epg | objectives: 3.2.2 -->
## The external EPG: classification by prefix

An external EPG (external network instance profile, `l3extInstP`) represents the hosts behind the L3Out. An application EPG classifies by port and VLAN. An external EPG classifies by IP prefix: a subnet with the scope **External Subnets for the External EPG** maps that prefix to the policy tag (pcTag) of the external EPG. The source address is used for traffic coming in, the destination address for traffic going out.

Path: **Tenants >** tenant **> Networking > L3Outs >** L3Out **> External EPGs >** external EPG.

| Subnet scope | Value in `l3extSubnet` | Purpose |
| --- | --- | --- |
| External Subnets for the External EPG | `import-security` | Classification for contracts. No effect on routing |
| Export Route Control Subnet | `export-rtctrl` | Routes learned from another L3Out may leave here: transit routing |
| Import Route Control Subnet | `import-rtctrl` | Accepts the route when import enforcement is on |
| Shared Route Control Subnet | `shared-rtctrl` | Leaks the external route to another VRF |
| Shared Security Import Subnet | `shared-security` | Classification in another VRF; used together with External Subnets for the External EPG |

```json
{
  "l3extInstP": {
    "attributes": { "dn": "uni/tn-Prod/out-L3Out-Core/instP-Ext-Branches", "name": "Ext-Branches" },
    "children": [
      { "l3extSubnet": { "attributes": { "ip": "10.0.0.0/8", "scope": "import-security" } } },
      { "l3extSubnet": { "attributes": { "ip": "172.16.1.0/30", "scope": "import-security" } } },
      { "fvRsCons": { "attributes": { "tnVzBrCPName": "web-ct" } } }
    ]
  }
}
```

Rules of classification:

- The match is a **longest prefix match in one table per VRF**, not per L3Out. If one external EPG has 10.0.0.0/8 and another has 10.10.0.0/16, a host 10.10.0.1 belongs to the second one, whichever L3Out it arrives on.
- For the same reason, two external EPGs of a VRF cannot contain the same prefix. The APIC raises fault F0467.
- Route control scopes match the exact prefix; the classification scope matches everything inside the prefix.
- An external address that matches no subnet belongs to no external EPG, and its traffic is dropped even if the route is present.

> **Exam trap.** To let external users of 10.20.0.0/16 reach a web EPG, the scope is External Subnets for the External EPG, not Import Route Control Subnet or Export Route Control Subnet. The route control scopes never permit a packet.

<!-- section: default-epg | objectives: 3.2.2 -->
## The 0.0.0.0/0 external EPG and the interface subnet

The option **Default EPG for all external networks** in the wizard creates an external EPG with 0.0.0.0/0. It is convenient with one L3Out, and dangerous with several. The prefix 0.0.0.0/0 does not use the pcTag of its external EPG:

| Direction | pcTag used for 0.0.0.0/0 |
| --- | --- |
| From the fabric to the outside (destination) | 15, reserved |
| From the outside to the fabric (source) | The tag of the VRF, or of the L3Out bridge domain for an SVI |

It is the only prefix that the APIC accepts in several external EPGs of a VRF. All of them then share the same tags, so a contract given to one external EPG can also permit traffic of another one that has no contract. Cisco's recommendation: use 0.0.0.0/0 in one external EPG per VRF at most, with more specific prefixes for the others.

Cisco's classification example shows the difference on a leaf. The default prefix has class 15, the specific prefix has the pcTag of its external EPG:

```text
leaf# show system internal policy-mgr prefix | egrep "tz:tz-VRF_1"
3047430 36 0x24 Up tz:tz-VRF_1 0.0.0.0/0     15    True True False False
3047430 36 0x24 Up tz:tz-VRF_1 172.16.1.0/24 32771 True True False False
```

A second exception concerns the subnets of the L3Out interfaces. By default, directly connected subnets get pcTag 1, which bypasses contracts. Cisco recommends adding the interface subnets to the external EPG explicitly, as the 172.16.1.0/30 entry of the payload above does, so that contracts apply to them.

<!-- section: contracts-direction | objectives: 3.2.2 -->
## Contracts and enforcement direction

The external EPG provides and consumes contracts as any EPG does. When external clients open sessions to servers in the fabric, the application EPG provides the contract and the external EPG consumes it. When servers in the fabric reach an external service, the roles are reversed. Two facts are specific to the L3Out:

- An external EPG is not in an application profile, so a contract with the scope **Application Profile** does not work with it. Within one VRF, use the default scope, VRF.
- The VRF setting **Policy Control Enforcement Direction** chooses the leaf that enforces the contract:

| Direction | Where the rules for L3Out traffic are applied | Note |
| --- | --- | --- |
| Ingress (default) | Always on the non-border leaf, where the application endpoint is connected | Saves policy TCAM on the border leaves |
| Egress | On the border leaf, or on the non-border leaf when the border leaf has not learned the endpoint | Rules are on both; required by Cisco for QoS policies on an L3Out |

The setting changes only traffic to and from L3Outs. Traffic between application EPGs is not affected.

<!-- section: troubleshoot | objectives: 3.2.2 -->
## Finding the missing piece

| Symptom | Most likely cause |
| --- | --- |
| External route on Leaf103 (border) but not on Leaf101 | No route reflector policy, or pod policy group not selected in the pod profile |
| Bridge domain subnet absent from the border leaf table | No contract between an EPG of the bridge domain and the external EPG |
| Subnet in the border leaf table but not on the external router | Not Advertised Externally, or no L3Out association; a deny in `default-export`; stub area |
| Routes correct on both sides, ping fails | External EPG subnet missing or with the wrong scope, or no contract |
| Fault F0467 when adding a subnet to a second external EPG | The same prefix already exists in the VRF |
| External EPG without a contract still reaches servers | 0.0.0.0/0 in two external EPGs of the VRF |

> **Exam tip.** Read the route tables first, in the direction of the packet, then the policy. If both the forward and the return routes exist, stop changing route control scopes and look at the external EPG.

<!-- section: key-points -->
## Key points

- Learn, distribute, advertise, permit: four independent tasks.
- MP-BGP route reflectors on the spines (two per pod recommended) carry external routes to non-border leaves, whatever the external protocol. The policy works only through the pod policy group and pod profile.
- A bridge domain subnet leaves the fabric with Advertised Externally, an L3Out association (or a `default-export` route map), and a contract that installs it on the border leaf.
- External EPGs classify by longest prefix match per VRF with External Subnets for the External EPG; route control scopes act on routes only.
- 0.0.0.0/0 uses reserved tags: one external EPG per VRF at most. Add the L3Out interface subnets explicitly.
- Default enforcement direction: ingress, on the non-border leaf.
