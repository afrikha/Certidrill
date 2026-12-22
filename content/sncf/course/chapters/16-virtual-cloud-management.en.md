Both halves of a Cisco Secure Firewall deployment can be virtual: the firewall itself (Threat Defense Virtual) and its manager (Management Center Virtual). The manager can also be a cloud service that Cisco operates. Topic 1.4 asks you to **describe** these choices: where each component can run, what sets its capacity, how redundancy works in each place, and what changes when management moves to the cloud. The comparison with Device Manager and the details of each management tool come later, in the chapter on device management tools.

<!-- section: building-blocks | objectives: 1.4.1 -->
## Two independent choices

Separate two questions that stems often mix:

1. **Where does the firewall run?** On a Cisco appliance, on a hypervisor in your data center, or in a public cloud.
2. **Where does the manager run?** On a Management Center appliance, on a Management Center Virtual (hypervisor or public cloud), or as the **cloud-delivered Firewall Management Center** inside Security Cloud Control.

Any combination is possible. A cloud-delivered manager can manage hardware firewalls in a branch, and a hardware Management Center in the data center can manage virtual firewalls in AWS. What matters is network reachability: manager and devices communicate over **TCP port 8305** by default.

| Component | Form | Who maintains it |
| --- | --- | --- |
| Management Center appliance | Hardware on premises (models 1800, 2800, 4800) | You: upgrades, backups, high availability |
| Management Center Virtual | Virtual machine on premises or in **your** public cloud account | You: the same tasks, plus the virtual machine |
| Cloud-delivered Firewall Management Center | Software as a service | Cisco operates and updates it |

> **Exam trap.** A Management Center Virtual that runs in AWS is **not** the cloud-delivered Firewall Management Center. The first is a virtual appliance that you install, license by device count and upgrade. The second is a service: there is no manager to install.

<!-- section: ftd-virtual | objectives: 1.4.1 -->
## Threat Defense Virtual

Threat Defense Virtual runs the same software as the appliances.

| Place | Platforms in the data sheet |
| --- | --- |
| Private cloud | VMware, KVM, OpenStack, Nutanix, Microsoft Hyper-V |
| Public cloud | AWS, Microsoft Azure, Google Cloud Platform (GCP), Oracle Cloud Infrastructure (OCI), Alibaba Cloud, Megaport, Equinix |

**Performance tiers.** The license is a subscription tied to a tier. The tier sets a throughput limit and a maximum number of remote access VPN sessions:

| Tier | Throughput limit | Remote access VPN sessions |
| --- | --- | --- |
| FTDv5 | 100 Mbps | 50 |
| FTDv10 | 1 Gbps | 250 |
| FTDv20 | 3 Gbps | 250 |
| FTDv30 | 5 Gbps | 250 |
| FTDv50 | 10 Gbps | 750 |
| FTDv100 | 16 Gbps | 10,000 |
| FTDvU (unlimited) | No limiter | 32,000 |

The tier does **not** set the virtual CPUs and memory. You choose those for the virtual machine (from 4 vCPUs and 8 GB of memory), and they decide the real performance and the scale, for example the size of the routing table or the number of access control rules. The two limits are independent:

- an FTDv100 license on a small virtual machine does not reach 16 Gbps;
- a large virtual machine with an FTDv10 license stays limited to 1 Gbps.

Feature subscriptions (IPS, Malware Defense, URL Filtering) are added to the base license, as on an appliance. **Bring your own license** works on every platform; hourly billing through the marketplace (pay as you go) is listed for AWS and Azure only.

> **Exam tip.** Read the numbers of the stem. "400 remote access users, 2 Gbps" needs **FTDv50**: FTDv20 is enough for the throughput, but not for the sessions.

<!-- section: virtual-redundancy | objectives: 1.4.1 -->
## Redundancy of virtual firewalls

The right answer depends on the platform.

| Need | Private cloud | Public cloud |
| --- | --- | --- |
| Active/standby failover pair | Supported on the hypervisors above | **Not supported** |
| Cluster | VMware and KVM only | AWS, Azure and GCP |
| Automatic scaling | Not listed | AWS, Azure, GCP and OCI |

Virtual clusters have up to 16 nodes, use **individual interfaces** in **routed mode** only, and carry the cluster control link over VXLAN. They don't support remote access VPN: for a redundant gateway on a hypervisor, choose a failover pair. In a private cloud, the limit is four hosts with four instances each, and external routers share the traffic (ECMP or policy-based routing). In a public cloud, the load balancer of the provider does it, for example AWS Gateway Load Balancer. All nodes use the same performance tier, and FTDv5 and FTDv10 do not work with the AWS and Azure Gateway Load Balancers.

On a vSphere standard switch, set **promiscuous mode**, **MAC address changes** and **forged transmits** to **Accept**: failover moves the MAC address between the units. VMware HA isn't supported.

> **Exam trap.** "Two Threat Defense Virtual instances in Azure must provide high availability": a failover pair is the tempting wrong answer. Choose a cluster behind a load balancer.

<!-- section: fmc-virtual | objectives: 1.4.1 -->
## Management Center Virtual

The Management Center Virtual has the same interface as the appliance. Its license gives the **number of managed devices**: FMCv2, FMCv10, FMCv25 or FMCv300, for 2, 10, 25 or 300 devices. It is a platform license, not a feature license.

