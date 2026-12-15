Topic 2.3 asks you to *explain* the Cisco UCS X-Series in Intersight Managed Mode (IMM): what the modular system is made of, how management moves from UCS Manager on the fabric interconnects to Cisco Intersight, and how domain, chassis and server profiles built from policies, pools and templates replace the UCS Manager objects of chapters 22 to 25. Expect comparison stems (IMM or UCS Manager, which profile or policy configures a given setting, which step comes first when onboarding a domain) rather than configuration syntax. Since the B-Series blades and the 5108 chassis reached end of sale on 2025-12-31, the X-Series is the blade platform for new deployments. The current IMM configuration guide on cisco.com points to the Intersight Help Center; this chapter relies on the chapters of the IMM configuration guide still published on cisco.com (dated August 22, 2025), Cisco's X-Series data sheets, the UCS X-Series Quick Start Guide and Cisco's Intersight solution overviews. Intersight menu paths change with the user interface: learn what each step does, not the exact menu labels.

<!-- section: x-series-architecture | objectives: 2.3.1 -->
## UCS X-Series building blocks

| Component | Role |
| --- | --- |
| **Cisco UCS X9508 chassis** | 7RU, **8 front slots** for compute nodes and PCIe nodes, **midplane-free**: vertical nodes in front meet horizontal I/O modules at the rear, so either fabric can be upgraded independently; six 2800 W power supplies delivering 54 V |
| **Intelligent Fabric Modules (IFM)** | Two at the top rear, one per fabric: UCS 9108 25G (8x 25G SFP28 uplinks) or UCS 9108 100G (8x 100G QSFP28). They connect the chassis to the fabric interconnects (6454, 64108, 6536) and carry Ethernet, Fibre Channel over the unified fabric, and management traffic. They play the role of the IOM of a 5108 chassis |
| **X-Fabric modules** | Optional, bottom rear: UCS X9416 (PCIe Gen 4) or X9516 (PCIe Gen 5), connecting compute nodes to PCIe nodes |
| **Compute nodes** | X210c and X215c (two CPUs), X410c (four CPUs); up to two VICs, up to six drives plus two M.2 |
| **PCIe nodes** | X440p (with X9416) and X580p (with X9516): GPUs for compute nodes, attached through X-Fabric |
| **Fabric interconnects** | 6454, 64108, 6536: the domain's switching, and the gateway between Intersight and the servers |
| **UCS X-Series Direct** | Fabric Interconnect 9108 100G modules **inside** the X9508 chassis instead of IFMs: a self-contained domain for edge and small sites, managed by Intersight or UCS Manager. The data sheet describes growth to 20 compute nodes (a second X9508 and up to four C-Series), but the August 2025 IMM guide says that in IMM it does not yet support FEXes, rack servers or an additional chassis |

Cisco Intersight runs as **SaaS**, as an on-premises **Connected Virtual Appliance** or as an air-gapped **Private Virtual Appliance**. The X-Series is not tied to IMM: UCS Manager supports the X9508 chassis with X-Series nodes since release 4.3(2) (new hardware of 4.3(2b) in the release notes), where its guides use "IOM" for both IOMs and IFMs. Topic 2.3, however, is about IMM.

> **Exam trap.** The IFM is not a fabric interconnect: like an IOM, it connects the chassis to an external pair of fabric interconnects. Only UCS X-Series Direct puts fabric interconnects (9108 100G) inside the chassis.

<!-- section: imm-vs-ucs-manager | objectives: 2.3.1 -->
## Intersight Managed Mode compared with UCS Manager

| | UCS Manager mode | Intersight Managed Mode |
| --- | --- | --- |
| Management software | UCS Manager on the fabric interconnects, one instance per domain | Cisco Intersight (SaaS or appliance) for many domains; the fabric interconnects keep only a **Device Console** |
| How the mode is chosen | Initial setup of the fabric interconnects | Initial setup of the fabric interconnects; the Quick Start Guide configures Intersight mode from the console ("only through the console") |
| Server definition | Service profile, service profile template | **Server profile**, server profile template |
| Fabric interconnect configuration | Done in the domain (LAN and SAN tabs, uplink and port settings) | **Domain profile** built from reusable domain policies (port, VLAN, VSAN, System QoS…) |
| Chassis settings | Global and chassis policies in UCS Manager | Optional **chassis profile** (power, thermal, SNMP, IMC access) |
| Applying changes | Saved changes are applied, with reboots governed by the maintenance policy | A profile edit or a policy change leaves the profile out of sync until you **Deploy** it again |
| Scope | One domain | Policies, pools and templates managed centrally for every claimed domain of the account |
| Access control | UCS Manager roles and organizations | Intersight accounts, organizations and roles |

