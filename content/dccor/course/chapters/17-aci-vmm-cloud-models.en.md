This chapter pairs two objectives. Objective 1.4.3 covers VMM integration: the Cisco APIC connects to a virtual machine manager such as VMware vCenter, creates the virtual switch for you, and follows VMs as they move. Objective 1.6.1 covers the cloud vocabulary of NIST SP 800-145: five essential characteristics, three service models, four deployment models. Contracts between EPGs are covered in their own chapter; here an EPG is simply the group a VM's port belongs to.

<!-- section: vmm-domain-concepts | objectives: 1.4.3 -->
## What a VMM domain is

A **VMM domain** (object vmmDomP) is the access-policy domain for virtual workloads, next to physical, L2 external, L3 external and Fibre Channel domains. Its main components:

| Component | Purpose |
| --- | --- |
| VMM domain profile | Groups VM controllers with similar networking needs so they share VLAN pools and EPGs |
| EPG association | The APIC pushes each associated EPG to the controller as a port group |
| AAEP association | Ties the domain to the leaf ports where the hypervisors connect |
| VLAN pool association | VLAN IDs the domain consumes for EPG encapsulation |
| Credential | User name and password the APIC uses on the controller |
| Controller | How to reach the controller (for example, a vCenter address and its Datacenter) |

Rules to remember:

- One VMM domain contains controllers of **a single vendor** only: several vCenters, but never a vCenter and a Nutanix Prism Central together. A Nutanix AHV domain is limited further, to one Prism Central and one Prism Element (one cluster): more clusters need more VMM domains.
- A VMM domain uses **one dynamic VLAN pool**; the APIC picks a VLAN per EPG. Since APIC 6.0(4) a VMware VDS domain may use a static pool instead; other VMM types may not.
- Live migration (vMotion) works **within** a VMM domain, not across VMM domains.
- An EPG can be associated with several domains (VMM and physical) and may get a different encapsulation in each.

With APIC 6.2, the release notes list two hypervisor platforms for VMM integration: **VMware VDS** and **Nutanix AHV** (since APIC 6.0(3)). Kubernetes, OpenShift and OpenStack integrate through separate Cisco ACI plug-ins; check the versions in the Cisco ACI Virtualization Compatibility Matrix.

Older material, and parts of the 6.2 virtualization guide itself, still describe integrations that have ended: Microsoft SCVMM and Red Hat Virtualization (from 6.1(2)), and Cisco ACI Virtual Edge and Virtual Pod (from 6.0(1)). Two others are deprecated: Cloud Foundry (since 6.1(2)) and VMware NSX-T (since 6.2(1)). Do not plan a new design on any of them.

<!-- section: vmware-vds-mapping | objectives: 1.4.3 -->
## How ACI objects appear in vCenter

| Cisco ACI | VMware |
| --- | --- |
| VMM domain | vSphere Distributed Switch (VDS) |
| VM controller | vCenter (Datacenter) |
| EPG | Port group |
| Port channel policy LACP Active or Passive | Route based on IP hash, LACP enabled on the uplinks |
| MAC Pinning | Route based on originating virtual port, LACP disabled |
| MAC Pinning-Physical-NIC-Load | Route based on physical NIC load, LACP disabled |
| Static Channel - Mode ON | Route based on IP hash, LACP disabled |

The APIC creates the VDS with these defaults: name and folder name equal to the VMM domain name, discovery protocol LLDP, 8 uplinks, maximum MTU 9000, LACP disabled. Each port group is named Tenant|ApplicationProfile|EPG, uses static port binding and a VLAN picked from the pool, and has promiscuous mode, forged transmits and MAC address changes disabled.

> **Exam trap.** Do not rename or move the VDS, its folder or the APIC port groups in vCenter, and do not change their VLAN, uplink or security settings there. The APIC owns those objects and may overwrite or lose track of them. Add and remove port groups from the APIC.

<!-- section: vcenter-domain-workflow | objectives: 1.4.3 -->
## The vCenter domain workflow

Prerequisites: all fabric nodes discovered, in-band or out-of-band management configured on the APIC, and vCenter reachable through it.

1. The APIC administrator creates the vCenter domain: vCenter address and credentials, VLAN pool, and leaf connectivity through an AAEP.
2. The APIC connects to vCenter and creates the VDS (or adopts an existing one of the same name inside a folder of that name).
3. The vCenter administrator adds the ESXi hosts to the VDS, with uplinks cabled to ACI leaves.
4. The APIC learns which host sits behind which leaf port from **LLDP or CDP**.
5. The APIC administrator creates application EPGs.
6. The APIC administrator associates the EPGs with the VMM domain.
7. The APIC creates one port group per EPG under the VDS.
8. The vCenter administrator attaches VMs to the port groups.
9. The APIC learns VM placement from vCenter events and pushes the EPG policy to the right leaves.

In the GUI, the quickest path is **Fabric > Access Policies > Quick Start > Configure an interface, PC, and VPC**. Pick the leaves and interfaces, create the interface policies (link level, CDP, LLDP), set **Attached Device Type** to **ESX Hosts**, create the domain and its VLAN range (Cisco recommends at least 200 VLANs, excluding the infra VLAN), enter the vCenter login, then the vCenter controller details and the vSwitch policy (port channel mode, CDP or LLDP). Verify under **Virtual Networking > Inventory > VMM Domains > VMware >** domain **>** vCenter: the controller shows as online.

To use the domain, open the EPG, right-click **Domains (VMs and Bare-Metals)**, choose **Add VMM Domain Association**, and pick the VMM domain, the immediacy settings and, if needed, the port binding.

