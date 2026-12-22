A flat network turns one compromised laptop into a compromised company. Topic 2.8 asks you to apply segmentation: choose the zones, the enforcement point and the permitted flows. Topic 2.9 asks you to use network controls to harden what remains: filtering, access control, Layer 2 protection, anti-spoofing and protection of the devices themselves. Exam items give a requirement, a constraint or a log, and ask which control answers it and where to put it.

<!-- section: macro-micro | objectives: 2.8.1 -->
## Macrosegmentation and microsegmentation

Segmentation has two purposes: limit **lateral movement**, and make traffic between zones visible at a point where it can be controlled. CISA's guidance on microsegmentation (July 2025) distinguishes two levels:

| | Macrosegmentation | Microsegmentation |
| --- | --- | --- |
| Divides | The network into large zones: DMZ, production, development, users | Those zones into small segments, down to one application or workload |
| Typical tools | VLANs, VRFs, subnets, firewalls between zones | Host firewalls and agents, hypervisor or cloud-native rules, group tags, service identity |
| Policy based on | Addresses and ports, mostly static | Identity, application, device state, and also addresses; may be dynamic |
| Controls mainly | Traffic between zones | East-west traffic, including between servers of the same zone |
| Strength | Simpler to manage | Granular; small "protect surfaces" |
| Weakness | An attacker moves freely inside a zone | Needs precise knowledge of flows; more policies to maintain |

**North-south** traffic crosses the perimeter; **east-west** traffic stays inside. A firewall at the internet edge never sees two servers of the same VLAN talking to each other.

NIST SP 800-215 describes three ways to implement microsegmentation: in the **hypervisor** (virtual firewalls or overlays such as VXLAN), on the **host** (an agent that uses the native firewall), or by **identity** (services authenticate each other with cryptographic identities, whatever their address). In a zero trust architecture (SP 800-207), the gateway or agent that enforces the decision is a policy enforcement point (PEP).

> **Exam trap.** A VLAN separates broadcast domains; it does not filter. As soon as a router or a Layer 3 switch routes between two VLANs without an access list or a firewall, they are separated on the diagram and open in reality.

<!-- section: applying-segmentation | objectives: 2.8.1 -->
## Applying segmentation step by step

CISA proposes four phases, repeated for each application or environment rather than once for the whole company:

1. **Identify candidate resources**: at first, those that are easy to move; later, the critical assets.
2. **Identify dependencies**: every flow the application needs, with its owners. Flow records and firewall logs show what the documentation forgot.
3. **Determine the policies**: which enforcement type, which permitted flows.
4. **Deploy**: test first, for example in a permissive mode that only reports violations, then enforce with monitoring.

| Requirement | Segmentation to recommend |
| --- | --- |
| Public web server that calls an internal database | Web server in a DMZ, database in an internal zone, one permitted flow between them |
| Cameras and badge readers that accept no agent | Dedicated VLAN or VRF, access only to their server, no internet; private VLAN if they don't need to talk to each other |
| End-of-life production controller | Its own segment behind a firewall, access through a jump host |
| Two virtual machines in the same subnet must not communicate | Host-based, hypervisor or cloud rules: the perimeter firewall doesn't see this traffic |
| Laptops that move between sites | Policy by identity or group tag, not by address |
| Administration of switches and firewalls | Separate management network, ideally out of band |
| SIEM, backup and security tools | Isolated segment, so that an attacker in production can't reach them |

**Private VLANs** separate hosts inside one subnet. An isolated port reaches only promiscuous ports, usually the gateway; ports of the same community VLAN can talk to each other. The isolation is at Layer 2 only: the gateway can still route between two isolated hosts, unless an access list on the primary VLAN interface denies it.

**Cisco TrustSec** replaces addresses with groups: **classification** assigns a security group tag (SGT) to a user or device when it connects, **propagation** carries the tag through the network (inline or with SXP), and **enforcement** applies a security group ACL according to source and destination tags. The policy "employees can't reach payment servers" stays the same when addresses change.

Segmentation also serves compliance. The PCI Security Standards Council states that segmenting the cardholder data environment (CDE) is **not** a PCI DSS requirement, but it can reduce the scope of the assessment. The test is strict: an out-of-scope system must be unable to affect the security of the CDE, even if an attacker has administrative access to it. A jump server or a patch server that connects to the CDE is therefore in scope. Check indirect paths too: a shared service that both zones use must not give access from one to the other.

> **Exam tip.** The order matters in a stem: map the flows **before** writing deny rules. A policy deployed in blocking mode without that step causes an outage, and the usual reaction is a permit-any rule that cancels the project.

