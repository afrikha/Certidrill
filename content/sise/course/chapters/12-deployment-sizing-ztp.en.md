How many ISE nodes you need, which personas they share and which appliance or virtual machine each one runs on depends on the number of concurrent endpoints and on the services you enable. Topics 1.2, 1.3 and 1.4 are all "Describe": exam items give a number of endpoints, a list of sites or a platform constraint and ask for the deployment model, the node layout, the appliance or VM size, the disk to allocate, or how zero-touch provisioning (ZTP) installs a node. The figures in this chapter come from the Cisco ISE 3.5 Installation Guide and the Performance and Scalability Guide for Cisco ISE; personas themselves are in chapter 11.

<!-- section: deployment-models | objectives: 1.2.1 -->
## Standalone, small, medium and large deployments

| Model | Layout | Limits |
| --- | --- | --- |
| Standalone | One node runs every persona (PAN, MnT, PSN, pxGrid) | No redundancy: Cisco says not to use it in production |
| Small | Two nodes, each running every persona; one primary, one secondary for redundancy | Optionally one more node as a dedicated PSN, pxGrid node or health check node, for load sharing only: the scale limits do not change |
| Medium | PAN, MnT and pxGrid together on two nodes (primary and secondary, same hardware model); PSNs on dedicated nodes | Up to six PSNs; at most eight nodes (two PAN/MnT/pxGrid plus six PSNs, or two PAN/MnT plus four PSNs and two pxGrid/SXP nodes) |
| Large | Two PANs, two MnT nodes, pxGrid nodes and PSNs, each on dedicated nodes | Up to 50 PSNs and four pxGrid nodes; at most 58 nodes |

Hardware rules that come with the models: in a large deployment the primary and secondary PAN use the same hardware model, the two MnT nodes use the same model, and the MnT model is the same as or higher than the PAN's. PSN and pxGrid nodes can use the same or a lower model than the PAN/MnT nodes. In a medium deployment, the Policy Service persona is not enabled on the nodes that run Administration or Monitoring.

> **Exam tip.** The current Performance and Scalability Guide adds that cumulative patch 5 of ISE 3.5 (December 2026) raises the large-deployment limit to 100 PSNs and 104 nodes. Exam questions are written for the base release: answer 50 PSNs unless a stem says otherwise.

**Choosing a model** (RADIUS workloads, Performance and Scalability Guide):

| Concurrent active sessions | Model |
| --- | --- |
| Up to 50,000 | Small |
| Up to 150,000 | Medium |
| More than 150,000 | Large, with dedicated MnT nodes |

Each endpoint with a unique MAC address counts as one active session, whatever the session type (802.1X, MAB, guest, BYOD, posture). A large deployment supports up to 2,000,000 active sessions when the PAN and MnT nodes are SNS 3695, 3795 or 3895 (or equivalent VMs).

A **split deployment** separates personas across nodes and shares the AAA load between the primary and secondary nodes, each able to carry the full load if the other fails. A **medium** deployment grows from it by moving AAA to dedicated PSNs and leaving configuration and logging on the original nodes.

Design guidelines that the exam turns into "which design meets the requirement" items:

- Place PSNs close to the workloads and to the identity sources (Active Directory, LDAP) they query.
- Behind a load balancer, make sessions sticky on the Calling-Station-ID (the endpoint MAC address).
- Put PSNs in node groups when the deployment uses URL redirection (posture, guest, MDM).
- With several data centers, group PSNs per data center and give the NADs primary, secondary and tertiary RADIUS servers in different data centers; plan N+1 or N+2 redundancy inside a PSN group.
- Reserve dedicated PSN groups for TACACS+, RADIUS, guest and BYOD workloads, and separate PSNs for TrustSec; with heavy device administration (scripts, network management systems), use a separate deployment for TACACS+.
- Keep network latency between the primary PAN and every other node under 300 ms.

Besides SNS appliances and on-premises hypervisors, ISE runs natively on AWS (from ISE 3.1), Microsoft Azure and Oracle Cloud Infrastructure (from 3.2), and as a VMware VM on VMware Cloud on AWS, Azure VMware Solution and Google Cloud VMware Engine.

