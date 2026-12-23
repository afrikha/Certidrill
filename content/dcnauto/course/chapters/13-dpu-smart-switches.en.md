A classic data center switch forwards packets at high speed but keeps little memory of the connections behind them. Stateful services, such as segmentation with connection tracking, were left to firewalls or to software on the servers. A **data processing unit** (DPU) inside the switch brings these services to the port where the server is connected. This chapter covers objective 1.3.1 with the Cisco N9300 Series Smart Switches: the role of each chip, who manages it, how traffic reaches the DPU, and what happens when the service isn't ready.

<!-- section: npu-dpu | objectives: 1.3.1 -->
## What a DPU does next to the NPU

A Smart Switch contains two kinds of data plane processor, plus the CPU of the supervisor:

| | NPU (network processing unit) | DPU (data processing unit) | Switch CPU |
| --- | --- | --- | --- |
| In the N9300 Smart Switches | Cisco Silicon One E100 | AMD DPUs | Runs NX-OS |
| Work | Switching, routing, VXLAN | Services on flows: stateful Layer 4 segmentation, policy enforcement | Control and management plane |
| State | Tables: MAC, routes, ACLs | Connections | Protocol sessions |
| Software | Programmed by NX-OS | Its own firmware, policy received from Cisco Hypershield | NX-OS |

The value of a DPU is **offload**. The service runs in dedicated hardware, not on the switch CPU, not on the servers, and not in a firewall at the other end of the data center. For east-west traffic, this removes the detour to a central firewall.

The data sheet of the switches mentions other services that a DPU can accelerate, such as IPsec encryption, large-scale NAT and protection against denial of service. The first use case that Cisco delivers is the **stateful Layer 3 and Layer 4 segmentation** of Hypershield, and more services may follow.

A DPU can also sit on the network card of a server, where it works for that server only. In a switch, it works for everything connected to it: virtual machines, containers and bare-metal servers, with nothing to install on them.

> **Exam trap.** A DPU doesn't replace the NPU and doesn't make forwarding faster. If the stem speaks of routing, VXLAN or MAC learning, the answer is the NPU. If it speaks of connection state or of a security service enforced in the switch, it is the DPU.

<!-- section: platform | objectives: 1.3.1 -->
## The Cisco N9300 Series Smart Switches

| | N9324C-SE1U | N9348Y2C6D-SE1U |
| --- | --- | --- |
| Ports | 24 x 100G | 48 x 25G, 2 x 100G, 6 x 400G |
| DPUs | 4 | 2 |
| Service throughput | 800G | 800G |
| Typical place | Between zones, interconnection of data centers | Top of rack |

Both run NX-OS and have the same management interfaces as other Nexus 9000 switches: CLI, NX-API, YANG models, Nexus Dashboard.

Inside the switch, the NPU and the DPUs are connected by internal links that NX-OS shows as **service-ethernet** interfaces (`SEth1/1`, `SEth1/2`...), grouped in service port channels. They are always administratively up, and they become operational when the DPU is online. The **Hypershield agent**, also on the switch, receives the policies from the controller and programs them in the DPUs.

Three typical positions in the network:

- **Top of rack**: each server port becomes an enforcement point.
- **Zone-based segmentation**: the switch sits between zones, where Layer 4 filtering is enough. It then works beside any fabric: NX-OS, Cisco ACI, Hyperfabric or another vendor.
- **Data center interconnection**: border gateway, segmentation and MACsec encryption in one device.

<!-- section: ownership | objectives: 1.3.1 -->
## One switch, two teams

| | Network side | Security side |
| --- | --- | --- |
| Component | NPU, NX-OS | DPU, Hypershield agent |
| Team | Network operations | Security operations |
| Management | NX-OS CLI and APIs, Nexus Dashboard | Hypershield controller on premises, Cisco Cloud Control |
| Decides | Which VRFs and VLANs are sent to the DPU | Which flows are permitted |
| Licence | Cisco Data Center Networking; the DPU features need the **Premier** tier | Hypershield subscription, purchased separately |

NX-OS has a specific role for this split. `netsecops-admin` exists only on these switches, and it is the role that gives access to the DPUs and to the Hypershield agent, for example with `attach dpu 1`.

> **Exam trap.** The segmentation rules aren't in the NX-OS configuration. An Ansible playbook with `cisco.nxos` can enable the service and choose the VRFs, but a refused flow is corrected in Hypershield, not with an `ip access-list`.

<!-- section: enable-service | objectives: 1.3.1 -->
## From plain switch to DPU security mode

**By default, the DPUs are powered off** and the switch behaves as a normal NX-OS switch. The feature `service-acceleration` starts them and puts the switch in DPU security mode. The order is:

1. Install the software. One NX-OS image contains the software of the switch and of the DPUs.
2. Configure the network as usual: VRFs, VLANs, interfaces.
3. Enable `feature service-acceleration` and wait until the DPUs are online (`show module`).
4. Create a loopback for the Hypershield agent: an IPv4 `/32` address in the **default VRF**, reachable from the controller through a routed front-panel port. IPv6 isn't supported for this connection, and no control protocol of the switch can use the address.
5. Declare it as the source interface of the service.
6. Obtain a token from Hypershield and register the switch, with an EXEC command.
7. List the VRFs and VLANs to redirect.
8. Activate the service with `in-service`.