<!-- section: policy-exhibit | objectives: 2.8.1, 2.9.1 -->
## Reading a segmentation policy and its logs

User workstations are in VLAN 20 (10.20.20.0/24), internal servers in 10.20.30.0/24 and payment servers in 10.20.40.0/24:

```text
ip access-list extended USERS-IN
 10 permit udp any eq bootpc any eq bootps
 20 permit udp 10.20.20.0 0.0.0.255 host 10.20.30.53 eq domain
 30 permit tcp 10.20.20.0 0.0.0.255 host 10.20.30.15 eq 443
 40 deny ip 10.20.20.0 0.0.0.255 10.20.0.0 0.0.255.255 log
 50 permit ip 10.20.20.0 0.0.0.255 any
!
interface Vlan20
 ip access-group USERS-IN in
```

Entries are read from top to bottom and the first match decides, so the specific permits come before the deny. Line 10 lets clients request an address; its source is `any` because a client without an address sends from 0.0.0.0. Line 50 allows everything outside 10.20.0.0/16: this policy limits lateral movement but does **not** filter outbound traffic. And because the list sits on the routed interface, two workstations of VLAN 20 still reach each other directly.

```text
Dec 15 14:02:41.118: %SEC-6-IPACCESSLOGP: list USERS-IN denied tcp 10.20.20.57(50122) -> 10.20.40.11(445), 1 packet
Dec 15 14:02:41.530: %SEC-6-IPACCESSLOGP: list USERS-IN denied tcp 10.20.20.57(50123) -> 10.20.40.12(445), 1 packet
Dec 15 14:02:42.007: %SEC-6-IPACCESSLOGP: list USERS-IN denied tcp 10.20.20.57(50126) -> 10.20.40.13(445), 1 packet
```

- **Proves**: one workstation tried to reach SMB on three payment servers within a second, and the switch refused.
- **Does not prove**: that the user did it, that the host is infected (an inventory tool can look the same), or that no other path exists. It says nothing about attempts against other workstations of VLAN 20.
- **Next**: identify the host and the process with the EDR, look for successful connections from the same address, and keep the rule. The block worked; the source still needs an investigation.

IOS logs the first matching packet at once, then groups identical ones in periodic updates, so counting lines underestimates the packets. Logging also costs CPU: put `log` on the entries that matter, not on every permit.

> **Exam trap.** A denied connection is a control that worked **and** a possible indicator of compromise. "No action, the traffic was blocked" is rarely the best answer when an internal host scans a sensitive segment.

<!-- section: filtering-controls | objectives: 2.9.1 -->
## Filtering controls: ingress, egress and the right layer

NIST SP 800-41 Rev. 1 recommends **deny by default**: block all inbound and outbound traffic that the policy does not expressly permit. SP 800-53 (SC-7) says the same for boundaries.

| Control | Decides on | Good answer when | Limit |
| --- | --- | --- | --- |
| Stateless ACL | Addresses, protocol, ports, packet by packet | Fast filtering on routers and switches | Doesn't follow sessions or see content |
| Stateful firewall | The same, plus the state of the session | Separating zones; return traffic is recognized | Doesn't identify the application by itself |
| Next-generation firewall | Application, user, content, with IPS | Same port, different applications | Encrypted content needs decryption |
| Web proxy or secure web gateway | URL, category, user, file | Controlled user access to the web | Only the traffic sent to it |
| WAF | HTTP requests to **your** application | Protecting a published web application | Not a general firewall |
| DNS filtering | The domain requested | Early block, also for devices without an agent | Direct connections to an address escape it |

A stateless line that permits the replies of a server also permits a new session that uses the same ports. A stateful firewall accepts a reply only if it belongs to a session in its table.

**Egress filtering** is the control most often missing. It stops compromised hosts from reaching command servers, sending data out or taking part in attacks on others. Useful rules:

- Only the internal resolvers may send DNS to the internet; only the mail gateway may send SMTP.
- Servers reach named update or partner destinations, not "any".
- SMB (TCP 445 and 139, UDP 137 and 138) never crosses the internet boundary.
- Only packets whose source belongs to the organization may leave.

At the perimeter, SP 800-41 also blocks inbound packets with private, loopback or link-local source addresses, and packets that carry IP source routing.

Split tunneling, where a remote laptop uses the VPN and the internet at the same time, lets traffic avoid these controls. SP 800-53 asks to prevent it unless it is securely provisioned, for example with equivalent cloud-delivered inspection.

