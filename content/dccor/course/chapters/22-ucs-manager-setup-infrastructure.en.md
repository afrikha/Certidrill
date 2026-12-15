Cisco UCS Manager is the management software embedded in a pair of fabric interconnects (FIs). It manages the FIs themselves, the chassis and rack servers connected to them, and every server's identity through service profiles. DCCOR objective 2.2 starts with the initial setup of the FI cluster (2.2.1) and the management of the physical infrastructure (2.2.2): equipment policies, chassis and I/O module discovery, power, port roles and switching modes. Pools, policies and templates for LAN, SAN and servers are covered in the next chapters. Facts follow the Cisco UCS Manager Getting Started, Infrastructure Management and Network Management guides, Release 6.0.

<!-- section: building-blocks | objectives: 2.2.2 -->
## The UCS Manager domain

A **UCS domain** is a pair of fabric interconnects with everything attached to them. The FIs are the access layer for all servers and form a high-availability cluster for UCS Manager: one FI holds the **primary** role, the other the **subordinate** role. These roles concern management only: both FIs forward data, each for its own fabric (A or B), and the IOM cabling described below spreads the traffic across both.

| Component | Role |
| --- | --- |
| Fabric interconnects | Switching and management for the domain; current models in the 6.0 guides: UCS 6454, 64108, 6536, 6652, 6664 and the Fabric Interconnects 9108 100G (UCS X-Series Direct, built into an X9508 chassis) |
| I/O module (IOM), or Intelligent Fabric Module (IFM) in an X9508 chassis | Connects a chassis to the FIs; behaves as a remote line card of the FI |
| Chassis | UCS X9508 (supported by UCS Manager from release 4.3(2); the 4.3 release notes list it as new hardware in 4.3(2b)) or the older 5108 blade chassis |
| Rack servers | C-Series servers connected directly to the FIs or through a fabric extender (FEX) |

Each chassis has two IOMs: **IOM 1 connects to FI A and IOM 2 to FI B**, never cross-connected, because each IOM acts as a line card of one FI. Upstream, both FIs connect to the LAN (usually with port channels to a pair of Nexus switches in vPC) and to the SAN.

UCS B-Series blade servers and the 5108 chassis reached end of sale on December 31, 2025: new blade deployments use the UCS X-Series with the X9508 chassis.

<!-- section: initial-setup | objectives: 2.2.1 -->
## Initial setup of the fabric interconnect cluster

A cluster needs **three IP addresses** on the management subnet: one for each FI's mgmt0 interface and one **virtual IP address**, which defines the UCS Manager instance and is the address you manage the domain from. Both FIs must run the same UCS Manager version, and the L1 and L2 ports of the two FIs are cabled together before the setup.

The first FI is configured from its console with the setup wizard. The layout follows the Getting Started guide, with documentation addresses:

```text
Enter the installation method (console/gui)? console
Enter the setup mode (restore from backup or initial setup) [restore/setup]? setup
You have chosen to setup a new switch. Continue? (y/n): y
Enter the password for "admin":
Confirm the password for "admin":
Do you want to create a new cluster on this switch (select 'no' for standalone setup or if you want this switch to be added to an existing cluster)? (yes/no) [n]: yes
Enter the switch fabric (A/B): A
Enter the system name: FI
Mgmt0 IPv4 address: 192.0.2.11
Mgmt0 IPv4 netmask: 255.255.255.0
IPv4 address of the default gateway: 192.0.2.1
Virtual IPv4 address: 192.0.2.10
Configure the DNS Server IPv4 address? (yes/no) [n]: yes
 DNS IPv4 address: 192.0.2.53
Configure the default domain name? (yes/no) [n]: yes
 Default domain name: example.com
Join centralized management environment (UCS Central)? (yes/no) [n]: no
Apply and save the configuration (select 'no' if you want to re-enter)? (yes/no): yes
```

The second FI detects its peer and asks for much less:

```text
Enter the installation method (console/gui)? console
Installer has detected the presence of a peer Fabric interconnect. This Fabric interconnect will be added to the cluster. Continue (y/n) ? y
Enter the admin password of the peer Fabric Interconnect:
Peer Fabric interconnect Mgmt0 IPv4 Address: 192.0.2.12
Apply and save the configuration (select 'no' if you want to re-enter)? (yes/no): yes
```

