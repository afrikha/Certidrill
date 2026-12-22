Nutanix AHV is the hypervisor of Nutanix clusters. The APIC integrates with it as a VMM domain, with the same idea as VMware (chapter 41): an EPG created in ACI appears as a virtual network on the hypervisor side, and the APIC reads the inventory of hosts and virtual machines. This chapter covers DCACI objective 4.1.2: the vocabulary, the workflow between the APIC and Nutanix Prism, the EPG association options, and the limits that differ from VMware VDS. The integration exists since APIC 6.0(3).

<!-- section: nutanix-terms | objectives: 4.1.2 -->
## Nutanix vocabulary and ACI objects

| Cisco ACI | Nutanix AHV | VMware equivalent |
| --- | --- | --- |
| VMM domain | Virtual switch (vSwitch) | VDS |
| Controller | Prism Central | vCenter |
| Datacenter field of the controller | Cluster name | Datacenter |
| Cluster controller | Prism Element | No equivalent |
| EPG | Subnet | Port group |
| ESG, uSeg EPG | Secured entity | Not applicable |
| Contract | Security policy rules | Not applicable |

**Prism Central** manages one or several clusters. **Prism Element** is the management of one cluster. **AOS** is the Nutanix operating system of the cluster. **Flow Network Security** (FNS) is the Nutanix distributed firewall, which enforces security policies on groups of VMs defined by **categories** (key and value pairs).

The integration needs both management levels: the APIC is configured with the address and credentials of Prism Central and of Prism Element.

> **Exam trap.** One Nutanix VMM domain maps to one Prism Central and one Prism Element, so to one cluster. For a second cluster, create a second VMM domain, even if the same Prism Central manages both. A VMware VMM domain, in contrast, can contain several vCenters.

What the integration provides: automatic creation of subnets on Prism, inventory in the APIC (VMs, hosts, switches, subnets, security policies), and statistics for VMs, hosts and their NICs when **Stats Mode** is enabled.

<!-- section: nutanix-workflow | objectives: 4.1.2 -->
## The four-step workflow

| Step | Where | Action |
| --- | --- | --- |
| 1 | APIC | Create the Nutanix VMM domain |
| 2 | Prism Central | Assign the host uplinks to the virtual switch |
| 3 | APIC | Associate EPGs with the VMM domain |
| 4 | Prism Central | Attach the VMs to the subnets and categories |

As with VMware, the two sides alternate, and the APIC never connects a VM to a network: that is the task of the Nutanix administrator.

<!-- section: create-domain | objectives: 4.1.2 -->
## Creating the domain on the APIC

Go to **Virtual Networking > Nutanix**, then **Actions > Create Domain**. The AAEP and the VLAN pool play the same roles as in the other domains.

| Field | What to enter |
| --- | --- |
| Access Mode | **Read Write** to let the APIC manage the network; **Read Only** to see the inventory of a virtual switch that the APIC does not manage |
| Custom vSwitch Name | Name of an existing virtual switch, or blank to let the APIC create one. It cannot be modified after creation |
| VLAN Pool | Dynamic pool that gives the VLAN of each subnet |
| Attachable Access Entity Profile | AAEP of the leaf ports connected to the AHV hosts |
| Controller: Hostname or IP Address | Prism Central |
| Controller: Datacenter | Name of the Nutanix cluster |
| Controller: Cluster AOS Version | Minimum AOS version of the cluster; the APIC chooses how to communicate from it |
| Cluster Controller | Prism Element: name, IP address, cluster name, credentials |

Details that cause failures:

- The **cluster name** of the cluster controller must be the same as the **Datacenter** name of the controller.
- The Nutanix account needs **administrator** privileges, because the APIC uses several generations of the Nutanix API on both Prism levels.
- **Port** shows 0 by default, which means port 9440. Enter a value only if Prism uses a custom port.
- The connection from the APIC to Prism is IPv4 only.
- With AOS 6.5, the APIC cannot create the virtual switch: use an existing one.

The new domain is listed in **Virtual Networking > Nutanix > Domains**. Its tabs show the inventory, and **Event Analytics** shows the faults.

<!-- section: uplinks | objectives: 4.1.2 -->
## Uplinks: the bond type and the leaf policy group

The APIC cannot configure the bond type of the virtual switch. It is set on Prism Central, in **Network and Security > Subnets > Network Config**, tab **Virtual Switch**, and the ACI administrator prepares the matching interface policy group:

| Bond type on Nutanix | Interface policy group in ACI |
| --- | --- |
| No Uplink Bond | Leaf access port |
| Active-Backup | Leaf access port |
| Active-Active with MAC pinning | Leaf access port |
| Active-Active | Port channel or vPC |

> **Exam trap.** Only plain Active-Active uses a port channel or vPC policy group. Active-Active with MAC pinning keeps each VM on one uplink, so the leaf ports remain individual access ports, as with MAC pinning on a VDS.

<!-- section: epg-association | objectives: 4.1.2 -->
## Associating an EPG with the Nutanix domain

The path is the same as for VMware: **Tenants >** tenant **> Application Profiles >** profile **> Application EPGs >** EPG **> Domains (VMs and Bare-Metals)**, then **Add VMM Domain Association**.

| Option | Behavior on Nutanix |
| --- | --- |
| Deployment immediacy | Immediate or On Demand |
| Resolution immediacy | Before APIC 6.1(4), only Pre-provision; since 6.1(4), Immediate, On Demand and Pre-provision |
| VLAN mode | Dynamic (default) or static, with a VLAN of the pool |
| IPAM Enabled | Nutanix runs an internal DHCP server for the subnet |
| Custom EPG Name | Used as the subnet name instead of the name built from the tenant, application profile and EPG |