```text
N9K-1(config)# feature service-acceleration
N9K-1(config)# interface loopback 100
N9K-1(config-if)# ip address 10.16.0.140/32
N9K-1(config-if)# exit
N9K-1(config)# service system hypershield
N9K-1(config-svc-sys)# source-interface loopback 100
N9K-1(config-svc-sys)# service firewall
N9K-1(config-svc-sys-fw)# vrf blue module-affinity dynamic
N9K-1(config-svc-sys-fw)# vlan id 100 bridged-traffic module-affinity dynamic
N9K-1(config-svc-sys-fw)# in-service
```

The registration command, `service system hypershield register` followed by the token, is entered in EXEC mode before step 8. The token is a secret: keep it out of the Git repository and of the playbook output.

<!-- section: redirection | objectives: 1.3.1 -->
## What goes to the DPU, and what doesn't

Redirection is a choice per **VRF** (routed traffic) and per **VLAN** (bridged traffic). The rest never leaves the NPU.

| Traffic | Sent to the DPU? |
| --- | --- |
| Unicast IPv4 and IPv6 routed in a listed VRF | Yes |
| Unicast IP bridged in a listed VLAN | Yes |
| VRFs and VLANs that aren't listed | No |
| IP multicast and broadcast, non-IP traffic | No |
| Traffic to the switch itself or from its supervisor, control protocols | No |
| Management VRF | No, and it can't be listed |

With several DPUs, the switch must send both directions of a connection to the same one, because the state is there. The default mode, **symmetric hash**, does this and spreads the flows over all DPUs. A pinning mode can attach a VRF or a VLAN to one DPU, but the guide of the first release keeps it for tests, not for production. Filtering between two VRFs works with symmetric hash only. The mode can be changed only while the firewall isn't in service.

The state of the service is visible in one command:

```text
N9K-1# show service-acceleration status details
Service System: hypershield
Source Interface: loopback100 (10.16.0.140)
DPU Load-balance Mode: symmetric-hash
Agent Status: firewall-disable
Agent Health Status: ok
Controller Connection Status: init
Agent HA Status: not-initialized
Services:
  Firewall: out-of-service
  VRF   Operational State    Affinity(DPU)
  blue  isolated             n/a
  VLAN  Operational State    Affinity(DPU)
  100   VLAN set to drop     n/a
```

This output shows a danger rather than a neutral state. VRF `blue` and VLAN 100 are listed, but the firewall is out of service, so their unicast traffic is **dropped**. It passes only when the service is in service **and** a Hypershield rule permits it. When everything is ready, the firewall is `in-service`, the VRF and the VLAN are `forwarding ready`, and the affinity shows the DPUs used, for example `1-4`.

> **Exam trap.** A listed VRF fails closed. Listing a production VRF before the controller connection and the rules are ready cuts its traffic. `no in-service` isn't a bypass either: the listed VRFs and VLANs go back to the dropped state shown above. In this state, the routing protocols of the listed VRFs change their advertisements, so that the network uses another path.

<!-- section: high-availability | objectives: 1.3.1 -->
## High availability

The state of the connections lives in one switch, so a server connected to two switches needs both to know it. Two Smart Switches can form an **active/active** pair and synchronize the firewall state:

- exactly two peers, with the same hardware and the same software;
- the same load-balancing mode, service VRFs and service VLANs on both;
- IPv4 connectivity between them in the default VRF, on direct links of at least 25G, not through a routed or VXLAN fabric;
- clocks synchronized with NTP or PTP.

If the firewall service of one switch isn't available, its network paths are disabled and the traffic goes to the peer. If the peers lose contact, or if no pair is configured, each switch works as an independent firewall. Without synchronization, an asymmetric flow, which leaves through one switch and returns through the other, can be dropped.

<!-- section: automation | objectives: 1.3.1 -->
## What automation can reach

The NX-OS side is ordinary configuration, so the tools of this course apply. In the native YANG model published for NX-OS 10.6(4), the interesting nodes under `/System` are:

| Need | Node |
| --- | --- |
| Enable the feature | `fm-items/serviceacceleration-items/adminSt` |
| State of each DPU (`online`, `failed`, `power-down`...) | `sas-items/dpu-items/inst-items/Inst-list[moduleNum]/ext-items/state` |
| Firewall `in-service` or `out-of-service` | `fwpolicy-items/adminState` (requested) and `operState` (real, read-only), in an entry of `sas-items/svc-items/svcinst-items/SvcInstance-list` |
| Redirected VRFs | `fwpolicy-items/ipvrf-items/dom-items/Dom-list` |
| Redirected VLANs | `fwpolicy-items/bd-items/vlan-items/Vlan-list` |

A safe workflow separates the two owners: a pipeline manages the network part, the security team manages the rules, and a check compares both before `in-service`. Useful pre-checks are DPUs online, controller connection `success`, and the same VRF list on the two peers.

<!-- section: key-points -->
## Key points

- NPU: switching and routing. DPU: stateful services on flows, in dedicated hardware. Switch CPU: NX-OS.
- N9300 Series Smart Switches combine a Cisco Silicon One NPU with two or four AMD DPUs, for 800G of service throughput.
- The DPUs are powered off until `feature service-acceleration` is configured. Without it, the switch is a normal NX-OS switch.
- Network team: NX-OS and Nexus Dashboard. Security team: Cisco Hypershield. The rules aren't in the NX-OS configuration.
- Redirection is chosen per VRF and per VLAN, for unicast IP only. The default distribution is a symmetric hash.
- A listed VRF or VLAN is dropped while the firewall is out of service or no rule permits the traffic.
- High availability: two identical switches, active/active, with synchronized state.