The prompt "Peer Fabric interconnect Mgmt0 IPv4 Address" asks, in the words of the guide's procedure step, for "the IP address for the management port on the subordinate fabric interconnect": the mgmt0 address of this second FI (192.0.2.12 here), not that of FI A. The system name gets a suffix per fabric (FI-A and FI-B), which is also the CLI prompt. Verify the cluster over SSH:

```text
FI-A# show cluster state
Cluster Id: 0x4432f72a371511de-0xb97c000de1b1ada4
A: UP, PRIMARY
B: UP,
SUBORDINATE HA READY
```

"HA READY" means the subordinate can take over. `show cluster extended-state` adds details for troubleshooting (membership, leadership and heartbeat states).

The same wizard can run from a browser (installation method `gui`), and `restore` rebuilds the FI from a backup. Answering `no` to the cluster question creates a standalone (non-cluster) FI, without resiliency. Fabric interconnects that support it also offer Intersight Managed Mode at this point; the choice between UCS Manager and Intersight is made during the initial setup, and changing it later means erasing the configuration.

After the console setup, the Getting Started guide orders the initial configuration: administrative policies (DNS, NTP, time zone), equipment policies, unified ports (configure the primary FI first), server ports, then LAN and SAN connectivity, then the workloads.

> **Exam trap.** If the second FI does not detect its peer, the Getting Started guide says to check the L1 and L2 connections between the FIs and that the first FI was set up for a cluster (answer `yes` to the cluster question), not as a standalone FI.

<!-- section: equipment-policies | objectives: 2.2.2 -->
## Equipment policies: discovery, link grouping and power

Global equipment policies are under **Equipment**, **Policies** tab, **Global Policies** subtab.

**Chassis/FEX discovery policy.** The action sets the minimum number of links between an IOM and its FI for a chassis to be discovered: 1, 2, 4 or 8 links, or **platform max**.

| Chassis wired with | Policy lower than the wiring | Policy equal | Policy higher than the wiring |
| --- | --- | --- | --- |
| Result | Discovered with the policy's number of links; re-acknowledge to use the others | Discovered with all links | Chassis connections and servers not discovered |

Cisco recommends setting the policy to the smallest number of links used in the domain. After a policy change, **acknowledge the IOM rather than the whole chassis** to avoid disruption, one IOM at a time while watching for faults.

**Link grouping preference.** With **None**, each server is statically pinned to one IOM uplink; with **Port Channel**, all links from an IOM to its FI form one fabric port channel, so the loss of one link does not isolate servers. On UCS 6400 and 6500 Series FIs and on X-Series Direct, link grouping is always Port Channel and is not configurable. The per-chassis **chassis connectivity policy** is set to Global by default (the chassis inherits the discovery policy).

**Rack server discovery policy.** Decides whether a newly connected rack server is discovered immediately or waits for user acknowledgment, and which scrub policy applies.

**Power policy.** Sets the PSU redundancy of the chassis:

| Policy | Meaning |
| --- | --- |
| Non Redundant | The minimum number of PSUs needed is turned on, with the load balanced between them |
| N+1 | One extra PSU for redundancy (in general, at least three PSUs) |
| N+2 | Two extra PSUs; X9508 chassis only, treated as N+1 on other chassis |
| Grid | Two power sources are turned on, or the chassis needs more than N+1 redundancy |

**MAC address table aging** sets how long the FIs keep an inactive MAC entry.

<!-- section: ports-modes | objectives: 2.2.2 -->
## Fabric interconnect ports and switching modes

By default, all FI ports are unconfigured. You give each one a role:

| Port role | Connects to |
| --- | --- |
| Server port | IOM, IFM, FEX or rack server |
| Ethernet uplink port | Upstream LAN switches |
| FC uplink port | Upstream SAN (for example MDS switches) |
| FC storage port | A storage array connected directly (FC switch mode) |
| Appliance port | Directly attached NAS or appliance (Ethernet end-host mode only) |
| Monitor port | Analyzer for traffic monitoring |