**Deleting a VMM domain** follows the reverse order: the VM administrator first detaches every VM from the APIC port groups, then the ACI administrator deletes the domain in the APIC, which deletes the VDS. Deleting the VDS from vCenter first can leave orphaned EPGs.

<!-- section: resolution-deployment-immediacy | objectives: 1.4.3 -->
## Resolution and deployment immediacy

Two settings on the EPG-to-VMM-domain association decide when a leaf gets the policy.

| Resolution immediacy | Policy reaches the leaf software |
| --- | --- |
| **Pre-provision** | Right away, regardless of LLDP or CDP neighbors, even with no host attached |
| **Immediate** | When an ESXi host attaches to the VDS (LLDP or OpFlex resolves host-to-leaf attachment) |
| **On Demand** | Only when a host is attached **and** a VM is placed in the port group |

| Deployment immediacy | Policy is programmed in hardware |
| --- | --- |
| **Immediate** | As soon as it reaches the leaf software |
| **On demand** | When the first packet arrives on the data path, to save hardware resources |

With Immediate and On Demand resolution, the leaf removes the policy if the host and leaf lose their LLDP or CDP neighborship. Since APIC 6.2(1), Immediate resolution can also be scoped to selected vCenter clusters so that EPGs are not deployed on every leaf port of a VDS that spans several clusters. The cluster option exists only with Immediate resolution; with no cluster named, the regular Immediate behavior applies (every leaf port facing a host of the VDS), and if a named cluster does not match any cluster of the Datacenter, the deployment behaves like On Demand resolution.

> **Exam tip.** Choose **Pre-provision** when the VDS itself carries vCenter or ESXi management traffic. Otherwise the APIC never sees the LLDP or CDP information it needs, because the VLAN that would carry it is not deployed yet.

**Troubleshooting VMM connectivity.** Cisco's procedure has three steps, in this order: trigger an inventory resync on the APIC; if that does not fix the issue, set the resolution immediacy of the impacted EPGs to Pre-provision, which removes the dependency on neighbor adjacencies (and the dynamic VLAN programming that comes with it); if the problem persists and affects all the VMs, delete the VM controller policy and add it again, which interrupts the traffic of every VM on that controller.

A VDS VMM domain also supports **microsegmentation (uSeg) EPGs**, which classify VMs by attributes such as VM Name, Operating System, Hypervisor Identifier, Datacenter, Custom Attribute or Tag. A uSeg EPG does not appear as a port group; the VM stays in the base EPG's port group in vCenter.

<!-- section: nist-essential-characteristics | objectives: 1.6.1 -->
## NIST SP 800-145: the five essential characteristics

NIST SP 800-145 (September 2011) defines cloud computing as "a model for enabling ubiquitous, convenient, on-demand network access to a shared pool of configurable computing resources ... that can be rapidly provisioned and released with minimal management effort or service provider interaction." The model has five essential characteristics, three service models and four deployment models.

| Characteristic | Meaning |
| --- | --- |
| On-demand self-service | The consumer provisions capacity alone, automatically, without human interaction with the provider |
| Broad network access | Capabilities are reached over the network through standard mechanisms, from phones, tablets, laptops, workstations |
| Resource pooling | Multi-tenant pool, resources assigned and reassigned dynamically; location independence (the consumer may choose only a country, state or data center) |
| Rapid elasticity | Capacity scales out and in quickly, sometimes automatically, and appears unlimited |
| Measured service | Usage is metered, monitored, controlled and reported, typically pay per use |

A virtualized data center with a ticket-driven provisioning process is not a cloud by this definition: it lacks on-demand self-service, and usually rapid elasticity and measured service too.

<!-- section: nist-service-deployment-models | objectives: 1.6.1 -->
## Service models and deployment models

The service models differ by what the consumer controls.

| Service model | Consumer gets | Consumer controls | Provider controls |
| --- | --- | --- | --- |
| SaaS | The provider's applications, through a browser or a program interface | At most limited user-specific settings | Everything else, including the application |
| PaaS | A platform to deploy its own applications with the provider's languages, libraries and tools | Deployed applications and possibly hosting environment settings | Network, servers, operating systems, storage |
| IaaS | Processing, storage, networks and other fundamental resources | Operating systems, storage, deployed applications, possibly limited networking (such as host firewalls) | The underlying cloud infrastructure |

The deployment models differ by who may use the infrastructure.

| Deployment model | Used by | Location |
| --- | --- | --- |
| Private | One organization (possibly many business units) | On or off premises; may be run by a third party |
| Community | A community of organizations with shared concerns (mission, security, compliance) | On or off premises |
| Public | The general public | On the cloud provider's premises |
| Hybrid | Two or more distinct clouds (private, community or public) that stay separate but are bound by technology enabling data and application portability, such as cloud bursting between clouds | Those of its component clouds |

> **Exam trap.** "Private" is about exclusive use, not location or ownership: a private cloud may sit in a provider's data center and be operated by a third party. A public cloud, by contrast, always exists on the provider's premises.

<!-- section: key-points -->
## Key points

- A VMM domain bundles controller, credentials, VLAN pool (one dynamic pool; static allowed for VDS since 6.0(4)) and AAEP; one vendor per domain; vMotion only within a domain.
- VMM domain = VDS, EPG = port group named Tenant|AP|EPG; the APIC owns those objects in vCenter.
- The APIC finds hosts behind leaf ports with LLDP or CDP; use Pre-provision when the VDS carries management traffic.
- Resolution: Pre-provision, Immediate, On Demand. Deployment: Immediate or On demand.
- To delete a VMM domain, detach the VMs first, then delete the domain in the APIC.
- NIST SP 800-145: five characteristics (self-service, broad network access, pooling, elasticity, measured service), three service models (SaaS, PaaS, IaaS), four deployment models (private, community, public, hybrid).
