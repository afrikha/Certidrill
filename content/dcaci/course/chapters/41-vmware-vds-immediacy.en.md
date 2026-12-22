With a VMM domain, the APIC talks to VMware vCenter: it creates a distributed switch, turns EPGs into port groups, learns where each virtual machine runs and programs the leaf ports accordingly. This chapter covers DCACI objectives 4.1.1 (VMware vCenter DVS; the current guides say VMware vSphere Distributed Switch, VDS) and 4.2.1 (resolution and deployment immediacy). VLAN pools, AAEPs and interface policy groups are explained in chapter 13, static port bindings in chapter 32.

<!-- section: vmm-domain | objectives: 4.1.1 -->
## The VMM domain and what it refers to

A VMM domain (`vmmDomP`) groups VM controllers that share the same networking policy.

| Component | Role | Rule |
| --- | --- | --- |
| VMM domain profile | Becomes the VDS in vCenter, with the same name | Several vCenters are allowed, all from the same vendor |
| vCenter credentials | Account used by the APIC (`vmmUsrAccP`) | Needs write privileges on distributed switch, port group, folder, network, host and alarms |
| vCenter controller | Address of vCenter and name of its Datacenter (`vmmCtrlrP`) | The Datacenter name must match vCenter |
| VLAN pool | VLANs given to the port groups | One dynamic pool per domain; since APIC 6.0(4), a VMware VDS domain can use a static pool instead |
| AAEP | Ties the domain to the leaf ports facing the ESXi hosts | Without it, the VLANs are not allowed on the ports |
| vSwitch policy | Port channel mode, CDP or LLDP of the VDS uplinks | Derived from the interface policy group of the AAEP unless overridden |

Consequences that the exam tests:

- Live migration works within a VMM domain, not from one VMM domain to another.
- An EPG can be associated with several VMM domains and physical domains, with a different VLAN in each.
- VMM domains with overlapping VLAN ranges on the same leaf should use the same VLAN pool. Otherwise the APIC may pick a VLAN that is already used on that switch, and the deployment fails.
- A dynamic pool can contain a block with static allocation, for the few EPGs that need a VLAN chosen by hand.

> **Exam trap.** The VLAN pool of a VMM domain is dynamic because the APIC chooses the VLAN of each port group. A physical domain with static port bindings uses a static pool. An answer that proposes a pool with static blocks only, for automatic VLAN assignment, is wrong.

<!-- section: vcenter-workflow | objectives: 4.1.1 -->
## From the domain to a connected VM

Prerequisites: the fabric nodes are discovered, and the APIC reaches vCenter through out-of-band or in-band management. The steps alternate between the two administrators:

1. The ACI administrator creates the vCenter domain with its VLAN pool, AAEP, credentials and controller.
2. The APIC connects to vCenter and creates the VDS inside a folder of the same name.
3. The vCenter administrator adds the ESXi hosts to this VDS and assigns the physical NICs cabled to the leaves as uplinks.
4. The APIC learns which host is behind which leaf port from LLDP or CDP.
5. The ACI administrator creates the EPGs and associates them with the VMM domain.
6. The APIC creates one port group per EPG under the VDS.
7. The vCenter administrator connects the VMs to the port groups.
8. The APIC learns the VM placement from vCenter events and pushes the EPG and its contracts to the right leaves.

**GUI.** The domain can be created with the interface wizard in **Fabric > Access Policies > Quick Start > Configure an interface, PC, and VPC**, with the attached device type **ESX Hosts**, or from **Virtual Networking > Inventory > VMM Domains**, right-click, **Create vCenter Domain**. Check the result in **Virtual Networking > Inventory > VMM Domains > VMware >** domain **>** vCenter: the controller must be online.

```json
{
  "vmmDomP": {
    "attributes": { "dn": "uni/vmmp-VMware/dom-VDS-Prod", "name": "VDS-Prod" },
    "children": [
      { "infraRsVlanNs": { "attributes": { "tDn": "uni/infra/vlanns-[VMM-Pool]-dynamic" } } },
      { "vmmUsrAccP": { "attributes": { "name": "vc-admin", "usr": "aci@example.com", "pwd": "********" } } },
      { "vmmCtrlrP": {
          "attributes": { "name": "vCenter1", "hostOrIp": "192.0.2.20", "rootContName": "DC-Paris" },
          "children": [
            { "vmmRsAcc": { "attributes": { "tDn": "uni/vmmp-VMware/dom-VDS-Prod/usracc-vc-admin" } } }
          ] } }
    ]
  }
}
```

The AAEP refers to the domain with `infraRsDomP`, whose target is `uni/vmmp-VMware/dom-VDS-Prod`. The EPG association is in **Tenants >** tenant **> Application Profiles >** profile **> Application EPGs >** EPG **> Domains (VMs and Bare-Metals)**, **Add VMM Domain Association**.