The meaning of the immediacy values is explained in chapter 41.

**Subnet name.** The name built by the APIC joins the names with a vertical bar and is limited to 55 characters. Beyond that, the subnet is not created. Long tenant, profile and EPG names are therefore a real cause of failure; shorten them with a custom EPG name.

**VLAN change.** Nutanix does not change the VLAN of a subnet in use, and two subnets of a virtual switch cannot share a VLAN. If the VLAN of the EPG changes on the APIC:

- no VM uses the subnet: the APIC updates it;
- VMs use the subnet: the APIC renames the old subnet with the suffix `inactive` and creates a new one with the original name and the new VLAN. The Nutanix administrator moves the VM NICs to the new subnet, then deletes the old one. The APIC does not delete it.

**IPAM.** With **IPAM Enabled**, the options are:

| IPAM field | Rule |
| --- | --- |
| Gateway address | Mandatory; plan it before the association |
| DHCP Server Override | Optional; without it, Nutanix takes the highest address of the subnet |
| DHCP address pool | Can be changed if the addresses of the VMs stay valid; pools are in **Policies > VMM > Address Management Policies** |

IPAM cannot be disabled on an existing association: delete the association and create it again. Without IPAM, the VMs need another DHCP server or static addresses. Plan the values first: Cisco describes the gateway and the DHCP server override as fixed after creation. Manage IPAM either on the APIC or on Nutanix, never on both.

**Attaching the VM.** On Prism Central, in **Compute and Storage > VMs**, update the VM, use **Attach to Subnet** with the subnet of the EPG, and select its category in the **Management** tab. Since APIC 6.2(2), the category of an EPG is `ACI-EPG`; older releases used `AppType` and `AppTier`.

<!-- section: isolation-microsegmentation | objectives: 4.1.2 -->
## Isolation and microsegmentation use Nutanix security policies

On a VMware VDS, intra-EPG isolation relies on private VLANs. The Nutanix virtual switch does not support private VLANs, so the APIC creates security policies in Prism Central instead. Microsegmentation must therefore be enabled there first.

- **Intra-EPG isolation**: **Policy > General > Intra EPG Isolation: Enforced** on the EPG. The generated policy blocks IPv4 traffic between the VMs of the EPG. IPv6 traffic stays allowed by default.
- **uSeg EPGs and ESGs** (since APIC 6.1(4)): VMs are classified by VM tag only, that is, by a Nutanix category. MAC-based and IP-based tags are not supported. A uSeg EPG must use the same bridge domain as the application EPG.
- **Contracts** become inbound and outbound FNS rules, based on destination ports. For a contract on TCP 443, the provider accepts TCP 443 inbound from the consumer and any TCP port outbound to it, for the replies; the consumer has the mirror rules. Only permit rules exist: no deny action and no filter on source ports. vzAny, intra-EPG contracts and policy-based redirect are not supported, and only one vNIC per VM is.

<!-- section: limits | objectives: 4.1.2 -->
## Nutanix and VMware compared

| Topic | VMware VDS | Nutanix AHV |
| --- | --- | --- |
| Controllers in one domain | Several vCenters | One Prism Central, one Prism Element |
| Uplink teaming | Pushed by the APIC to the VDS | Configured on Prism Central |
| Network created per EPG | Port group | Subnet |
| Address management from the EPG association | No | Yes, IPAM |
| NetFlow, floating L3Out, Layer 4 to Layer 7 devices in the domain | Supported | Not supported |
| Orchestration of the association from Nexus Dashboard (Multi-Site) | Supported | Not supported |
| Isolation and microsegmentation | Private VLAN on the VDS, enforcement on the leaf | Security policies on Nutanix |

These checks follow from the settings above:

| Symptom | Settings to check |
| --- | --- |
| Domain created, no inventory | Prism Central and Prism Element addresses, administrator account, cluster name equal to the Datacenter name, port 9440 |
| EPG associated, no subnet on Prism | Subnet name longer than 55 characters, VLAN already used on the virtual switch, Read Only domain |
| Subnet present, VM without connectivity | VM not attached to the subnet, uplinks not assigned, bond type not matching the policy group, domain missing from the AAEP |
| VLAN changed on the APIC, some VMs lose connectivity | VMs still attached to the inactive subnet |
| Isolation enforced but VMs still communicate | Microsegmentation not enabled on Prism Central, or IPv6 traffic |

> **Exam tip.** When a scenario puts a virtual firewall in a service graph (chapter 43) on a VMM domain, or needs a floating L3Out, a Nutanix VMM domain is not a valid answer.

<!-- section: key-points -->
## Key points

- EPG = subnet, controller = Prism Central, cluster controller = Prism Element. One domain, one cluster.
- Workflow: domain on the APIC, uplinks on Prism Central, EPG association on the APIC, VM attachment on Prism Central.
- The APIC needs administrator accounts on Prism, IPv4 reachability and port 9440 by default.
- The bond type is set on Nutanix: only Active-Active needs a port channel or vPC policy group.
- A subnet name is limited to 55 characters; a VLAN change with VMs attached leaves an inactive subnet to clean up.
- Resolution immediacy was Pre-provision only before APIC 6.1(4).
- Isolation and contracts for microsegmentation are enforced by Nutanix Flow Network Security.