**Unified ports** can run Ethernet or Fibre Channel. On the 6454 and 64108, the first 16 ports are unified and are converted to Fibre Channel in groups (the slider moves from left to right, so FC ports form a block starting at port 1). On X-Series Direct, unified ports 1 and 2 carry Fibre Channel through breakout cables. For the 6536, the UCS Manager 6.0 guide contradicts itself: its port description and FC breakout procedure use ports 33 to 36 with four-port breakout cables (the range the IMM port policy page also gives), while a note on the same page says that unified port capability is restricted to the first 16 ports; check the hardware installation guide of the model before you plan FC ports on a 6536. Changing the **port mode** (Ethernet to FC or back) deletes the port configuration and reboots the FI, so it needs a maintenance window; changing the **port type** (server to uplink, for example) does not reboot the FI.

Each FI has an Ethernet and a Fibre Channel **switching mode**:

| Mode | Behavior | Use |
| --- | --- | --- |
| Ethernet end-host mode (default) | FI acts as an end host to the LAN; no STP; avoids loops by never forwarding between uplinks and pinning server traffic to one uplink at a time | Layer 2 aggregation (or VSS) upstream |
| Ethernet switch mode | Traditional Ethernet switching with STP | FI connected directly to a router, or Layer 3 aggregation or VLAN in a box upstream |
| FC end-host mode (default) | Synonymous with N Port Virtualization (NPV): the FI represents the servers' vHBAs to the upstream SAN | Upstream SAN fabric (MDS switches) |
| FC switch mode | FI acts as a Fibre Channel switch | Storage connected directly to the FI, for example a pod without a SAN |

Changing either switching mode logs you out and restarts the FI (both FIs in a cluster).

> **Exam tip.** End-host mode is the default for both Ethernet and FC: no spanning tree towards the LAN, no FC domain towards the SAN. Choose switch mode only when the FI must switch locally (directly attached storage in FC, or a topology that needs STP in Ethernet).

<!-- section: key-points -->
## Key points

- A UCS domain is two FIs in a cluster (primary and subordinate) running UCS Manager; three management IP addresses (two mgmt0 plus the virtual IP).
- Console wizard on FI A (cluster yes, fabric A, system name, mgmt0, gateway, virtual IP, DNS, domain); FI B joins its peer; verify with `show cluster state` (HA READY).
- IOM 1 to FI A, IOM 2 to FI B, never crossed; IOMs act as remote line cards. New blade deployments use the X-Series (B-Series and 5108 end of sale 2025-12-31).
- Chassis/FEX discovery policy: 1, 2, 4, 8 links or platform max; fewer links than the policy = not discovered; acknowledge the IOM after policy changes.
- Link grouping Port Channel (always on 6400, 6500 and X-Series Direct) or None (static pinning); power policy Non Redundant, N+1, N+2 (X9508 only) or Grid.
- Port roles: server, uplink, FC uplink, FC storage, appliance, monitor; port mode change reboots the FI, port type change does not.
- End-host mode is the default for Ethernet and FC; changing a switching mode restarts the FI.

Sources: [UCS Manager Getting Started Guide, Release 6.0: Initial Configuration](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Getting-Started/6-0/b-cisco-ucs-manager-getting-started-guide-release-6_0/m-initial-configuration.html), [Infrastructure Management Guide, Release 6.0: Overview](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Infrastructure-Mgmt/6-0/b_UCSM_GUI_Infrastructure_Management_Guide_6_0/b_UCSM_GUI_Infrastructure_Management_Guide_chapter_010.html), [Equipment Policies](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Infrastructure-Mgmt/6-0/b_UCSM_GUI_Infrastructure_Management_Guide_6_0/b_UCSM_GUI_Infrastructure_Management_Guide_chapter_011.html), [Power Management](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Infrastructure-Mgmt/6-0/b_UCSM_GUI_Infrastructure_Management_Guide_6_0/b_UCSM_GUI_Infrastructure_Management_Guide_chapter_0111.html), [Network Management Guide, Release 6.0: LAN Ports and Port Channels](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/6-0/b_UCSM_Network_Mgmt_Guide_6_0/b_UCSM_Network_Mgmt_Guide_chapter_0100.html), [LAN Connectivity](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/ucs-manager/GUI-User-Guides/Network-Mgmt/6-0/b_UCSM_Network_Mgmt_Guide_6_0/b_UCSM_Network_Mgmt_Guide_chapter_011.html).