**Access mode.** A **Read Write** domain is managed by the APIC. A **Read Only** domain shows the hosts, VMs and NICs of an existing VDS that the APIC does not manage: EPG policies are not pushed and no fault is raised. The VDS must sit in a folder, and the folder, the VDS and the domain must have the same name. The domain can be promoted later to read-write.

<!-- section: vds-port-groups | objectives: 4.1.1 -->
## VDS and port group settings

| Object | Setting | Default |
| --- | --- | --- |
| VDS | Name and folder | VMM domain name |
| VDS | Version | Highest supported by vCenter |
| VDS | Discovery protocol | LLDP |
| VDS | Uplinks | 8 |
| VDS | Maximum MTU | 9000 |
| VDS | LACP | Disabled |
| Port group | Name | Tenant, application profile and EPG names joined by a vertical bar |
| Port group | VLAN | Picked from the pool |
| Port group | Port binding | Static |
| Port group | Promiscuous mode, forged transmits, MAC changes | Disabled |

**Custom EPG Name** in the association replaces the three-part name of the port group, up to 80 characters. **Delimiter** changes the vertical bar to another symbol.

> **Exam trap.** Port groups are created, changed and removed from the APIC. In vCenter, do not rename or move the VDS, its folder or the port groups, and do not change their VLAN, active uplinks, LACP, LLDP or CDP settings, or security parameters. Adding hosts and connecting VMs are the only daily tasks on the vCenter side.

To delete a domain, the vCenter administrator first detaches all VMs from the port groups, then the ACI administrator deletes the VMM domain, and the APIC removes the VDS. Deleting the VDS first in vCenter can leave orphaned EPGs.

<!-- section: teaming | objectives: 4.1.1 -->
## Teaming: the port channel policy must match both ends

| Port channel policy in ACI | VMware teaming | Leaf side |
| --- | --- | --- |
| MAC Pinning | Route based on originating virtual port | Individual ports, no LACP |
| MAC Pinning-Physical-NIC-Load | Route based on physical NIC load | Individual ports, no LACP |
| Static Channel - Mode ON | Route based on IP hash | Port channel or vPC, mode on |
| LACP Active or Passive | Route based on IP hash, LACP on the uplinks | Port channel or vPC with LACP |

The VDS takes the policy of the interface policy group used by the AAEP. When a blade switch or a fabric interconnect sits between the leaf and the ESXi hosts, both links need different policies. Example: LACP between the leaf and the fabric interconnects, MAC pinning on the VDS. The vSwitch policy of the VMM domain overrides the values for the VDS only. It also avoids a surprise: a policy group that refers to the same AAEP can influence the teaming even if it is applied to no port.

VDS versions from 6.6 no longer support basic LACP. Enhanced LACP is configured as a LAG policy in the vSwitch policy of the domain (**Virtual Networking > Inventory > VMM Domains > VMware >** domain **> Policy > VSwitch Policy**), then selected in the EPG association with **Enhanced Lag Policy**. A LAG has two to eight uplinks.

> **Exam trap.** UCS B-Series behind a pair of fabric interconnects: the two interconnects are not one logical switch for the servers. IP hash on the hosts makes MAC addresses flap between them. Use MAC pinning.

<!-- section: resolution-immediacy | objectives: 4.2.1 -->
## Resolution immediacy: when the leaf receives the policy

The two immediacy settings belong to the EPG-to-domain association (`fvRsDomAtt`). **Resolution immediacy** decides when the APIC downloads the policy (VLAN, contracts, filters) to the software of a leaf.

| Resolution immediacy | Value | Condition | LLDP or CDP adjacency needed |
| --- | --- | --- | --- |
| Pre-provision | `pre-provision` | None: every port whose AAEP contains the VMM domain | No |
| Immediate | `immediate` | An ESXi host is attached to the VDS and seen on the leaf port | Yes |
| On Demand | `lazy` | The host is attached and a VM is connected to the port group | Yes |

With Immediate and On Demand, the policy is removed if the leaf and the host lose the LLDP or CDP adjacency. With Pre-provision, it stays.

Which one to choose:

- **Pre-provision** for management and other critical traffic that uses the VDS. If the VMkernel port of the hosts, or vCenter itself, is behind the VDS, the APIC needs vCenter to learn the adjacency, and vCenter needs the VLAN to be reachable. Only Pre-provision breaks this circle. To move the management adapter of a host to the VDS, add its VLAN to the pool as a static block, associate the EPG with Pre-provision and this VLAN as port encapsulation, check the VLAN on the leaf ports, then migrate the adapter.
- **On Demand** to consume the fewest VLANs and policies: a leaf without a VM of the EPG receives nothing.
- **Immediate** as a compromise: ready on all leaves with hosts of the VDS before the first VM.

