The control components (SD-WAN Manager, formerly vManage; SD-WAN Validator, formerly vBond; SD-WAN Controller, formerly vSmart) can be hosted by Cisco or deployed by you. Objective 2.1 covers the Cisco-hosted cloud. Objective 2.2 covers customer-hosted deployments: which hosting platforms are supported, how each component is installed and brought into the overlay, and how many of each you need for scale and redundancy. Exam questions mix design choices ("which model gives the customer control over syslog?") with installation details ("which value must every control component share?").

<!-- section: cloud-hosted | objectives: 2.1.1 -->
## Cisco-hosted control components

Cisco offers two hosted models, both ordered and managed through the Cisco Catalyst SD-WAN Portal (`ssp.sdwan.cisco.com`):

| | Cisco SD-WAN Cloud (formerly Cloud-delivered Catalyst SD-WAN) | Cisco SD-WAN Cloud-Pro |
| --- | --- | --- |
| Who operates the fabric | Cisco runs almost all fabric operations | Cisco hosts dedicated control components for one customer; the customer administers them |
| Sizing | Not chosen by the customer | You choose the number of Managers (1, 3 or 6), Validators (minimum 2) and Controllers (minimum 2) |
| Cloud and location | Limited set of US, EU and APAC locations; you cannot choose where the controllers run | AWS or Azure (government sites AWS only); primary and secondary locations; a single region gives two availability zones |
| Limits | IOS XE Catalyst SD-WAN edges only (no vEdge); no Multi-Region Fabric; no integration with on-premises AAA, TACACS or syslog servers; no On-Demand Troubleshooting; Cisco (CCO) identity provider only | The model Cisco points to for features that Cisco SD-WAN Cloud lacks; bring-your-own identity provider is available only here |

To build a Cisco SD-WAN Cloud fabric you need a Smart Account, a Virtual Account and the Smart Account administrator role. You create the fabric in the portal, then add devices with **Sync Smart Account**. Software follows a release category, Recommended or Early Adopter (Early Adopter is required for the 8000 Series Secure Routers, and you cannot move back). The portal enforces multifactor authentication by default.

For Cloud-Pro, a new fabric can wait up to 24 hours for manual approval. Access to the hosted SD-WAN Manager is limited by **inbound rules** (up to 200, of type All, SSH, HTTPS or custom TCP/UDP). WAN Edge routers do not need an inbound rule: they reach the control components over DTLS or TLS and are accepted if their serial number is on the allowed list. A migration from Cloud-Pro to Cisco SD-WAN Cloud is requested through a Cisco TAC case and performed by the Cisco Cloud Operations team. It can take up to 6 hours; plan a window of at least 8 hours.

> **Exam trap.** The inbound rules of a Cloud-Pro fabric protect the management GUI and SSH access. Adding a branch public address to them is not required for the branch to join the overlay.

<!-- section: hosting-platforms | objectives: 2.2.1 -->
## Customer-hosted platforms: private and public

| Type | Platforms | Notes |
| --- | --- | --- |
| Private (on premises) | VMware ESXi, KVM, Nutanix AHV (from 20.12) | You deploy the images from the Software Download site; check the supported hypervisor versions in the compatibility matrix |
| Public (customer cloud) | AWS, Microsoft Azure | Minimum release 20.6.1; the AWS images are provided on request, not on the AWS Marketplace; Cisco does not support the cloud infrastructure itself |

The recommended computing resources come from the Cisco Catalyst SD-WAN Control Components Compatibility Matrix and Recommended Computing Resources. For SD-WAN Manager instances:

| Instance | vCPU | RAM | Storage |
| --- | --- | --- | --- |
| Small | 16 | 32 GB | 500 GB |
| Medium | 32 | 64 GB | 1 TB |
| Large | 32 | 128 GB | 5 TB |

Storage can be sized up to 10 TB on premises and in a customer cloud. Validator and Controller resources for Cisco-hosted overlays are chosen by Cisco Cloud Ops.

<!-- section: install-manager | objectives: 2.2.2 -->
## Installing SD-WAN Manager

The onboarding guide brings up the control components in this order: SD-WAN Manager, then the Validator, then the Controller, and only then the WAN Edge routers.

1. **Create the virtual machine** from the OVA (ESXi) or the image (KVM). Add a second virtual disk for the database. Give it a tunnel interface (VPN 0), a management interface (VPN 512) and, for a cluster, a third interface for cluster traffic.
2. **First boot, on the console**: the default user name and password are `admin` / `admin`, and you change the password. Choose the persona (Compute+Data, Compute, or Data), which cannot be changed later, then select and format the storage device.
3. **Minimal configuration** of each instance: system IP, site ID, organization name, Validator address, a VPN 0 interface with a tunnel interface, and VPN 512.
4. **First-time settings in the GUI** (`https://` address on port 8443): under Administration > Settings, set the organization name, the Validator address, and the certificate settings.
5. **Generate the SD-WAN Manager certificate**.
6. **Create the cluster**, if the design has one: first the three Compute+Data nodes, then any Data nodes.

The organization name must be identical on every control component and WAN Edge router, and it is case-sensitive. It also appears in the certificates.

> **Exam trap.** The persona belongs to a cluster design: a single-node Manager is Compute+Data. A node created as Data cannot later become Compute+Data; you redeploy it.

<!-- section: install-validator-controller | objectives: 2.2.2 -->
## Installing the Validator and the Controller

The Validator and the Controller run the Viptela-based CLI (`config`, then `commit and-quit`), not IOS XE. A minimal Validator configuration, in the layout of the guide's running configuration:

```text
system
 host-name Validator1
 system-ip 10.255.0.3
 organization-name "Example-Org"
 vbond 203.0.113.10 local
!
vpn 0
 interface ge0/0
  ip address 203.0.113.10/24
  tunnel-interface
  no shutdown
 !
 ip route 0.0.0.0/0 203.0.113.1
!
```