> **Exam trap.** A small deployment with a third node is still a small deployment: the extra PSN or pxGrid node shares the load, but the session limit stays that of the two PAN/MnT nodes. To serve more sessions, move to medium or large.

<!-- section: appliances-and-scale | objectives: 1.3.1 -->
## SNS appliances and what they support

ISE 3.5 is verified on nine Cisco Secure Network Server appliances, in three series of small, medium and large models:

| Size | SNS 3600 | SNS 3700 | SNS 3800 |
| --- | --- | --- | --- |
| Small | SNS 3615 | SNS 3715 | SNS 3815 |
| Medium | SNS 3655 | SNS 3755 | SNS 3855 |
| Large | SNS 3695 | SNS 3795 | SNS 3895 |

The SNS 3800 series, based on the Cisco UCS C225 M8 server, is supported from ISE 3.3 patch 7: SNS 3815 (64 GB RAM, 16 cores, 32 threads) for small deployments, SNS 3855 (128 GB, 24 cores, 48 threads) and SNS 3895 (256 GB, 24 cores, 48 threads) with redundant disks and power supplies for larger ones. Cisco recommends the **SNS 3895 for the PAN and MnT personas**. You cannot add memory, processors or disks to an SNS appliance.

**Maximum concurrent active sessions per deployment**, by the appliance that runs PAN and MnT:

| PAN/MnT appliance | Small | Medium | Large |
| --- | --- | --- | --- |
| SNS 3615 | 12,500 | 12,500 | Unsupported |
| SNS 3715 or 3815 | 25,000 | 75,000 | Unsupported |
| SNS 3655 | 25,000 | 25,000 | 500,000 |
| SNS 3755 or 3855 | 50,000 | 150,000 | 750,000 |
| SNS 3695 | 50,000 | 50,000 | 2,000,000 |
| SNS 3795 or 3895 | 50,000 | 150,000 | 2,000,000 |

**Maximum concurrent active sessions per PSN:**

| PSN appliance | Dedicated PSN (only the PSN persona) | Shared PSN (several personas) |
| --- | --- | --- |
| SNS 3615 | 25,000 | 12,500 |
| SNS 3715, 3815, 3655 | 50,000 | 25,000 |
| SNS 3755, 3855, 3695, 3795, 3895 | 100,000 | 50,000 |

The SNS 3795 and 3895 bring more RAM and faster disks, which helps PAN and MnT, not a dedicated PSN. Small models with 32 GB of memory (SNS 3615, 3715) acting as PAN or MnT in small or medium deployments should carry only RADIUS or only TACACS+, not both at scale; resource-hungry features (AI and ML profiling, ACI integration, Workload Connectors, System 360 monitoring and log analytics) belong on the SNS 3815 or on a medium or large model.

**Authentication rates** depend on the method and the identity store. Examples for one dedicated PSN, in transactions per second:

| Method | SNS 3615, 3715, 3815 | SNS 3655, 3755, 3695, 3795, 3855, 3895 |
| --- | --- | --- |
| PAP, internal users | 900 | 1,300 |
| MAB, internal endpoints | 500 | 1,000 |
| PEAP (MSCHAPv2), internal users | 150 | 200 |
| PEAP (MSCHAPv2), Active Directory | 150 | 175 |
| EAP-TLS, internal users | 150 | 200 |

Other limits from the same guide: 50 Active Directory join points, 300,000 internal users, 200 policy sets, 3,000 authorization rules (Cisco advises no more than 600 in one policy set), 1,000 endpoint identity groups, 10,000 network device groups.

> **Exam trap.** The session figure of a deployment is set by the PAN/MnT nodes, the session figure of a PSN by the PSN model and whether it is dedicated. A shared PSN handles half the sessions of a dedicated one on the same hardware.

<!-- section: virtual-machines | objectives: 1.3.1 -->
## Virtual machine specifications

