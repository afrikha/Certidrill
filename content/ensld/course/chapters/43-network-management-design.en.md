The management network has one real test: can you still reach the devices when the network they form is broken? A design that answers "no" turns a ten-minute correction into a night drive. This chapter compares the access paths, separates management from user traffic, and protects it when links or processors are overloaded.

<!-- section: inband-outofband | objectives: 4.3.1 -->
## In-band or out-of-band

**In-band** management uses the same links, devices and routing as production traffic. **Out-of-band** (OOB) management uses a separate path: a dedicated management port or the console, a separate switch, a separate circuit.

| | In-band | Out-of-band |
|---|---|---|
| Path | Production interfaces, usually towards a loopback | Management port or console, separate switches and circuits |
| Survives | A link failure, if production routing converges | A production outage, a routing error, a congested or attacked data plane |
| Fails when | The production path, its routing or its security policy fails | Its own switch, circuit or power fails; often unnoticed |
| Cost | Almost none | Switches, console servers, circuits, addressing, monitoring |
| Security | Reachable from the production network: filter it | Separation by design, but a second network to protect |
| Fits | Small branches; daily operations and telemetry | Data centers, core, WAN hubs, sites with no IT staff |

The choice isn't exclusive. Cisco's [IOS XE hardening guide](https://sec.cloudapps.cisco.com/security/center/resources/IOS_XE_hardening) says that ideally both exist for each device. Its [out-of-band best practices](https://www.cisco.com/c/en/us/solutions/collateral/service-provider/out-of-band-best-practices-wp.html) paper describes three levels: in-band first, then the management interface over the management network, then the console. Spend the money where an outage is long or expensive.

**What survives what?** Read the failure in the stem, then remove the paths that depend on it.

| Failure | In-band | Management port on a separate network | Console server with cellular |
|---|---|---|---|
| One uplink of a redundant pair | Yes | Yes | Yes |
| Wrong route filter or access list on the core | No | Yes | Yes |
| The site's only WAN circuit is cut | No | Only if it has its own circuit | Yes |
| Failed software upgrade, no IP stack | No | No | Yes, up to the boot prompt |
| Site power loss | No | No | Only on separate or backup power |

> **Exam trap.** A management VLAN or VRF on production links is **in-band**, however well it is isolated. Isolation protects against people; only a separate path protects against outages.

<!-- section: oob-design | objectives: 4.3.1 -->
## Building an out-of-band network that works on the bad day

The classic error is an OOB network that shares something with production:

- **Circuit.** The management router of a branch reaches headquarters through the production WAN router. When that router fails, both fail. Use a separate broadband or cellular circuit, with a VPN back to the management center.
- **Duct and power.** The rules of chapter 33 apply: no shared risk with the circuits that OOB must replace, and two power feeds for management routers, switches and console servers.
- **Services.** If TACACS+, DNS, jump hosts or the check of the second factor are reachable only through production, engineers can connect and cannot log in. Place an instance of them in the management network, end the VPNs of the sites there too, and keep a local account as the fallback method.
- **Dependency on one switch.** Critical devices need connections to two management switches, or a management port plus a console server.

**Console servers** are the last resort. The console needs no IP configuration on the device, shows the boot process and allows password recovery. It gives command-line access only: no SNMP, no telemetry. Because physical-level access is powerful, console servers need strong authentication and logging.

**Know the management port.** On Catalyst 9000 switches, [GigabitEthernet0/0](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9600/software/release/17-14/configuration_guide/int_hw/b_1714_int_and_hw_9600_cg/configuring_ethernet_management_port.html) belongs to a VRF, `Mgmt-vrf`, and the switch doesn't route between this port and its data ports. Consequences:

- every management function (AAA, NTP, syslog, SNMP, file copy) must be told to use that VRF, or it leaves through production;
- the port supports a limited set of features. The Catalyst 9600 guide lists only two SNMP MIBs for it. Verify that your monitoring works through it before you give up in-band polling;
- with two supervisors or StackWise Virtual, one address serves the active unit. After a switchover, open sessions are lost and must be reopened.

**Test it.** Nobody notices a broken OOB network until it is needed. Monitor it like production, and rehearse a failure at least once a year.

<!-- section: inband-design | objectives: 4.3.1, 4.3.2 -->
## Good in-band design

In-band remains the main path for most branches. Make it as strong as it can be:

- **Manage a loopback**, not a physical interface. It stays up while any path to the device remains, and gives one stable source address for SNMP, syslog, NTP and TACACS+, which simplifies filters.
- **Keep the loopbacks in one summarizable block**, so that a single line describes "all managed devices" in access lists and route filters.
- **On Layer 2 access switches**, use one management VLAN with a gateway at the distribution layer. Don't stretch it over the campus: a loop in that VLAN would cut access to every switch at once.
- **Beware of the change that cuts its own path.** For remote changes with no OOB, plan an automatic rollback: with a [confirmed change](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/syst-mgmt/b-system-management/m_cm-config-rollback-confirmed-change.html), the router restores the previous configuration unless you confirm in time. It needs a configuration archive.

<!-- section: segmented-management | objectives: 4.3.2 -->
## Segment the management network

An attacker who controls a management station controls the network. Users must not reach device addresses, and a compromised access switch must not reach the management servers freely.

| Technique | Meets | Limits |
|---|---|---|
| Management VLAN with access lists | Small sites; low cost | Shares the routing table; one missing filter opens it |
| **Management VRF** end to end | Separate routing table; overlapping addresses; clear border | Same physical fate as production; every hop or an overlay must carry the VRF |
| Separate physical network | Strongest separation; survives production outages | Cost, second set of devices |
| Management Plane Protection | Accepts management protocols only on chosen router interfaces | IPv4 only; no loopback or dedicated management port; not for hardware-switched platforms |
| Infrastructure access lists at the edge | Stops direct access to all device addresses | Needs a clean addressing plan; doesn't stop an insider behind them |

Limits of Management Plane Protection come from its [IOS XE guide](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-plcshp-mgt-plane-prt.html). If you manage a loopback, designate every physical interface where management packets can arrive, backup uplink included. On Catalyst switches, use access lists on the VTY lines and per service instead. If the network runs IPv6, repeat every filter for IPv6: a protected IPv4 path beside an open IPv6 path is a common finding.

**Design the borders of the management VRF:**

- **One controlled entry**: administrators connect through a VPN with multifactor authentication and a jump host, behind a firewall. No direct access from user networks.
- **Few leaks.** Each route leaked between production and management is a hole in the segmentation. If a shared service such as DNS is needed on both sides, publish it through the firewall.
- **Separate zones inside**: device interfaces, server controllers, and management servers don't need to talk to each other freely. Block device-to-device access between sites, so that one compromised switch isn't a stepping stone.
- **No default route in the management VRF** if you can avoid it. Known prefixes only: a device then cannot reach the Internet from its management side.
- **Separate roles**: TACACS+ authorizes commands by role, and read-only monitoring accounts cannot change anything.

Use encrypted and authenticated protocols everywhere: SSH, HTTPS, NETCONF over SSH, SNMPv3 with authentication and privacy. Classic syslog over UDP is clear text and can lose messages, one more reason to carry it inside the protected segment.

> **Exam tip.** Match the word in the stem. "Users must not reach device addresses" is met by segmentation. "Access must remain when the WAN router fails" is met only by out-of-band. Many stems ask for both.

<!-- section: prioritizing-management | objectives: 4.3.3 -->
## Prioritize management traffic

During an incident, links are full exactly when engineers need them. Two protections act at two different places.

**On the links: a QoS class.** RFC 4594 and Cisco's design guide place operations and management traffic (SSH, SNMP, syslog) in the OAM class, **CS2**, with a small guaranteed bandwidth. Don't use:

- **CS6**: it belongs to routing protocols. A large file copy marked CS6 competes with the neighbor sessions that keep the network alive.
- **The priority queue**: management tolerates delay. A software image in the voice queue destroys calls.
- **Best effort**: SSH stalls when the link fills.

Separate **interactive** from **bulk**. SSH and alarms are small and urgent. Software images, configuration backups and flow exports are large and patient: put them in the bulk class (AF11) or schedule them at night. Otherwise an image upgrade fills the CS2 queue and blocks SSH.

**Mark at the source.** On IOS XE, SNMP traffic has [DSCP 0 by default](https://www.cisco.com/c/en/us/td/docs/ios-xml/ios/snmp/command/nm-snmp-cr-book/nm-snmp-cr-s5.html). The device settings below mark only what the device sends. Packets **toward** the device must be marked by the servers, or classified by server address at the WAN edge near them. Most designs need both:

```text
ip ssh dscp 16
snmp-server ip dscp 16
```

The provider must accept CS2, or the WAN edge must map it to a class that it honors (chapter 42). Reserve a share for the backup link, too: it is the link in use during the incident.

**On the devices: control plane policing (CoPP).** QoS on links doesn't help if the device's processor is saturated by a scan or a loop. [CoPP](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/qos/b-quality-of-service/m_qos-plcshp-ctrl-pln-plc-0.html) limits what reaches the CPU per class, so routing and SSH stay alive. It doesn't limit management traffic in transit to other devices.

- On a router, define separate classes: routing, interactive management from known addresses, monitoring, ICMP, everything else. If SSH and SNMP share a policer, a flood of SNMP requests also blocks SSH. CoPP doesn't see the dedicated management interface: filter a flood there in the OOB network.
- On a [Catalyst 9300](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9300/software/release/17-18/configuration_guide/sec/b_1718_sec_9300_cg/configuring_control_plane_policing.html), a default policy is always present, and its classes can't be removed. Telnet, SSH, SNMP and ICMP share one class: an ICMP flood can throttle SSH. Combine CoPP with infrastructure access lists that drop the flood earlier, and with OOB console access.

> **Exam trap.** Marking management traffic doesn't protect the CPU, and CoPP doesn't protect a full WAN link. Identify the resource that is exhausted.

<!-- section: worked-example | objectives: 4.3.1, 4.3.2, 4.3.3 -->
## Worked example: a water utility

**Requirements.**

1. Two data centers and 70 pumping stations without IT staff; a station has one MPLS circuit and one router.
2. Engineers must reach any station's devices when its router or circuit fails.
3. Office users must never reach device addresses.
4. SSH must respond while the station link is saturated by video.
5. The budget excludes a second wired circuit and a second router per station.

| Option | Verdict |
|---|---|
| Management VLAN and access lists over MPLS, CS2 class | Meets 3 and 4; fails 2: same circuit and router |
| Management VRF over MPLS, CS2 class | Stronger for 3; still fails 2 |
| Management ports on a switch behind the station router | Looks out-of-band, but fails 2: its only exit is the failed router |
| Second circuit and router per station | Meets 2; fails 5 |
| **Management VRF in-band, plus a cellular console server in each station** | Meets all |

**Choice.** Daily monitoring runs in the management VRF, marked CS2 with 5 % of each station link; image copies are marked AF11. The console server has its own SIM and VPN, a battery, and ends in a separate zone of both data centers. Each data center has a redundant physical management network with its own TACACS+ and jump hosts.

**Accepted cost.** Seventy cellular subscriptions and a second set of credentials to control; radio coverage must be measured in each pumping station. Monitoring data stops during a circuit failure, because cellular carries console access only. If continuous telemetry were required, this design would fail and a cellular router carrying the management VRF would replace the console server.

<!-- section: key-points -->
## Key points

- In-band shares fate with production; out-of-band needs its own path, power and login services.
- A management VRF isolates but remains in-band.
- The console reaches a device without IP; it doesn't carry monitoring.
- Segment with a VRF, one controlled entry, few leaked routes, and filters for IPv4 and IPv6.
- Interactive management goes in CS2 with a small guarantee, never CS6 or the priority queue; bulk copies go in AF11.
- QoS protects the link, CoPP protects the CPU: most designs need both.
- Test the out-of-band path before the outage does.
