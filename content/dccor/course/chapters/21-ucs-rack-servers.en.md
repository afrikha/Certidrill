Cisco UCS C-Series rack servers can run on their own, managed one by one through their built-in controller, or join a fabric interconnect domain where Cisco UCS Manager or Cisco Intersight manage them as part of a system. DCCOR objective 2.1 asks you to implement them: the first access to the Cisco Integrated Management Controller (Cisco IMC, often called CIMC), its network settings, remote presence and firmware, then the integration with fabric interconnects and the choice of management mode. Facts come from the Cisco UCS C-Series Integrated Management Controller GUI Configuration Guide for M7 and later servers (Release 6.0), the C220 M7 installation guide and the C-Series integration guide for UCS Manager 4.3.

<!-- section: cimc | objectives: 2.1.1 -->
## Standalone mode: the Cisco Integrated Management Controller

Cisco IMC is a management module built into the motherboard: a dedicated ARM-based processor, separate from the server CPUs, runs its firmware. The Cisco IMC management service is used **only in standalone mode**: once the server is integrated into a UCS Manager domain, you manage it with UCS Manager.

Cisco IMC offers a web GUI, an SSH-based CLI and an XML-based API; almost every task can be done in any of them. Default server ports listed in the guide:

| Service | Default port |
| --- | --- |
| SSH | 22 |
| HTTP / HTTPS | 80 / 443 |
| KVM | 2068 |
| SOL over SSH | 2400 |
| SNMP / SNMP traps | 161 / 162 |
| Intersight cloud / management | 8888 / 8889 |

**First access.** Two methods exist for the initial setup:

- **Local**: keyboard and monitor on the server, press **F8** during boot to open the **Cisco IMC Configuration Utility**. The first time, it asks you to change the default password (user `admin`, password `password`; strong passwords are enforced). F1 and F2 move between the two settings windows, F10 saves.
- **Remote**: DHCP on the management network. The DHCP server must be preconfigured with the server's range of **six contiguous MAC addresses** assigned to Cisco IMC; the first one is printed on the asset tag.

**NIC mode** decides which physical ports reach Cisco IMC:

| NIC mode | Ports used for Cisco IMC |
| --- | --- |
| Dedicated | The 1-Gbps dedicated management port; NIC redundancy must be None |
| Cisco Card | The ports of a Cisco VIC installed in a slot with NC-SI support (select the VIC slot) |
| Shared LOM / Shared LOM Extended | LAN-on-motherboard ports (Extended adds the adapter card ports); only on some servers |
| Shared OCP / Shared OCP Extended | The OCP adapter ports (Extended also listens on the VIC ports); C225 M6, C245 M6, C220 M7, C240 M7 |

**NIC redundancy** is None (Dedicated only), **active-standby** (failover to another port) or **active-active** (all ports used at the same time). Defaults depend on the hardware: a C220 M7 with a VIC and an OCP card ships in Shared OCP Extended with active-active redundancy (the only redundancy setting Shared OCP Extended accepts), DHCP and IPv4 enabled; without VIC and OCP card the default is Dedicated with redundancy None.

> **Exam trap.** A server cabled only on its dedicated management port but left in a shared NIC mode cannot be reached: set the NIC mode to Dedicated (and redundancy to None) in the F8 utility.

**Remote presence and firmware.** Once Cisco IMC has an address, the GUI gives a **KVM console** (keyboard, video, mouse), **virtual media** (map an ISO image to install an operating system) and **Serial over LAN**. From Cisco IMC you can update the firmware of Cisco IMC itself, the BIOS, the RAID controllers and the Cisco VICs; the bootloader firmware cannot be installed from Cisco IMC and needs the **Host Upgrade Utility** (HUU).

**Intersight in standalone mode.** The **Device Connector** (Administration, then Device Connector in the Cisco IMC GUI) opens a two-way connection to Cisco Intersight (ports 8888 and 8889) so that you can claim the server in Intersight. A claimed standalone server is managed in **Intersight Standalone Mode** (ISM): policies and firmware from the cloud, but no fabric interconnects. Cisco IMC warns when the Device Connector cannot reach Intersight, because these servers require an Intersight Infrastructure Services license.

<!-- section: ucsm-integration | objectives: 2.1.1 -->
## Managed mode: integrating C-Series servers with fabric interconnects

When a C-Series server is integrated with **Cisco UCS Manager**, Cisco IMC no longer manages it: UCS Manager, which runs on the fabric interconnects (FIs), discovers it and manages it through its GUI or CLI. Two setups exist: **cluster** (two FIs, the recommended design) and **non-cluster** (one FI, no resiliency, complete outage during upgrades).

Three connectivity modes:

| Mode | Management traffic | Data traffic |
| --- | --- | --- |
| Direct Connect | VIC to FI | VIC to FI |
| SingleConnect (sideband) | VIC to FEX to FI | VIC to FEX to FI |
| Dual-wire management (shared LOM) | LOM port to FEX | VIC to FI |

Dual-wire management works only with Cisco VIC adapters and is not supported on the Cisco UCS 6536 FI. It is also a per-model option: the 4.3 integration guide lists the C220 M5, C240 M5, C220 M6 and C240 M6 as dual-wire capable, but not the C220 M7, C240 M7 or any M8 server, which support only SingleConnect and Direct Connect. With Direct Connect and SingleConnect, management and data share the VIC ports.

Before you connect a server:

1. Reset Cisco IMC to **factory defaults** if the server is not new.
2. Install the VIC in the slot that the integration guide requires for your model; otherwise direct connect management cannot be enabled.
3. Configure the FI ports as **server ports**.
4. Cable one VIC port to FI A and the other to FI B (never both ports to the same FI), with the same cable type and speed on every adapter port connected to the same FI: mixing 10G and 25G cables can make the discovery fail and suspend the ports without any fault.

Two global settings control the discovery:

- **Management connection policy**: **Auto Acknowledged** (the default and recommended mode; UCS Manager discovers the server as soon as it is connected) or **User Acknowledged** (discovery waits until an administrator acknowledges the server). Changing the mode of a managed server requires decommissioning and recommissioning it.
- **Rack server discovery policy** (Equipment, Policies tab, Global Policies subtab): whether discovery is immediate or waits for user acknowledgment, and which scrub policy applies when a rack server is added, decommissioned or recommissioned.

Once discovered, a rack server is managed like a blade server: it receives a service profile from UCS Manager.

> **Exam tip.** "The server is cabled to the FIs but never shows up in UCS Manager" points to: FI ports not configured as server ports, the connection policy set to User Acknowledged, a non-default Cisco IMC configuration, a VIC in the wrong slot, or mixed cable speeds.

<!-- section: management-modes | objectives: 2.1.1 -->
## Choosing a management mode

Fabric-attached servers can also be managed from the cloud. In **Intersight Managed Mode** (IMM), the FIs and their servers are managed by Cisco Intersight instead of UCS Manager. The IMM documentation lists the supported hardware: UCS-FI-6454, UCS-FI-64108, UCS-FI-6536 and UCSX-S9108-100G fabric interconnects with B-Series M5 and M6, C-Series M5 to M8 and X-Series M6 to M8 servers. The UCSX-S9108-100G (UCS X-Series Direct) is the exception for rack servers: in IMM it does not support FEXes, rack servers or additional chassis. The mode is chosen during the **initial setup of the FIs**: UCSM Managed Mode (UMM) or IMM. Switching between them requires erasing the configuration and starting over from the initial setup, and servers in IMM need at least an Intersight Essentials license.

| Mode | Where the server is managed | Fabric interconnects |
| --- | --- | --- |
| Standalone (Cisco IMC) | Each server's own GUI, CLI or XML API | No |
| Intersight Standalone Mode | Cisco Intersight, server by server | No (top-of-rack switches) |
| UCS Manager (UMM) | UCS Manager on the FIs | Yes |
| Intersight Managed Mode | Cisco Intersight, FIs and servers as one system | Yes |

Cisco's recent data sheets steer new deployments toward Intersight: the C240 M8 vSAN data sheet states that M8 will be the last generation of hardware that supports UCS Managed Mode and recommends IMM or ISM for new clusters.

> **Exam trap.** Standalone Cisco IMC settings do not survive integration: the server must be reset to factory defaults before UCS Manager discovers it, and from then on its policies come from the service profile, not from Cisco IMC.

<!-- section: key-points -->
## Key points

- Cisco IMC runs on a dedicated ARM processor and manages the server only in standalone mode; access by GUI, SSH CLI or XML API.
- First setup: F8 utility (default `admin` / `password`, change forced) or DHCP with the six-MAC range preconfigured.
- NIC modes: Dedicated (redundancy None), Cisco Card, Shared LOM (Extended), Shared OCP (Extended); redundancy None, active-standby or active-active.
- KVM, virtual media and Serial over LAN for remote work; HUU for the bootloader firmware; Device Connector to claim the server in Intersight (ISM).
- UCS Manager integration: Direct Connect, SingleConnect, Dual-wire (not on the 6536, not on C220/C240 M7 or M8 servers); factory-default Cisco IMC, server ports, one VIC port per FI, same cable speed.
- Connection policy Auto Acknowledged (default) or User Acknowledged; rack server discovery policy under Equipment, Global Policies.
- IMM rack servers attach to 6454, 64108 or 6536 FIs, not to the UCSX-S9108-100G. UMM or IMM is chosen at FI initial setup; changing it means erasing the configuration; M8 is the last generation that supports UMM.

Sources: [Cisco IMC GUI Configuration Guide, Release 6.0: Overview](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/sw/gui/config/guide/6_0/b-cisco-ucs-c-series-imc-gui-configuration-guide-m7-and-later-rack-servers-release-6-0/m_gui_overview.html), [Network-Related Settings](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/sw/gui/config/guide/6_0/b-cisco-ucs-c-series-imc-gui-configuration-guide-m7-and-later-rack-servers-release-6-0/m-configuring-network-related-settings.html), [C220 M7 Installation Guide: Installing the Server](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c/hw/C220M7/install/b-c220-m7-installation-guide/m-installing.html), [C-Series Integration with UCS Manager 4.3: Overview](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c-series_integration/ucsm4-3/b_c-series-integration_ucsm4-3/m_lbmr1_c_integ_overview-4-3.html), [Direct Connect Mode](https://www.cisco.com/c/en/us/td/docs/unified_computing/ucs/c-series_integration/ucsm4-3/b_c-series-integration_ucsm4-3/m_lbmr1_directconnect.html), [About Intersight Managed Mode](https://www.cisco.com/c/en/us/td/docs/unified_computing/Intersight/b_Intersight_Managed_Mode_Configuration_Guide/m_review_about_imm.html).