A VM must have the same resources as the SNS appliance it replaces, **reserved**, not shared or oversubscribed. Because of hyperthreading, a VM needs **twice as many vCPUs as the appliance has cores**: an SNS 3615 has 8 cores (16 threads), so its VM equivalent needs 16 vCPUs. The OVA templates apply these reservations automatically:

| VM size (appliance) | vCPUs | Memory |
| --- | --- | --- |
| Extra Small | 8 | 32 GB |
| Small (SNS 3615 / 3715 / 3815) | 16 / 24 / 32 | 32 / 32 / 64 GB |
| Medium (SNS 3655 / 3755 / 3855) | 24 / 40 / 48 | 96 / 96 / 128 GB |
| Large (SNS 3695 / 3795 / 3895) | 24 / 40 / 48 | 256 GB |

| Requirement | Value |
| --- | --- |
| CPU | 2.0 GHz or faster |
| Disk | One single virtual disk, 300 GB to 2.4 TB; 512n and 512e disks only (no 4Kn); hosts with disks of at least 10,000 RPM recommended |
| Storage performance | At least 50 MB/s write and 300 MB/s read (`show tech-support` displays them) |
| NICs | One required, two or more recommended, up to six; VMware adapters E1000E or VMXNET3 |
| Hypervisors | VMware ESXi 7.0, 8.0 and 9.0; Linux KVM on QEMU 2.12.0-99 or later; Microsoft Hyper-V (and Azure Stack HCI 23H2 or later); Nutanix AHV (ISO image only, never the OVA); Red Hat OpenShift Virtualization on OpenShift 4.19 or later (supported from ISE 3.4 patch 4; ISO image only, never the OVA) |
| CPU and memory limits | Set to Unlimited in VMware; hard disk shares set to High |

| Persona | Minimum disk for production | Maximum |
| --- | --- | --- |
| Dedicated Policy Service or pxGrid | 300 GB | 2.4 TB |
| Administration, Monitoring, standalone, or any combination with them | 600 GB | 2.4 TB |

Rules the exam likes:

- **No VM snapshots**: Cisco does not support them for backup, and they can corrupt the configuration.
- **Run `application stop` before `halt`** or powering off a VM, to avoid database corruption.
- **Decreasing** RAM or CPU means reimaging ISE with the new VM configuration (Installation Guide, virtual machine size recommendations; the disk space guidelines give the steps: back up, reimage, restore); **increasing** them does not. A larger disk is only detected after the node is deregistered, the VM settings updated and ISE reinstalled.
- On a Monitoring node, **60 % of the disk** stores logs: a 600 GB MnT keeps 360 GB of logs, and every 100 GB added gives 60 GB more. Cisco's example: 100,000 endpoints produce about 4 GB of logs a day, so 600 GB keeps about 76 days.
- vMotion (hot migration) and cold migration are both supported, for any persona.

The **Extra Small** VM (8 vCPUs, 32 GB) exists only on hypervisors and in the cloud, never as an appliance. The Performance and Scalability Guide describes two uses: **PSNLite**, a dedicated PSN with 300 GB and up to 12,000 sessions (from ISE 3.2), and **ISELite**, a standalone node with 600 GB for up to 1,000 endpoints in a small office (from ISE 3.4, RADIUS or TACACS+ only). The Installation Guide says that only the PSN persona can be enabled on an Extra Small VM.

> **Exam trap.** "Two NICs and a VM snapshot schedule for backups" is wrong on the second point: ISE backups go to a repository, never to hypervisor snapshots. And "add vCPUs equal to the appliance's core count" undersizes the VM by half.

<!-- section: zero-touch-provisioning | objectives: 1.4.1 -->
## Zero-touch provisioning

**ZTP** (available since ISE 3.1) installs and configures an ISE node without anyone typing the setup dialog: it can also apply patches and hot patches and enable infrastructure services. The settings come from one of two sources:

| Method | How it is delivered | Where it works |
| --- | --- | --- |
| ZTP configuration image file (`.img`) | Mapped as a second CD/DVD drive next to the ISE installation ISO (or as the only drive with the OVA) | VMs, OVA installations and SNS appliances; the only method for appliances, where it works through CIMC virtual media only |
| VM user data | The `ise-ztp.conf` content, Base64-encoded, in the VMware parameter `guestinfo.ise.ztp` (VM Options > Advanced > Configuration Parameters) | VMware ESXi 7.0 and later |