Since APIC 6.2(1), Immediate can be limited to selected vCenter clusters, so that a VDS spanning several clusters does not receive every EPG on every leaf port. If the cluster name matches none in the Datacenter, the association behaves as On Demand.

<!-- section: deployment-immediacy | objectives: 4.2.1 -->
## Deployment immediacy: when the hardware is programmed

**Deployment immediacy** acts after resolution, on a leaf that already has the policy in software. It decides when the policy is written to the hardware policy CAM.

| Deployment immediacy | Value | Condition |
| --- | --- | --- |
| Immediate | `immediate` | As soon as the policy is in the leaf software |
| On Demand | `lazy` | When the first packet of the EPG arrives on the data path |

When the association is created without a value, both settings take On Demand (`lazy`). In a payload, `resImedcy` is the resolution and `instrImedcy` the deployment:

```json
{
  "fvRsDomAtt": {
    "attributes": {
      "dn": "uni/tn-Prod/ap-Shop/epg-Mgmt-VMK/rsdomAtt-[uni/vmmp-VMware/dom-VDS-Prod]",
      "tDn": "uni/vmmp-VMware/dom-VDS-Prod",
      "resImedcy": "pre-provision",
      "instrImedcy": "immediate"
    }
  }
}
```

| Case | Resolution, deployment | Policy in leaf software | Policy in hardware |
| --- | --- | --- | --- |
| No host attached yet | Pre-provision, Immediate | Yes | Yes |
| Host attached, no VM | Immediate, On Demand | Yes | No |
| Host attached, no VM | On Demand, Immediate | No | No |
| Host attached, VM connected but silent | On Demand, On Demand | Yes | No |
| Same case after its first packet | On Demand, On Demand | Yes | Yes |

> **Exam trap.** On Demand exists in both lists with different triggers: a VM connected to the port group for resolution, the first packet for deployment. Pre-provision exists only for resolution. A static port binding in a physical domain has a deployment immediacy, but does not wait for any vCenter event.

<!-- section: verify-vmm | objectives: 4.1.1, 4.2.1 -->
## Verifying and troubleshooting the integration

Only one APIC of the cluster, the leader for the domain, configures vCenter and collects its inventory. On the APIC, `show vmware domain name` gives the overall state. Excerpt from a Cisco example:

```text
apic1# show vmware domain name mininet
Domain Name                        : mininet
Virtual Switch Mode                : VMware Distributed Switch
Switching Encap Mode               : vlan
Vlan Domain                        : mininet (2800-2850, 2860-2900)
Number of EPGs                     : 2
LLDP override                      : no
CDP override                       : no
Channel Mode override              : no
```

The same output lists each vCenter with its status, number of ESXi hosts and VMs, and faults. On the leaf, `show lldp neighbors` or `show cdp neighbors` confirms the adjacency with the host, and `show vlan encap-id` followed by the VLAN shows whether it is deployed on the port.

| Symptom | Check |
| --- | --- |
| Controller offline | Management reachability on TCP 443 from the leader APIC, DNS, credentials |
| Fault F606391: no LLDP or CDP adjacency for the physical adapters of a host | Same protocol on the leaf policy and the VDS; VDS operation Both or Listen; LLDP agent of the NIC disabled; intermediate switch |
| Fault F606347: port group not created | Privileges of the vCenter account, version compatibility, existing port group with the same name |
| Port group present, VLAN absent on the leaf | Lost adjacency with Immediate or On Demand, or domain missing from the AAEP |
| Hosts behind a blade switch are not located | CDP or LLDP end to end, management address advertised by the blade switch, VLANs created on it |
| Inventory out of date | Manual inventory resync on the APIC; an automatic audit runs every 24 hours |

Setting the EPG to Pre-provision restores connectivity when the adjacency cannot be fixed quickly, because it removes the dependency on LLDP and CDP.

> **Exam tip.** The VDS runs either CDP or LLDP, not both. Leaf interfaces have LLDP on and CDP off by default, which matches the default LLDP of the VDS.

<!-- section: key-points -->
## Key points

- VMM domain = VDS, EPG = port group, VM controller = vCenter with its Datacenter. The APIC creates and owns the VDS and port groups.
- A VMM domain needs a VLAN pool (dynamic as a rule), an AAEP, credentials and a controller of a single vendor. vMotion stays within the domain.
- Teaming follows the port channel policy: MAC pinning for independent uplinks, LACP or mode on only with a port channel or vPC on the leaf.
- Resolution: Pre-provision needs nothing, Immediate needs a host adjacency, On Demand needs the adjacency and a VM.
- Deployment: Immediate programs the hardware at once, On Demand at the first packet.
- Use Pre-provision for hypervisor and vCenter management on the VDS.
- Delete the VMM domain from the APIC after detaching the VMs, never the VDS from vCenter.