**Licensing.** IMM is managed under Intersight's two tiers. **Essentials** covers global inventory and health monitoring, Connected TAC and proactive RMA, policy-driven configuration with server profiles, and power policies with energy dashboards. **Advantage** adds the Workflow Designer for orchestration across third-party storage and virtualization, integrations (ServiceNow, Splunk, Red Hat OpenShift), fleet management for edge sites, OS installation through Stack Automation by Quali, and two years of historical data. Tiers can be mixed in one account, because licenses apply per server, and every new account has a 90-day Advantage trial.

**Moving from UCS Manager.** A domain runs in one mode at a time. The **IMM Transition Tool** reads a UCS Manager (or UCS Central) configuration and converts service profiles and templates into Intersight server profiles and templates. Since release 5.0.1 it also performs an **in-place migration**: it fetches and converts the configuration, takes a backup, then erases the domain configuration so the fabric interconnects can come up in IMM. It also produces a readiness report of what can and cannot be converted.

> **Exam trap.** In IMM, editing a policy does not reconfigure the servers. Profiles that use it show that they have changes not yet pushed, and nothing reaches the hardware until someone deploys them. In UCS Manager, a saved change starts deployment, subject to the maintenance policy.

<!-- section: imm-onboarding | objectives: 2.3.1 -->
## Bringing a domain into Intersight

Cisco's X-Series Quick Start Guide gives the onboarding order, a natural ordering item:

1. **Fabric interconnect A, console**: interrupt the GUI setup, choose the console method and confirm Intersight Managed Mode; set the admin password, system name (applied to every chassis and server, not changeable without erasing the configuration), management addresses and DNS. The fabric interconnect reboots.
2. **Fabric interconnect B, console**: it detects its configured peer and joins the cluster; it needs only its own management address.
3. **Claim**: on the Device Console of a fabric interconnect (HTTPS), the **Device Connector** tab gives the **Device ID** and **Claim Code**. In Intersight, Admin > Targets > Claim a New Target > **Cisco UCS Domain (Intersight Managed)**. The Device Technician and Device Administrator roles can claim targets; only an Account Administrator can place the target in the right organization (claimed devices go to the *default* organization when no other organization exists).
4. **Firmware**: Operate > Fabric Interconnects > Upgrade Firmware. Intersight upgrades fabric interconnect B, then A, each after you click Proceed. Traffic evacuation can be turned off when no chassis is discovered yet.
5. **Domain profile**: Configure > Profiles > UCS Domain Profiles. Intersight discovers no chassis until the **port policy** sets server ports, so this step comes before any server work.
6. **Discovery**: the chassis appears first under Operate > Chassis, then the compute nodes.
7. **Pools, policies and a server profile template** (Configure > Templates), then **Derive Profiles** onto the discovered servers.
8. **Deploy** the derived profiles (they are assigned but *Not Deployed* until then), and install the operating system through vKVM virtual media or the Intersight software repository.

> **Exam tip.** "The fabric interconnects are claimed but Intersight shows no chassis" points to a missing or undeployed domain profile: without a port policy that defines server ports, nothing behind the fabric interconnects is discovered.

<!-- section: imm-profiles-policies-pools | objectives: 2.3.1 -->
## Domain, chassis and server profiles, policies, pools and templates

In Intersight, **policies** hold settings, **pools** hold identities, **profiles** apply policies and pools to a domain, a chassis or a server, and **templates** derive many profiles.

