An attacker who controls a server has one server. An attacker who controls the **management** of the network has all of it: they can open firewalls, copy traffic and erase logs. This chapter chooses the approach that protects the administration of the infrastructure, and the protocols that keep it running. SCOR teaches the configuration; here the question is which control answers which requirement, what it leaves open, and what happens when it fails.

<!-- section: three-planes | objectives: 1.4.1 -->
## Three planes, three questions

| Plane | What it does | Typical attack | Question to ask |
|---|---|---|---|
| **Management** | Traffic sent to the device to operate it: SSH, SNMP, API, console | Stolen administrator account, exposed interface | Who can log in, from where, and to do what? |
| **Control** | Protocols between devices that decide the paths: BGP, OSPF | False route, reset session, flood toward the processor | Which neighbors and packets does the device accept? |
| **Data** | Traffic that crosses the device | Attacks on servers and users | Which flows are allowed? (chapters 110 and 111) |

The same split exists elsewhere. A cloud account has a management plane: the provider's API and console. Kubernetes has one: its API server. An SD-WAN or a firewall manager concentrates both the policy and the orders sent to hundreds of devices.

> **Exam trap.** A firewall rule on **transit** traffic doesn't protect the device itself. A router can forward user traffic correctly while its processor is overloaded by packets addressed to its own IP address.

<!-- section: management-path | objectives: 1.4.1 -->
## The path: in-band, separated, or out-of-band

| Approach | Requirement it meets | What it doesn't protect | Failure mode |
|---|---|---|---|
| **In-band**: management uses the production network | Low cost, every site reachable at once | Exposed to the users' network | Network down or saturated: no access to repair it |
| **Logically separated**: own VLAN or routing instance (VRF), filtered | Users can't reach the management addresses | Loss of the shared links and devices | Same as in-band: a cut link or a routing error stops both |
| **Out-of-band**: separate interfaces and a dedicated network, or console servers with their own access | Reach the devices when production is down or under attack | Stolen accounts, a compromised administrator workstation | Nobody tests it; it becomes a hidden path between zones |

