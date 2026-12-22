Access policies decide what a leaf port can do: its speed, its discovery protocols, its bundle and the VLANs it may carry. Fabric policies decide how the inside of the fabric behaves: leaf-to-spine ports, time, route reflectors. Tenants depend on both, because an EPG can't use a port that access policies don't prepare. This chapter covers objectives 1.5.1 (access) and 1.5.2 (fabric): the chain of objects, port channels and vPC, pod policies, and how to find the missing link.

<!-- section: access-or-fabric | objectives: 1.5.1, 1.5.2 -->
## Access policies or fabric policies

| | Access policies | Fabric policies |
| --- | --- | --- |
| Menu | **Fabric > Access Policies** | **Fabric > Fabric Policies** |
| Ports | Leaf ports toward servers, routers, firewalls, switches, APICs, FEX | Ports between leaves and spines |
| Typical content | VLAN pools, domains, AAEPs, link level, CDP, LLDP, LACP, vPC | NTP, SNMP, BGP route reflector, IS-IS and COOP in pod policies, DNS, monitoring |
| Class root | `infraInfra` (`uni/infra`) | `fabricInst` (`uni/fabric`) |

Both use the same logic: **policies** (one setting each) go into a **policy group**, and **profiles** with **selectors** say where the group applies.

> **Exam trap.** The boundary is the role of the port, not its location. A server port and an L3Out port on a leaf are both configured with access policies. NTP is a fabric policy even though leaves with servers use it.

<!-- section: access-policy-chain | objectives: 1.5.1 -->
## The access policy chain

| Object | Class | Question it answers |
| --- | --- | --- |
| VLAN pool | `fvnsVlanInstP` | Which VLAN IDs? |
| Domain | `physDomP`, `vmmDomP`, `l3extDomP`, `l2extDomP`, `fcDomP` | For which kind of attachment? |
| AAEP | `infraAttEntityP` | On which group of interfaces are these domains allowed? |
| Interface policy group | `infraAccPortGrp`, `infraAccBndlGrp` | With which port settings? |
| Interface profile and selector | `infraAccPortP`, `infraHPortS` | On which port numbers? |
| Switch profile and selector | `infraNodeP`, `infraLeafS` | On which leaves? |

The relations go in this direction: the domain points to **one** VLAN pool; the AAEP points to one or more domains; the policy group points to **one** AAEP; the port selector points to a policy group; the switch profile points to interface profiles.

The AAEP sits in the middle. One side is "who and which VLANs", the other is "where and how". It **allows** VLANs on ports but doesn't deploy them: a VLAN is programmed only when an EPG or an L3Out uses it on the port.

This payload builds the first half, for a static pool of VLANs 1000 to 1099. The physical domain, posted to `/api/mo/uni.json` once the pool exists, refers to the pool by DN, and the DN of a pool includes its allocation mode:

```json
{ "physDomP": {
    "attributes": { "name": "servers-phys" },
    "children": [
      { "infraRsVlanNs": { "attributes": {
          "tDn": "uni/infra/vlanns-[servers-pool]-static" } } }
    ] } }
```

> **Exam trap.** Creating an AAEP and a policy group isn't enough. If the domain isn't in the AAEP, or the EPG isn't associated with the **same** domain, the port and the EPG have no domain in common and the APIC raises fault F0467.

<!-- section: vlan-pools-domains | objectives: 1.5.1 -->
## VLAN pools, domains and AAEPs

| Allocation | Used for |
| --- | --- |
| **Static** | VLANs you type yourself: static ports, L3Out, bare-metal servers |
| **Dynamic** | VLANs the APIC picks: VMM integration. A dynamic pool can include a static block for VLANs you want to choose |

| Domain | Attached to |
| --- | --- |
| Physical | Bare-metal servers, and hypervisors without VMM integration |
| VMM | Virtual networking of an integrated vCenter or other controller |
| External routed (L3) | L3Out |
| External bridged (L2) | L2Out |
| Fibre Channel | FCoE and Fibre Channel |

Several domains can share a pool. An AAEP can hold several domains, which is how one hypervisor port accepts both a VMM domain and a physical domain.

An AAEP can also deploy an EPG on every port that uses it (chapter 32), and it carries the **Enable Infrastructure VLAN** option, for devices that must receive the infra VLAN.

