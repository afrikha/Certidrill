The access policies make a port able to carry a VLAN. A port binding decides which EPG the traffic of that VLAN belongs to. This chapter covers the ways to bind an EPG to physical ports, the choice of encapsulation mode, vPC paths, deployment through an AAEP, the rules for reusing a VLAN, and the faults that a wrong binding raises.

Topology for the chapter: tenant `Prod`, application profile `App1`, EPGs `EPG-Web` and `EPG-DB`. Leaf101 and Leaf102 form a vPC pair. Host H1 is on Leaf101 port 1/13, server H2 is on a vPC with the policy group `vPC-H2`. The physical domain `Phys-Prod` uses the static VLAN pool `Pool-Prod`, VLANs 410 to 430.

<!-- section: prerequisites | objectives: 3.1.2 -->
## What a binding needs

An EPG and a port meet through a **domain**. The tenant side and the access side must point to the same one:

| Side | Chain |
| --- | --- |
| Tenant | EPG → **domain association** → physical domain → VLAN pool |
| Access policies | Switch and interface selection → interface policy group → **AAEP** → physical domain → VLAN pool |
| Binding | EPG + path (port, port channel or vPC) + VLAN + mode |

For traffic to flow, three conditions apply:

1. The EPG is associated with the physical domain, in **Tenants > tenant > Application Profiles > application profile > Application EPGs > EPG > Domains**.
2. The AAEP of the port contains the same domain.
3. The VLAN pool of this domain contains the VLAN of the binding. A pool for static bindings uses **static allocation**.

The AAEP alone puts no VLAN on a port. It only says which domains, and therefore which VLANs, the port is allowed to use. The VLAN is programmed when a binding (static port, static leaf or AAEP to EPG) or a VMM domain asks for it.

> **Exam trap.** The APIC accepts a static port on an EPG that has no domain. The object is created, then a fault is raised on the EPG. "The APIC accepted the configuration" does not mean that the VLAN works.

<!-- section: binding-methods | objectives: 3.1.2 -->
## Ways to bind an EPG

| Method | Where | Scope | Use |
| --- | --- | --- | --- |
| **Static port** | EPG > **Static Ports** | One port, port channel or vPC | Default choice for bare-metal servers and external switches |
| **Static leaf** | EPG > **Static Leafs** | All ports of one leaf | A leaf dedicated to one EPG; rare |
| **AAEP to EPG** | EPG > **Static AAEP**, or the AAEP in the access policies | All ports that use the AAEP | The same VLANs on many ports, such as hypervisor hosts without VMM integration |
| VMM domain | EPG > **Domains** | Ports where the hosts are discovered | Dynamic binding (see the VMM chapter) |

One EPG can use several methods at the same time, for example static ports for physical servers and a VMM domain for virtual machines.

Restrictions of the static leaf: all ports of the leaf become Layer 2 ports, so do not use it on a border leaf. A static port cannot override a static leaf binding. It is not supported on a leaf to which an APIC is connected.

<!-- section: static-port | objectives: 3.1.2 -->
## Creating a static port

Under the EPG, right-click **Static Ports** and deploy the EPG to a port, a direct port channel or a virtual port channel. The fields are:

| Field | Values | Default |
| --- | --- | --- |
| Path | A port of a leaf, or the name of a port channel or vPC policy group | None |
| Port Encap | The VLAN on the wire, for example `vlan-420` | None |
| Primary Encap | Primary VLAN, only for microsegmentation or private VLAN designs | Empty |
| Deployment Immediacy | **On Demand**, Immediate | On Demand |
| Mode | **Trunk**, Access (802.1P), Access (Untagged) | Trunk |

**Deployment Immediacy** decides when the leaf programs the **contracts** in its policy CAM. Immediate: as soon as the leaf receives the policy. On Demand: when the first packet of an endpoint arrives. **Resolution** immediacy does not apply to physical domains: with a static binding, the VRF, the bridge domain and the VLAN are deployed on the leaf at once.

The same binding with the REST API is an `fvRsPathAtt` object under the EPG:

```json
{
  "fvAEPg": {
    "attributes": { "dn": "uni/tn-Prod/ap-App1/epg-EPG-Web" },
    "children": [
      { "fvRsDomAtt": { "attributes": { "tDn": "uni/phys-Phys-Prod" } } },
      {
        "fvRsPathAtt": {
          "attributes": {
            "tDn": "topology/pod-1/paths-101/pathep-[eth1/13]",
            "encap": "vlan-420",
            "mode": "regular",
            "instrImedcy": "immediate"
          }
        }
      }
    ]
  }
}
```