> **Exam tip.** Match the control to the direction. "Prevent an infected server from contacting its command server" is egress filtering. "Prevent a user from reaching the finance VLAN" is internal segmentation. "Protect the public application from injection" is a WAF, plus a correction of the code.

<!-- section: access-layer-controls | objectives: 2.9.1 -->
## Hardening the access layer

Attacks inside a VLAN never cross a firewall, so the switch must stop them.

| Threat | Control | How it works |
| --- | --- | --- |
| Unknown device plugged in | 802.1X network access control; MAB or profiling for devices without a supplicant | Authenticates, then assigns a VLAN, an ACL or an SGT |
| Too many MAC addresses, or an unauthorized one | Port security | Limits addresses per port; violation modes include protect, restrict and shutdown |
| Rogue DHCP server | DHCP snooping | Accepts server messages only from trusted ports; builds the binding table |
| ARP spoofing | Dynamic ARP inspection (DAI) | Compares ARP packets with the DHCP snooping bindings or an ARP ACL |
| Spoofed source address on an access port | IP Source Guard | Permits only the address in the binding table |
| Spoofed source address on a routed interface | Unicast RPF | Checks that the source is reachable: strict mode through the same interface, loose mode through any |

DAI and IP Source Guard depend on DHCP snooping. The bindings are lost when the switch reloads, unless the DHCP snooping database agent saves them. A printer with a static address has no binding: give it a static entry or an ARP ACL instead of disabling the control for the VLAN. Prefer loose uRPF where routing is asymmetric, because strict mode would drop legitimate packets.

```text
Dec 15 14:06:12.204: %SW_DAI-4-DHCP_SNOOPING_DENY: 1 Invalid ARPs (Req) on Gi1/0/12, vlan 20.
  ([0050.56aa.1c2d/10.20.20.1/0000.0000.0000/10.20.20.31/14:06:11 UTC Tue Dec 15 2026])
```

The bracket gives sender MAC, sender IP, target MAC, target IP and time. Here a device on port Gi1/0/12 claims 10.20.20.1, the address of the **gateway**.

- **Proves**: the switch received and dropped an ARP request whose sender doesn't match the binding table.
- **Does not prove**: an attack. A device configured by mistake with the gateway's address produces the same line.
- **Next**: identify what is connected to the port, compare the MAC address with the inventory, check for repeated messages, and shut the port or quarantine the device if spoofing is confirmed. Don't set the port to trusted to silence the log.

<!-- section: device-hardening | objectives: 2.9.1 -->
## Protecting the network devices themselves

A router or firewall sees all the traffic, so its compromise cancels every other control. Cisco's IOS XE hardening guide sorts the measures by plane:

| Plane | Protects | Examples |
| --- | --- | --- |
| Management | Administration of the device | SSH version 2 only, AAA with command authorization and accounting, SNMPv3 with `priv` (`auth` authenticates the packets but doesn't encrypt them), access lists on management, central logging, authenticated NTP |
| Control | The processor and the routing decisions | Control plane policing, authenticated routing protocols, `no ip redirects`, `no ip proxy-arp` |
| Data | The traffic that crosses the device | Infrastructure ACLs, anti-spoofing, `no ip source-route`, `ip options drop` |

CISA's advice for network devices completes the list: segment by least privilege, limit unnecessary lateral communication with host-based rules, manage devices **out of band**, disable unencrypted administration, and check the integrity of software before installing it.

Finally, verify. A segmentation policy that nobody tests drifts with every urgent exception. Review rules without hits, expired exceptions and permit-any entries, and test from inside each zone what can really be reached. PCI DSS v4.x makes this explicit: when segmentation isolates the CDE, penetration tests must confirm it at least every 12 months, every six months for service providers, and after changes.

> **Exam trap.** If the stem says that the management interface of a firewall is reachable from the user VLAN, a stronger password is not the best answer. Restrict access to the management network first; add multifactor authentication and logging next.

<!-- section: key-points -->
## Key points

- Macrosegmentation separates zones; microsegmentation controls east-west traffic down to the workload. A VLAN without filtering is not a security boundary.
- Four phases: candidates, dependencies, policies, deployment, with a permissive test before blocking.
- Devices without agents need network-based segmentation; mobile or changing workloads need identity or tags.
- PCI DSS doesn't require segmentation, but it reduces scope, and its effectiveness must be tested.
- Deny by default in both directions. Egress filtering limits command traffic, exfiltration and spoofing.
- DHCP snooping feeds DAI and IP Source Guard; 802.1X controls who connects; uRPF checks source addresses on routed interfaces.
- Protect management, control and data planes; keep administration out of band.
- A denied flow from an internal host is a success of the control and a lead to investigate.