**Overlapping pools.** When an EPG uses two domains whose *different* pools contain the same VLAN, each leaf may choose a different internal segment (FD VNID) for that VLAN. Endpoint synchronization between vPC peers can then fail, and BPDUs may not cross the fabric. Two domains that share *one* pool are safe.

Two options in **System > System Settings > Fabric Wide Setting** protect you:

| Option | Effect |
| --- | --- |
| **Enforce EPG VLAN Validation** | Rejects domains with overlapping pools on one EPG. Can't be enabled while an overlap exists |
| **Enforce Domain Validation** | A static port isn't deployed unless the EPG has a domain that contains the VLAN. **Can't be disabled** afterward |

> **Exam trap.** By default, F0467 for a missing domain doesn't always stop traffic: the VLAN may still be deployed. Enabling Enforce Domain Validation on an existing fabric can therefore cut traffic that "worked" by accident. Fix the faults first.

<!-- section: policy-groups | objectives: 1.5.1 -->
## Interface policies and policy groups

An interface policy holds one feature: link level, CDP, LLDP, port channel, storm control, MCP, L2 interface. Cisco advises creating explicit named policies, such as `CDP_Enabled` and `CDP_Disabled`, instead of editing `default`. If the group names no policy, the default applies: LLDP on, CDP off, speed inherited from the transceiver.

> **Exam trap.** Never modify the **default LLDP** policy. Switches use it to boot and discover the fabric.

There are three types of leaf policy group, and choosing the wrong one is a classic question:

| Type | Reuse | Class and attribute |
| --- | --- | --- |
| Leaf access port | On as many ports as you want | `infraAccPortGrp` |
| Port channel (PC) | **One group per port channel** | `infraAccBndlGrp`, `lagT="link"` |
| vPC | **One group per vPC** | `infraAccBndlGrp`, `lagT="node"` |

For a PC or vPC, the policy group **is** the bundle. All ports of a leaf that use the same PC group join the same port channel; all ports of a leaf pair that use the same vPC group join the same vPC. The number of the port channel is chosen by the switch, so give the group a meaningful name such as `vpc-esxi01`.

The port channel policy sets the mode. LACP Active is the usual choice, and Static Channel – Mode On is for devices without LACP. With LACP, a port that receives no LACP frames is suspended. For a server that must boot over the network before its bundle exists, remove **Suspend Individual Port** from the policy.

> **Exam trap.** Two servers, each dual-homed with its own vPC, and one vPC policy group for both: the leaves try to bundle links that go to different hosts. Create a second policy group, not a second protection group.

<!-- section: profiles-interface-configuration | objectives: 1.5.1 -->
## Applying a group to ports

| Method | How it works |
| --- | --- |
| **Profiles and selectors** | A switch profile selects nodes, an interface profile selects ports, and each port selector points to a policy group |
| **Interface configuration** (per-port, from 6.0(1)) | You choose the node, the port and the policy group. One object, `infraPortConfig`, replaces the four others |

Cisco recommends the second method. It is reached from **Fabric > Access Policies > Interface Configuration**, from **Quick Start > Configure Interfaces**, or from the **Interface** tab of a switch in the inventory. The APIC then maintains its own read-only profiles. When you configure a port that belongs to an old profile, it is moved automatically; if its selector covers several nodes, configure that port on all of them at once, or validation blocks the change.

With profiles, the usual design is one switch profile and one interface profile per leaf, plus one of each per vPC pair. To give one port of a wide selector a different group, use an **interface override** instead of splitting the selector.

> **Exam tip.** If an exhibit shows a policy group that exists but no port takes its settings, look for a missing selector, an interface profile not attached to a switch profile, or a wrong node ID.

<!-- section: vpc-protection-groups | objectives: 1.5.1 -->
## vPC protection groups

A vPC in ACI needs two things: a pair of leaves and a vPC policy group on their ports. The pair is an **Explicit vPC Protection Group**, created in **Policies > Switch > Virtual Port Channel default** with a name, a logical pair ID and two switches.

| Feature | NX-OS | ACI |
| --- | --- | --- |
| Peer link | Required | **None**: the fabric replaces it |
| Peer keepalive | Dedicated path | None: reachability of the peer through IS-IS |
| Synchronization | Cisco Fabric Services | ZeroMQ messages through the fabric |
| Shared address | vPC virtual IP you configure | Virtual IP taken from the TEP pool, an anycast TEP |

Rules to remember:

- A leaf belongs to **one** pair at most, and a pair has exactly two leaves, never spines.
- The two leaves must be of compatible hardware generations: first-generation models pair only with each other, and all later models can be mixed.
- The port numbers can differ on the two leaves. Only the policy group must be the same.
- One protection group serves all the vPCs of the pair.

A port of a vPC pair that isn't in a vPC is an **orphan port**. Its endpoints are synchronized between the peers too.

> **Exam trap.** The vPC path doesn't appear in the list when you bind an EPG. The policy group exists, so check the protection group and that both leaves have a port in the group.

<!-- section: fabric-pod-policies | objectives: 1.5.2 -->
## Fabric policies and pod policies

Under **Fabric > Fabric Policies**, switch and interface policies apply to fabric ports, and **pod policies** apply to all nodes of a pod.

| Pod policy | Manual configuration needed? |
| --- | --- |
| Date and Time (NTP) | Yes |
| BGP Route Reflector | Yes |
| SNMP | Yes |
| MACsec | Yes, if used |
| IS-IS, COOP, Management Access | No, the defaults work |

A pod policy has no effect until it is attached:

1. Create the policy, for example **Policies > Pod > Date and Time**, with its NTP providers and the management EPG used to reach them.
2. Create or edit a **pod policy group** (**Pods > Policy Groups**) and select the policy.
3. Select the policy group in the **pod profile** (**Pods > Profiles**).

This is needed even in a fabric with a single pod.

The **BGP route reflector** is the pod policy the exam prefers. In **System > System Settings > BGP Route Reflector**, enter the autonomous system number of the fabric and add spine nodes, at least two per pod for redundancy. Until it is configured and applied, no BGP process runs in the fabric: the border leaf learns external routes, but the other leaves never receive them.

> **Exam trap.** "The L3Out neighbor is up, the border leaf has the routes, and Leaf103 doesn't." The first suspects are the route reflector policy and its attachment to the pod policy group and profile, not the contract.

Other fabric-wide settings are found under **System > System Settings**, including **Port Tracking**. When a leaf loses its uplinks, port tracking brings down its server ports, so that a server in active-standby teaming moves to the other leaf. vPC ports already behave this way.

<!-- section: troubleshooting-chain | objectives: 1.5.1, 1.5.2 -->
## Finding the missing link

Fault **F0467** on an EPG says that a port and VLAN couldn't be configured as asked. The text tells you where to look:

| Text of the fault | Meaning | Check |
| --- | --- | --- |
| `invalid-vlan`, with or without `invalid-path` | The EPG has no domain, or its domain doesn't contain the VLAN | Domain on the EPG, then the blocks of the pool |
| `invalid-path` alone | No domain with this VLAN is common to the EPG and the port | AAEP in the policy group, domain in the AAEP, selector, switch profile, then the domain on the EPG |
| `encap-already-in-use` | Another EPG uses this VLAN on this leaf | A different VLAN, or VLAN scope **Port Local** |

By default, a VLAN identifies one EPG per leaf. The Port Local scope, set in an L2 interface policy, lets a second EPG reuse the VLAN on another port, provided that it is in another bridge domain and uses another domain and another pool.

On the APIC, list these faults with a filter; on the leaf, check whether the VLAN exists:

```text
APIC1# moquery -c faultInst -f 'fault.Inst.code=="F0467"'
Leaf101# show vlan encap-id 1010 extended
```

An empty answer from the second command means that the VLAN isn't deployed on the leaf. Then walk the chain from the port: is the port selected, does its group have an AAEP, does the AAEP contain the domain, does the pool contain the VLAN, does the EPG use that domain?

<!-- section: key-points -->
## Key points

- Access policies: leaf ports toward devices. Fabric policies: leaf-to-spine ports and fabric-wide services.
- Chain: VLAN pool, domain, AAEP, interface policy group, interface profile, switch profile. The EPG must use a domain that the port also allows.
- Static allocation for VLANs you type, dynamic for VMM. Avoid overlapping pools on one EPG.
- Access port groups are reusable; one PC or vPC policy group per bundle.
- vPC: explicit protection group of two leaves, no peer link, anycast TEP from the TEP pool.
- Interface configuration (`infraPortConfig`) is the recommended method; the profiles become read-only.
- Pod policy, pod policy group, pod profile: a policy that isn't attached does nothing. Without route reflectors, external routes stay on the border leaf.
- F0467: read the whole text. `invalid-vlan` points to the EPG domain or its pool, `invalid-path` alone usually to the port side, `encap-already-in-use` to another EPG.