| | FMCv2, FMCv10, FMCv25 | FMCv300 |
| --- | --- | --- |
| Memory | 32 GB | 64 GB |
| Event storage | 250 GB | 2.2 TB |
| Maximum event rate | 5,000 per second | 12,000 per second |

A high event rate can therefore require FMCv300 even for a few devices.

It runs on hypervisors (VMware, KVM, Hyper-V, Nutanix and others) and in public clouds (AWS, Azure, GCP, OCI, Alibaba Cloud). The smaller sizes run in all these clouds, FMCv300 only in AWS, Azure and OCI.

**High availability of the manager** is a different subject from failover of the firewalls:

- Both peers have the same software version, the same rule and vulnerability database updates and, for virtual peers, the same platform and device capacity. FMCv2 does not support it, and among the public clouds it is available on AWS, Azure and OCI.
- Only the **active** manager can change the configuration; the standby receives it. Devices register to both and send their **events to both**.
- The role change is **manual**: if the active manager fails, an administrator promotes the standby.
- If both become active (split brain), you choose which one stays active. The other loses its device registrations and policies.

> **Exam trap.** If the Management Center fails, the firewalls keep filtering traffic with their last deployed policy. You lose central visibility and the ability to deploy, not protection.

<!-- section: cloud-delivered | objectives: 1.4.1 -->
## Cloud-delivered Firewall Management Center

**Security Cloud Control Firewall Management** (the documentation also says: formerly Cisco Defense Orchestrator) is Cisco's cloud platform for managing firewalls. Inside it, you enable the **cloud-delivered Firewall Management Center**, a Management Center offered as a service with the same look, the same behavior and the same API as the on-premises product.

| Topic | Cloud-delivered manager |
| --- | --- |
| Maintenance | Cisco updates it; the first provisioning typically takes 15 to 30 minutes |
| Capacity | Up to 2,000 Threat Defense devices; standalone devices, failover pairs and cluster nodes all count |
| Device software | Version 7.2 or later; version 7.1 is not supported |
| License | No license for the manager itself; the devices keep their Smart Licenses, and Security Cloud Control needs a base subscription and an entitlement per device |
| Failover pairs | Supported for the managed devices |

**Onboarding.** There are two methods:

- **Registration key**: Security Cloud Control generates a command with a key; you paste it into the CLI of a device that has completed its initial setup.
- **Zero-touch provisioning**: you enter the serial number of a new or factory-reset hardware device. On site, somebody only connects the cables and the power. It works for some hardware models only, and not for a device that somebody has already configured.

The device needs outbound access to the cloud on TCP 443 and 8305. This helps branch offices: the device opens the connection, so you do not have to publish a manager in your data center.

**Onboarding or migrating.** Onboarding fails while an on-premises Management Center still manages the device. If you delete the device there and then onboard it, its interface configuration stays, but its policies must be configured again. The **migration** from an on-premises Management Center (version 7.2 or later) keeps most policies and objects: onboard that Management Center to Security Cloud Control, start a migration job for the devices, test during the evaluation period, then commit the change or revert it.

<!-- section: cloud-events | objectives: 1.4.1 -->
## Where the events go

The cloud-delivered manager deploys policies, but event storage is a separate decision:

| Option | Events stored | Choose it when |
| --- | --- | --- |
| Security Analytics and Logging (SaaS) | Cisco cloud, viewed in Security Cloud Control; needs a subscription | No on-premises infrastructure is wanted |
| Security Analytics and Logging (On-Premises) | Secure Network Analytics appliances | Events must stay on site, with long retention |
| **On-premises Management Center for analytics only** | The existing Management Center | You move configuration to the cloud but want to keep the event views and reports you know |

In the last case, the device has two managers with different jobs: the cloud-delivered manager owns the **configuration**, and the on-premises one receives **events** only. These analytics-only devices still count toward the device limit of the on-premises manager. Devices can also send syslog directly to your own collector.

<!-- section: choose | objectives: 1.4.1 -->
## Requirement to answer

| Requirement | Answer |
| --- | --- |
| No manager to install or upgrade; many small sites | Cloud-delivered Firewall Management Center |
| No management dependency on the internet; isolated network | Management Center appliance or Management Center Virtual on premises |
| Up to 25 devices, existing VMware servers, no new hardware | FMCv25 |
| Management Center Virtual with high availability | FMCv10, FMCv25 or FMCv300, two peers on the same supported platform |
| Ship a new firewall to a branch without technical staff | Zero-touch provisioning with the serial number |
| Resilient virtual firewalls in AWS | Threat Defense Virtual cluster with a load balancer |
| Cloud configuration, but events stay on premises | Analytics-only Management Center, or Security Analytics and Logging (On-Premises) |

<!-- section: key-points -->
## Key points

- The place of the firewall and the place of the manager are independent choices; they communicate over TCP 8305.
- Threat Defense Virtual: the tier limits throughput and remote access VPN sessions; vCPUs and memory decide the real performance and scale.
- Public cloud: no failover pair, use a cluster (AWS, Azure, GCP). Private cloud: failover, or a cluster on VMware and KVM.
- Management Center Virtual: licensed for 2, 10, 25 or 300 devices; no high availability with FMCv2; the manager role change is manual.
- Cloud-delivered manager: Cisco operates it, up to 2,000 devices, version 7.2 or later, onboarding by registration key or by serial number.
- Onboarding resets the policies of the device; migration keeps most of them.
- Events are a separate choice: SaaS, on-premises appliances, or an analytics-only Management Center.