If both are configured on a VM, the **user data wins**. On Microsoft Hyper-V, ZTP uses an `.iso` file and a Generation 2 VM, not an `.img` file.

The configuration file carries the setup parameters: **hostname, IP address, netmask, default gateway, DNS domain, primary name server, NTP server, system time zone, SSH, username and password**. Optional entries add IPv6, a patch, a hot patch, services and a repository. ISE 3.5 adds the `management_interface` attribute to choose the management interface. Patches are downloaded from **TFTP, HTTP, HTTPS or NFS repositories with anonymous access** only, and those repositories are not visible in the GUI afterwards. Write `http` in lowercase in the file, or the patch download fails. Flags `SkipIcmpChecks`, `SkipDnsChecks` and `SkipNtpChecks` (default false) skip the reachability checks.

The image is built on a Linux host (RHEL, CentOS or Ubuntu) with Cisco's script:

```bash
./create_ztp_image.sh ise-ztp.conf ise-ztp.img
```

When the installation media boots, the console shows the boot menu and a countdown; with no key pressed (or Enter alone), ZTP starts after 150 seconds instead of booting from the hard disk:

```text
Automatic installation starts in 150 seconds.
Available boot options:
[1] Cisco ISE Installation (Keyboard/Monitor)
[2] Cisco ISE Installation (Serial Console)
[3] System Utilities (Keyboard/Monitor)
[4] System Utilities (Serial Console)
[5] Hard Disk
Enter boot option and press <Enter>.
boot:
```

Follow ZTP on the **serial console**: installation logs appear there until the setup prompt. If no configuration image is mapped, the automatic installation exits with "The ZTP configuration image is missing or improper"; on an existing VM, choose option 5 within 150 seconds to boot the installed system. Invalid setup values stop the installation with an error such as "Sync with NTP server failed": build a corrected image and reboot. After the services start, unmount the image manually. SNS appliances can also be driven remotely with the UCS (CIMC) XML API: map the ISO and the image as virtual media, set virtual media first in the boot order, enable Serial over LAN and power-cycle.

Two security features come with ZTP:

- **Public key authentication**: put an SSH public key in the configuration file and log in to the CLI with the private key (`ssh -i`); password-based SSH is then disabled until you enter `no service sshd PubkeyAuthentication`.
- **First login password change**: the password in the file is plain text, so ISE forces a change at the first GUI login (enabled by default with ZTP).

> **Exam trap.** On an SNS appliance, ZTP works only with the `.img` configuration file mapped through virtual media; VM user data is a VMware ESXi option. And the plain-text password of the file is why ISE forces a password change at the first GUI login.

<!-- section: key-points -->
## Key points

- Standalone: one node, not for production. Small: two nodes with every persona (plus one optional PSN, pxGrid or health check node), up to 50,000 sessions. Medium: PAN/MnT/pxGrid on two nodes, up to six PSNs, eight nodes, up to 150,000 sessions. Large: dedicated personas, up to 50 PSNs, four pxGrid nodes, 58 nodes, up to 2,000,000 sessions.
- Deployment capacity follows the PAN/MnT appliance; PSN capacity follows the PSN model, halved when the PSN is shared.
- SNS x15 small, x55 medium, x95 large in the 3600, 3700 and 3800 series; SNS 3895 recommended for PAN and MnT.
- VMs: reserved resources equal to the appliance, vCPUs = 2 x appliance cores, one disk of 300 GB (PSN, pxGrid) or 600 GB (PAN, MnT) up to 2.4 TB, no snapshots, `application stop` before power-off.
- MnT disk: 60 % for logs.
- ZTP (ISE 3.1+): `.img` configuration file (VMs, OVA, appliances via CIMC virtual media) or VMware user data `guestinfo.ise.ztp` (user data wins); 150-second boot countdown; anonymous repositories for patches; public key SSH and forced first-login password change.