| Binding | Form of `tDn` |
| --- | --- |
| Port | `topology/pod-1/paths-101/pathep-[eth1/13]` |
| Port channel on Leaf101 | `topology/pod-1/paths-101/pathep-[PC-SW1]` |
| vPC on Leaf101 and Leaf102 | `topology/pod-1/protpaths-101-102/pathep-[vPC-H2]` |

<!-- section: encap-modes | objectives: 3.1.2 -->
## Choosing the mode

| Mode in the GUI | `mode` | The leaf sends | The leaf accepts | Use |
| --- | --- | --- | --- | --- |
| **Trunk** | `regular` | Frames tagged with the VLAN | Tagged frames; untagged frames are dropped | Hypervisors, external switches, several EPGs on a port |
| **Access (Untagged)** | `untagged` | Untagged frames | Untagged frames, and frames with the VLAN tag | Servers with no VLAN configuration, PXE boot |
| **Access (802.1P)**, shown as Trunk (Native) on some pages | `native` | On current leafs, untagged frames | As Access (Untagged) | Equivalent to untagged on Nexus 9300-EX and later leafs |

Rules for the untagged modes:

- A port can have **one untagged EPG only**, like the native VLAN of a trunk. Other EPGs can be tagged on the same port.
- On current leafs, the recommended choice for untagged traffic is **Access (Untagged)**.
- The historical difference concerned first-generation leafs. There, one EPG could not be untagged on a port and tagged on another. The 802.1P mode was the workaround; with other tagged EPGs on the port, it sent its frames with a tag for VLAN 0.

> **Exam trap.** The VLAN of an untagged binding is still required, and it must still be in the VLAN pool. It identifies the EPG inside the leaf even though the host never sees it.

> **Exam tip.** A server that boots with PXE sends untagged frames before its operating system configures a VLAN: use Access (Untagged) for the boot EPG and Trunk for the others.

<!-- section: vpc-paths | objectives: 3.1.2 -->
## Port channel and vPC paths

For a vPC, bind the EPG **once to the vPC path**, not to the two member ports. The path appears in the list only if the access side is complete:

1. The two leafs belong to an **explicit vPC protection group**.
2. A policy group of type **vPC interface** exists and refers to the AAEP and to a port channel policy, for example LACP Active.
3. Interface selectors on **both** leafs use this policy group.

The name shown in the path is the name of the **policy group**. Each vPC needs its own policy group. If two servers used the same vPC policy group on the same leafs, their ports would be bundled in one port channel. Policy groups for individual access ports, on the contrary, are meant to be reused.

For servers attached to one leaf of the pair only (orphan ports), use ordinary port paths. If the EPG exists on both leafs, use the **same VLAN from the same pool** on each: the vPC peers synchronize endpoints per encapsulation VLAN.

> **Exam trap.** If a vPC is missing from the path list, the tenant is not the cause. Check the protection group, the policy group type and the selectors on both leafs.

<!-- section: aaep-binding | objectives: 3.1.2 -->
## Deploying an EPG through an AAEP

With forty hypervisor hosts and thirty VLANs, static ports mean 1,200 bindings. An EPG attached to an AAEP is deployed on **all the ports whose policy group uses this AAEP**, including ports added later.

| Place | Path |
| --- | --- |
| Tenant hierarchy (since release 6.1(3)) | EPG > **Static AAEP**: choose the AAEP, the VLAN, the immediacy and the mode |
| Access policies hierarchy | **Fabric > Access Policies > Policies > Global > Attachable Access Entity Profiles > AAEP**, table **Application EPGs** |

- Modify the attachment only in the hierarchy where you created it. The APIC rejects a change made from the other one.
- Click **Show Usage** on the AAEP first: the binding applies to every port in the list.
- The EPG still needs its **domain association**, and the domain of the AAEP must contain the VLAN.
- To keep a VLAN away from some ports, give them a different AAEP. You cannot exclude one port from an AAEP binding.

In the object model, the binding is an `infraRsFuncToEpg` relation under the `infraGeneric` object of the AAEP (`infraAttEntityP`).

| Requirement | Method |
| --- | --- |
| One server on one port | Static port |
| Thirty VLANs on all hypervisor ports, no VMM integration | AAEP to EPG |
| New hypervisor ports receive the VLANs without a tenant change | AAEP to EPG |
| VLANs that follow the virtual machines | VMM domain |

<!-- section: vlan-rules | objectives: 3.1.2 -->
## VLAN rules on a leaf

The VLAN has a local meaning. With the default **Global** VLAN scope of a port:

| Case | Allowed? |
| --- | --- |
| VLAN 420 for `EPG-Web` on Leaf101 and Leaf103 | Yes |
| VLAN 420 for `EPG-Web` on Leaf101, for `EPG-DB` on Leaf103 | Yes: different leafs |
| VLAN 420 for `EPG-Web` and `EPG-DB` on two ports of Leaf101 | **No**: fault `encap-already-in-use` |
| VLANs 420 and 421 for `EPG-Web` on two ports of Leaf101 | Yes |
| VLANs 420 and 421 for `EPG-Web` on the same port | **No** |

To use one VLAN for two EPGs on the same leaf, set the scope to **Port Local Scope** in a Layer 2 interface policy (**Fabric > Access Policies > Policies > Interface > L2 Interface**). The conditions are strict: the EPGs are in **different bridge domains**, on **different ports**, and in **different physical domains with different VLAN pools**. It is not supported on ports that use MST or on L3Out ports.

**Overlapping pools.** An EPG associated with two domains whose pools contain the same VLAN is a frequent error. Each leaf can choose a different internal identifier for the VLAN. The results are vPC endpoint synchronization failures and lost BPDUs. Two options in **System > System Settings > Fabric Wide Setting** prevent bad bindings:

| Option | Effect |
| --- | --- |
| **Enforce EPG VLAN Validation** | Rejects a domain association that creates overlapping pools on an EPG. It cannot be enabled while an overlap exists |
| **Enforce Domain Validation** | A binding whose domain or VLAN is not valid is not deployed. Without it, the fault is raised but the VLAN can still be programmed. **Once enabled, it cannot be disabled** |

<!-- section: verify | objectives: 3.1.2 -->
## Verification and faults

`show vlan encap-id 420 extended` shows whether the leaf has the VLAN and for which EPG. Filtered on the port, `show vlan extended` lists the EPG and its bridge domain:

```text
Leaf103# show vlan extended | egrep "Encap|----|1/13"

 VLAN Name                             Encap            Ports
 ---- -------------------------------- ---------------- ------------------------
 2    Prod:App1:EPG-Web                vlan-420         Eth1/13
 18   Prod:BD-Web                      vxlan-16416666   Eth1/13
```

The first column is the internal VLAN of the leaf, not the VLAN on the wire. The wire VLAN is in the `Encap` column.

Most binding errors raise **fault F0467** on the EPG. Its description gives the reason:

| Text in F0467 | Cause | Correction |
| --- | --- | --- |
| `invalid-vlan`, with or without `invalid-path` | The EPG has no domain, or the VLAN is not in the pool of its domain | Associate the domain, or add the VLAN to the pool |
| `invalid-path` alone | No domain with this VLAN is common to the EPG **and the port** | Add the domain to the AAEP, check that the port uses the right policy group, then check the domain of the EPG |
| `encap-already-in-use` | Another EPG uses the VLAN on this leaf | Use another VLAN, another leaf, or port local scope |

Commands on the APIC:

- `moquery -c faultInst -f 'fault.Inst.code=="F0467"'` lists the binding faults of the fabric.
- `moquery -c fvIfConn -f 'fv.IfConn.encap=="vlan-420"'` lists every EPG, leaf and port where the VLAN is deployed.
- `moquery -c fvRsDomAtt` lists the domains of the EPGs, and `moquery -c fvnsEncapBlk` lists the VLAN blocks of the pools.

Troubleshoot in the order of the chain: fault on the EPG, domain of the EPG, VLAN pool, AAEP, policy group, then `show vlan` on the leaf. If the VLAN is on the port and no endpoint is learned, compare the mode with what the host sends: a host that sends untagged frames to a Trunk binding is never learned.

<!-- section: key-points -->
## Key points

- A binding works when the EPG and the port share a domain whose static VLAN pool contains the VLAN.
- An AAEP permits VLANs on a port. A static port, static leaf, AAEP to EPG binding or VMM domain deploys them.
- Defaults of a static port: mode Trunk, Deployment Immediacy On Demand (contracts programmed at the first packet).
- Trunk drops untagged traffic. Access (Untagged) suits hosts without VLAN configuration; 802.1P mode is equivalent on current leafs.
- Bind a vPC once, to the vPC policy group path. One policy group per vPC.
- AAEP to EPG deploys the EPG on every port of the AAEP, including future ones.
- One VLAN maps to one EPG per leaf, unless port local scope is used with separate bridge domains, ports, domains and pools.
- F0467: `invalid-vlan` points to the EPG domain or pool, `invalid-path` alone usually to the domain of the port, `encap-already-in-use` to another EPG.