- `vbond ... local` makes the device a Validator. The address must be public (or a 1:1 NAT) because every WAN Edge must reach it, and because the Validator is the NAT traversal point that tells devices their translated address.
- The Validator uses DTLS on UDP 12346 and never performs port hopping.
- Validators are usually placed in a DMZ.
- `upgrade-confirm` (1 to 60 minutes) reverts to the previous image if an upgrade is not confirmed in time.

The Controller needs `system-ip`, `site-id`, `domain-id`, `vbond` (DNS name or IP address) and a VPN 0 interface with `tunnel-interface`, `allow-service netconf`, a `color` and a default route. All Controllers must have identical control policies.

Then, in SD-WAN Manager, run **Workflows > Workflow Library > Add Controller and Validator Components**. Certificates can be requested manually (CSR), automatically (Control Components set to Cisco in the certificate settings, with Smart Account credentials), or later. Until a component has a signed certificate, it cannot form control connections. After the overlay is up, replace the CLI configuration with templates or configuration groups (System, AAA and VPN interface features).

> **Exam tip.** If you host your own ZTP server, one Validator acts as the enterprise ZTP server (`vbond ... local ztp-server`), and the enterprise DNS redirects `ztp.cisco.com` to it. With the Cisco-hosted ZTP service, you do not need it.

<!-- section: scale-redundancy | objectives: 2.2.3 -->
## Scalability: how many of each

Sizing tables assume half of the Controllers in each of two data centers. The tested maximums per overlay are 8 Validators and 12 Controllers.

| WAN Edge devices | Controllers | Validators |
| --- | --- | --- |
| Up to 2,500 | 2 | 2 |
| 2,500 to 4,000 | 4 | 2 |
| 4,000 to 5,000 | 4 | 4 |
| 5,000 to 7,500 | 6 | 4 |
| 7,500 to 8,000 | 8 | 4 |
| 8,000 to 10,000 | 8 | 6 |
| 10,000 to 12,500 | 10 | 6 |

SD-WAN Manager, with the Application Intelligence Engine (SAIE) disabled:

| Devices | Deployment |
| --- | --- |
| Up to 1,500 | One node (Small under 250 devices, Large above) |
| 1,000 to 5,000 | Three-node cluster |
| 2,000 to 12,500 | Six-node cluster |

Beyond these numbers, you build several overlays.

**Manager cluster rules:**

- A cluster has at least three nodes. Valid combinations are three Compute+Data nodes; three Compute+Data plus three Data nodes; or three Compute plus three Data nodes (upgrade case only). Data nodes are added after the three Compute+Data nodes.
- All nodes are active and keep a full mesh of sessions. The cluster interface must stay on a private network.
- In a three-node cluster only one node can fail. With two nodes down, the GUI becomes read-only and no new logins are accepted.

<!-- section: redundancy | objectives: 2.2.3 -->
## Redundancy of each component

| Component | Redundancy model |
| --- | --- |
| Validator | Several Validators behind one DNS name that resolves to all their addresses; devices try them in turn (a DNS name is best practice even with one Validator). Validators do not talk to each other, and a Validator failure has no effect on the data plane |
| Controller | Controllers keep a full mesh of DTLS or TLS control connections and OMP sessions, and each Controller keeps a permanent connection to every Validator. Each WAN Edge connects to two Controllers by default. Spread them geographically |
| Manager | The only stateful component. A cluster gives scale and node redundancy inside one data center; disaster recovery uses a primary and a secondary cluster (same hypervisor type and same release), with failover triggered by an administrator or, from Release 26.2.1, automated: a separate arbitrator node monitors both clusters and takes part in the switchover decision. Controllers and Validators in both data centers connect only to the primary cluster |

Controller **affinity** decides which Controllers a WAN Edge prefers:

On each Controller you set `system controller-group-id` (0 to 100); Controllers in one data center can share an identifier or use different ones (preferred and backup groups). On the WAN Edge:

```text
Edge1(config)# system controller-group-list 1 2
Edge1(config)# system max-omp-sessions 2
Edge1(config)# sdwan interface GigabitEthernet1 tunnel-interface max-control-connections 2
```

- `controller-group-list` should list every group in the overlay, for extra redundancy.
- `max-omp-sessions` limits OMP sessions for the router (default 2). `max-control-connections` (0 to 100) limits control connections per tunnel; its default is the `max-omp-sessions` value. When the two differ, the lower value applies to the tunnel.
- `tunnel-interface exclude-controller-group-list` keeps one transport away from some groups; those groups must be a subset of the system list.
- `show sdwan control affinity config` and `show sdwan control affinity status` show the result.

> **Exam trap.** A Manager cluster is not a disaster recovery solution: its nodes sit in one data center. Surviving the loss of a data center needs a second cluster in standby.

<!-- section: key-points -->
## Key points

- Cisco SD-WAN Cloud: Cisco operates, fewer features (no MRF, no on-premises AAA or syslog), IOS XE edges only. Cloud-Pro: dedicated, sized by you on AWS or Azure.
- Customer-hosted: ESXi, KVM, Nutanix AHV on premises; AWS or Azure in your own cloud account.
- Bring-up order: Manager, Validator, Controller, then WAN Edges; same organization name everywhere; signed certificates before control connections.
- Manager persona (Compute+Data, Compute, Data) is fixed at first boot; a cluster has at least 3 nodes and survives one node failure.
- Validator: public or 1:1 NAT address, `vbond ... local`, UDP 12346, no port hopping, DNS name for redundancy.
- Two Controllers and two Validators up to 2,500 devices; tested maximum 12 Controllers and 8 Validators per overlay.