[RFC 3871](https://www.rfc-editor.org/rfc/rfc3871.html) defines out-of-band management as management over channels **separate from those of user data**. It notes that in-band management costs less but can be lost when customer traffic saturates the interfaces. It also advises using encryption on the out-of-band network, because a separate network can be entered too.

Design rules for an out-of-band network:

- **Independence.** Its access (a cellular link, another provider) must not depend on the equipment it repairs. Neither must its name resolution, its jump host and its authentication servers.
- **No transit.** A device connected to production and to management must never forward packets between the two.
- **Same discipline.** Filtering, strong authentication and logs apply there as well.

A common compromise reserves it for the data centers and the critical routers, with logical separation elsewhere.

> **Exam trap.** "Administrators must reach the core routers during a routing failure" excludes the management VLAN and the VRF. Both separate the traffic, but share the links. Only an independent path meets it.

<!-- section: administrators | objectives: 1.4.1 -->
## The people: AAA, jump host and emergency access

The path limits **where** an administrator comes from. Three more decisions remain.

**1. Who is it, and what may they do?** Named accounts in a central AAA service (authentication, authorization, accounting) replace the shared password.

| Requirement | Approach |
|---|---|
| Prove which person typed each command | Named accounts, with accounting sent to a separate server |
| Junior staff read, senior staff change | Authorization by role; **TACACS+** can authorize command by command |
| One protocol for network access of users and devices (802.1X) | **RADIUS** |
| A stolen password isn't enough | MFA for administrators, resistant to phishing for the most powerful accounts (chapter 12) |
| No permanent rights | Rights granted for a task and a limited time |

TACACS+ needs care. Its [specification](https://www.rfc-editor.org/rfc/rfc8907.html) (RFC 8907) calls the protection of its body *obfuscation*, not encryption, and requires a secured, separate network. [RFC 9887](https://www.rfc-editor.org/rfc/rfc9887.html) now carries it over TLS 1.3. If the devices don't support this yet, keep the exchange inside the management network or in an IPsec tunnel.

**2. From which machine?** A **jump host** (bastion) is the only system allowed to open sessions to the devices. MFA, session recording and file control are applied once, there. The administrator's laptop, used for email and web browsing, never touches a device directly. The jump host becomes a valuable target: harden it, patch it first, and have two.

**3. What if AAA doesn't answer?** Devices need a planned fallback: a local emergency account, used only when the servers are unreachable. Its password is unique for each device, kept in a vault, and each use raises an alert. Without it, a failure of AAA locks everybody out. With a weak one, an attacker who cuts the link to AAA gets an easier way in.

> **Exam trap.** MFA on the VPN isn't MFA on the devices. If the firewall manager accepts a simple password from anywhere on the internal network, a compromised workstation is enough.

<!-- section: protocols-integrity | objectives: 1.4.1 -->
## Protocols, logs and configurations

| Need | Choose | Rather than |
|---|---|---|
| Interactive administration | SSH | Telnet, clear text |
| Web interface and API | HTTPS, with a certificate that is verified, by scripts too | HTTP, or ignored certificate warnings |
| Automation | NETCONF over SSH or RESTCONF over HTTPS, with one account per tool, limited by an [access control model](https://www.rfc-editor.org/rfc/rfc8341.html) (RFC 8341) to some operations and data | An administrator's personal account in a script |
| Monitoring | SNMPv3 with authentication and encryption | Community strings of the older versions |
| Logs | Remote server, syslog over TLS if the path isn't trusted | Local memory, lost with the device; plain UDP, readable and without delivery guarantee |
| Time | Authenticated time sources, for example with [Network Time Security](https://www.rfc-editor.org/rfc/rfc8915.html) | Clocks that drift: timelines can't be compared |

An intruder with administrator rights also changes what the device says about itself. So the evidence must live elsewhere: logs and approved configurations on systems that **network administrators can't modify**. A regular comparison of the running configuration with the approved one reveals a change that nobody requested.

<!-- section: control-plane | objectives: 1.4.1 -->
## Protecting the control plane

Each control answers one threat. Mixing them up is the classic mistake.

| Threat | Control | What it doesn't do |
|---|---|---|
| Flood of packets to the device's processor | **Control plane policing**: permit, limit or drop traffic addressed to the device | Check that a permitted neighbor tells the truth |
| Unknown systems reach the infrastructure addresses | [Infrastructure filter](https://www.cisco.com/c/en/us/support/docs/ip/access-lists/43920-iacl.html) at the edge: permits known BGP neighbors, refuses the rest toward these addresses, lets transit traffic pass | Stop an attack from inside that edge |
| Forged neighbor, or a session reset by injected packets | **Neighbor authentication**: TCP-AO for BGP, cryptographic authentication for OSPF. On user networks, [passive interfaces](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/ip-routing/b-ip-routing/m_iri-ip-prot-indep-0.html): no OSPF exchange, but the network stays announced | Hide the routes; filter wrong but authentic ones |
| Packets sent from far away to a directly connected BGP neighbor | **TTL security**: only packets that crossed no router are accepted | Stop an attacker on the same link |
| A neighbor announces wrong prefixes | **Prefix filters** | Detect false announcements inside the permitted ranges |
| A neighbor announces far too many routes | Maximum number of prefixes | Choose which routes are good; at the limit, the session may close |
| A network announces a prefix that isn't its own | **Origin validation** (RPKI) | Validate the complete path |

[RFC 7454](https://www.rfc-editor.org/rfc/rfc7454.html) recommends this combination for BGP. It prefers TCP-AO to the older MD5 option, where the devices support it.

Origin validation gives a route one of [three states](https://www.rfc-editor.org/rfc/rfc6811.html): *Valid*, *Invalid* (an authorization covers the prefix, but the origin or the length doesn't match) or *NotFound* (no authorization covers it). RFC 7454 recommends accepting NotFound routes, with a low preference. A prefix without authorization is therefore not protected.

**A policing policy is a design document.** It lists what the device must receive, from whom, and how much. [RFC 6192](https://www.rfc-editor.org/rfc/rfc6192.html) describes the method: identify the legitimate traffic, let the rest pass at a limited rate while you study it, then drop it.

```text
Traffic addressed to the router   Permitted source       Treatment
Routing protocols                 Known neighbors        Permit
SSH, SNMP, API                    Management network     Permit, limited rate
AAA, time, name answers           Known servers          Permit, limited rate
ICMP                              Any                    Permit, limited rate
Everything else                   Any                    Count first, drop later
```

The failure mode is self-inflicted. A forgotten protocol or a rate that is too low cuts a neighbor or the monitoring, sometimes only months later, when all sessions restart at once. Hence the counting phase.

> **Exam trap.** Authentication and policing don't replace each other. A flood of invalid packets still reaches a processor that must reject them. And a policed router accepts a false route from a permitted neighbor.

<!-- section: controllers-cloud | objectives: 1.4.1 -->
## Controllers, consoles and cloud APIs

Central management makes the policy uniform, and concentrates the risk. For a controller, a firewall manager or a cloud account:

- **Never expose the interface to the Internet.** If it is a cloud service, limit the sources and require phishing-resistant MFA.
- **Separate duties.** The person who writes a policy isn't the one who approves its deployment. For urgent changes, an emergency role ends by itself and raises an alert. Tools get their own identity, limited to what they do.
- **Know what stops with it.** Devices often keep forwarding with their last policy while the controller is down, but changes and visibility stop. Verify it for the product, and keep a tested way to act on a device directly.
- **Close the side doors.** In Kubernetes, the documentation lists [paths that bypass the API server](https://kubernetes.io/docs/concepts/security/api-server-bypass-risks/). Direct access to its data store (etcd) or to the kubelet API of a node, for example, escapes the audit log and the admission rules.

<!-- section: worked-example | objectives: 1.4.1 -->
## Worked example: a rail operator

**Situation.** 12 critical stations and a data center. The routers are managed over the production network, with one shared account. A contractor also works on them.

```text
R1  Engineers reach the critical routers when the production network is down
R2  No second wired line can be installed in the stations
R3  Each command is attributed to a person; the contractor can only read
R4  No contractor laptop connects directly to a router
R5  A flood toward the routers' own addresses doesn't stop routing
```

| Option | Verdict |
|---|---|
| Management VRF on the existing links, named accounts | Fails R1: same links. Fails R4 and R5 |
| Second fiber dedicated to management | Fails R2 |
| Console servers over cellular, shared account kept | Fails R3 |
| Contractor VPN to the management network, MFA | Fails R4: the laptop reaches the routers |
| **Console servers over cellular, jump host with MFA, TACACS+ with roles, control plane policing** | **Meets all five** |

**Choice.** The cellular path is independent of production (R1, R2). Everybody, contractor included, goes through the jump host (R4), and TACACS+ gives each person a role and a trace (R3). Policing protects the processors (R5).

**What remains open.** Policing doesn't stop false routes: neighbor authentication and prefix filters are added. The AAA servers may be unreachable in the very failure that R1 describes. So each router keeps an emergency account, and the cellular path is tested every month.

**If one requirement changes.** Without R1, a management VRF with filtering would be enough, at a much lower cost.

<!-- section: key-points -->
## Key points

- Transit rules protect servers; management and control planes need their own controls.
- A VLAN or VRF separates management traffic; only an out-of-band path survives the loss of production.
- Named accounts, roles, MFA and a jump host; TACACS+ for command authorization, over TLS or a protected network.
- Plan the failure of AAA: an emergency account, unique, stored safely, with an alert.
- Policing against floods, authentication against forged neighbors, filters against wrong routes, origin validation against stolen prefixes.
- Observe before you drop: a strict policy can cut your own protocols.
- Controllers and cloud consoles are management planes: limit access, separate duties, know what stops without them.
- Logs and approved configurations live outside the reach of the administrators they check.