| Profile | Configures | Main policies |
| --- | --- | --- |
| **Domain profile** (a fabric interconnect pair) | Ports, port channels, VLANs, VSANs, system QoS | **Port** (unified port slider for Fibre Channel, breakout, port roles such as server or Ethernet uplink, port channels), **VLAN** (every VLAN needs a multicast policy for IGMP snooping and querier), **VSAN** (separate policies with different VSAN IDs per fabric recommended), **System QoS** (required in every domain profile, default settings allowed), NTP, Network Connectivity (DNS); optional Syslog, SNMP, **Switch Control** (VLAN port count optimization, MAC aging), Ethernet Network Group (disjoint Layer 2 and appliance ports), Flow Control, Link Aggregation, Link Control, MACsec |
| **Chassis profile** (optional, X-Series chassis) | Chassis-level settings | IMC Access, Power (redundancy and allocation), Thermal (fans), SNMP |
| **Server profile** | Compute, management, storage and network characteristics of a server | Compute: BIOS, Boot Order, Power, Virtual Media, UUID pool. Management: IMC Access (IP pool), Local User, Virtual KVM. Storage: Storage policy. Network: LAN Connectivity and SAN Connectivity |

A VLAN must already be deployed through the VLAN policy of the domain profile before an **Ethernet Network Group** policy of a server can use it. Changing unified ports between Ethernet and Fibre Channel is a hardware change: the Quick Start Guide says that moving the slider after deployment (firmware 4.1(3c) and later) requires a reboot of both fabric interconnects. The IMM port policy page gives the valid Fibre Channel port ranges: ports 1 to 16 on the 6454 and 64108, 33 to 36 on the 6536, 1 and 2 on the 9108 100G.

| UCS Manager object | IMM equivalent |
| --- | --- |
| Service profile, service profile template | Server profile, server profile template |
| vNICs, vNIC template VLANs | LAN Connectivity policy: vNICs with a MAC pool, an **Ethernet Network Group** policy (allowed and native VLANs), Ethernet Network Control (CDP, LLDP, MAC security, uplink fail action), Ethernet QoS and Ethernet Adapter policies |
| vHBAs, VSAN of a vHBA | SAN Connectivity policy: WWNN and WWPN pools, **Fibre Channel Network** policy (VSAN), Fibre Channel QoS and adapter policies; **FC Zone** policy for direct-attached storage in Fibre Channel switch mode |
| QoS system classes | System QoS policy (domain) |
| Uplink and server port configuration | Port policy (domain) |
| Pools (UUID, MAC, WWNN, WWPN, IP, IQN) | ID pools of the same types, plus **resource pools** of servers |

**Templates.** Server profile templates (and domain and chassis templates) let you **derive** many profiles; changes made to a template are reflected in all derived profiles, and templates and policies can be **cloned** for other organizations. Derived profiles still have to be deployed. Server firmware comes from a firmware policy in the profile or a direct upgrade from Operate > Servers. The IMM guide sizes a domain at up to 20 chassis and 160 servers.

> **Exam trap.** KVM-mapped virtual media does not work in IMM unless a **Virtual Media policy** enables it in the server profile, and KVM access uses the accounts of a **Local User** policy. A UCS Manager habit (mount an ISO from the KVM without any policy) fails until the policy is attached and the profile redeployed.

<!-- section: key-points -->
## Key points

- X9508: 7RU, 8 front slots, midplane-free; two IFMs (9108 25G or 100G) toward 6454, 64108 or 6536 fabric interconnects; optional X-Fabric modules (X9416, X9516) for X440p and X580p PCIe nodes; X210c, X215c, X410c compute nodes.
- UCS X-Series Direct puts 9108 100G fabric interconnects inside the chassis, managed by Intersight or UCS Manager; in IMM it supports no rack servers, FEXes or second chassis yet. UCS Manager also manages X-Series since 4.3(2).
- IMM: Intersight (SaaS, Connected or Private Virtual Appliance) replaces UCS Manager; the mode is chosen at the fabric interconnect initial setup (console); changes reach hardware only when a profile is deployed.
- Onboarding order: FI A console, FI B joins, claim with Device ID and Claim Code, firmware, domain profile (port policy before discovery), discovery, server profile template, derive, deploy.
- Domain profile: port, VLAN (with multicast), VSAN, System QoS (required), NTP, DNS and optional policies; chassis profile: power, thermal, SNMP, IMC access; server profile: compute, management, storage, network policies plus ID pools.
- Templates derive profiles and push their changes to derived profiles; the IMM Transition Tool converts UCS Manager service profiles and templates and can migrate a domain in place.
- Licensing: Essentials (monitoring, Connected TAC, policy-based configuration) or Advantage (orchestration, integrations, fleet management), per server, mixable in one account.
