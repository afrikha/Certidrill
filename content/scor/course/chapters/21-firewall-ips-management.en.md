The network security domain opens with two descriptive topics. Topic 2.1 asks you to describe the solutions and deployment models that provide firewall and intrusion prevention: next-generation firewalls, IPS versus IDS, routed versus transparent firewall mode, inline, tap and passive IPS interfaces, high availability. Topic 2.4 asks you to **select** a management option: single-device or multidevice manager, in-band or out-of-band management, on-premises or cloud with Cisco Security Cloud Control. Exam items describe a network and a requirement and ask which mode, interface type or manager fits.

<!-- section: firewall-ips-concepts | objectives: 2.1.1 -->
## Firewalls, NGFW, IPS and IDS

| Function | What it inspects | Typical action |
| --- | --- | --- |
| Stateful firewall | Addresses, ports, protocol and connection state | Permit or deny flows; return traffic of a permitted flow is allowed by state |
| Next-generation firewall (NGFW) | All of the above plus application identity, users, URL categories, reputation, files | Policy by application and user, URL filtering, Security Intelligence, file and malware policy, TLS decryption |
| IPS | Packet and stream content against intrusion rules (Snort) | Drop or block the offending packets **inline**, and alert |
| IDS | The same content, from a copy of the traffic | Alert only: the original packets already reached their destination |

Cisco's router Snort IPS documentation states the difference in one pair of sentences: "In IDS mode, Snort inspects the traffic and reports alerts, but does not take any action to prevent attacks. In IPS mode, in addition to intrusion detection, actions are taken to prevent attacks."

**Cisco Secure Firewall** appliances (for example the 1200, 4200 and 6100 Series) run **Firewall Threat Defense (FTD)** software, which combines the stateful firewall, NGFW features and the Snort IPS engine in one policy. Snort 3 is the default inspection engine for FTD devices newly registered on version 7.0 or later. Snort 2 is ending: Cisco's compatibility guide states that version 7.6.0 is the last major version that supports Snort 2, which is deprecated in 7.7 and later and prevents the threat defense upgrade; on FMC-managed devices, upgrading to 7.2–7.6 also converts eligible Snort 2 devices to Snort 3. The same software runs as **Firewall Threat Defense Virtual** on hypervisors and public clouds. Other options in the SCOR scope: Snort IPS as a container on IOS XE branch routers (Unified Threat Defense, IDS with `threat detection` or IPS with `threat protection`, policies `connectivity`, `balanced` or `security`), and **Cisco Multicloud Defense** for cloud workloads, with a SaaS control plane.

> **Exam trap.** An IDS cannot block the first malicious packet: it sees a copy. "Detect and alert without any risk of dropping production traffic" points to IDS (passive or tap); "stop the exploit before it reaches the server" requires an inline IPS.

<!-- section: firewall-modes | objectives: 2.1.1 -->
## Routed and transparent firewall mode

FTD supports two **firewall modes** for regular firewall interfaces. They do not affect IPS-only interfaces (inline sets and passive interfaces), which work in both.

| | Routed mode | Transparent mode |
| --- | --- | --- |
| Position | "A router hop in the network"; each interface on a different subnet | "A Layer 2 firewall that acts like a bump in the wire, or a stealth firewall", not a router hop |
| Addressing | IP address on each interface | Interfaces grouped in a **bridge group**; the **Bridge Virtual Interface (BVI)** has an IP address in the connected subnet |
| Default gateway of hosts | The firewall | The router on the other side (never the BVI) |
| Dynamic routing, DHCP relay, multicast routing, QoS, VPN for through traffic | Supported on routed interfaces | Not supported on bridge groups; routing protocol, DHCP and multicast traffic can be **allowed through** with access rules |
| Typical use | Perimeter, segmentation between subnets, VPN headend | Insert a firewall into an existing subnet without readdressing |

Transparent mode details that exam items use: ARP is allowed through a bridge group in both directions without an access rule (and can be controlled by ARP inspection); unicast IPv4 and IPv6, broadcast and multicast need access rules; BPDUs are passed by default; within a bridge group the egress interface comes from a **MAC address lookup**, not a route lookup. Bridge groups also exist in routed mode (integrated routing and bridging): a named BVI routes between the bridge group and routed interfaces. Transparent mode is not supported for FTD Virtual on AWS, Azure, GCP and OCI.

Changing the firewall mode is done from the FTD CLI (`configure firewall`), only after unregistering the device from its manager, and it **erases the configuration**; Cisco recommends choosing the mode at initial setup.

> **Exam trap.** "Transparent firewall mode" and "inline set" are different things. A transparent firewall is a full firewall with bridge groups and BVIs; an inline set is an IPS-only interface pair. Cisco notes that inline sets "might be familiar to you as transparent inline sets", but they are unrelated to transparent firewall mode.

<!-- section: ips-interface-modes | objectives: 2.1.1 -->
## IPS-only interfaces: inline, tap, passive and ERSPAN

| Interface type | Placement | Can it drop traffic? | Notes |
| --- | --- | --- | --- |
| Inline set | In the path, "like a bump on the wire", one or more interface pairs | Yes | Passes all traffic unless a rule drops it; no routing, NAT, VPN, DHCP or QoS on these interfaces |
| Inline set with tap mode | In the path, but analyzes a **copy** of each packet | No | Events marked as "would have dropped"; useful to tune a policy before enforcing; significant performance impact |
| Passive | Fed by a switch SPAN or mirror port, outside the path | No | Cannot block or shape traffic |
| ERSPAN passive | Fed by encapsulated remote SPAN (GRE) from several switches | No | Routed firewall mode only |

Availability options of inline sets:

- **Snort fail open**: by default, traffic passes uninspected when Snort is down and is dropped when Snort is busy; both behaviors can be changed. Not used in tap mode.
- **Hardware bypass** (fail-to-wire): on supported network modules, keeps traffic flowing between an inline pair during a power outage or some software failures. Inline sets only; not with high availability, not on EtherChannel members.
- **Propagate link state**: when one interface of a pair goes down, the system brings the other down, so the neighbors detect the failure.

Inline sets and passive interfaces accept only physical interfaces and EtherChannels, and both directions of a flow must cross the same device for Snort to inspect it.

> **Exam tip.** Map the requirement to the interface type: "no change to the network, alerts only" is passive (or ERSPAN for remote switches); "evaluate the policy in the real path before blocking" is tap mode; "block, but keep traffic flowing if the appliance loses power" is an inline set with hardware bypass.

<!-- section: high-availability | objectives: 2.1.1 -->
## High availability and scale

FTD **high availability** is Active/Standby failover: it "requires two identical Firewall Threat Defense devices connected through a dedicated failover link", one unit passes traffic while the standby does not. Both units must be the same model, with the same number and types of interfaces, in the same firewall mode. **Stateful failover** "continuously passes per-connection state information from the active unit to the standby unit", so supported connections survive a failover. The failover link must be a dedicated data interface that carries no user traffic.

**Clustering** groups several devices that act as one logical device with a control node; it is a separate scaling feature, and remote access VPN and route-based VTIs are among the features not supported with clustering.

> **Exam trap.** FTD high availability is Active/Standby only: the standby unit does not pass traffic, so it adds resilience, not throughput. A requirement to add throughput points to clustering, not to a failover pair.

<!-- section: management-options | objectives: 2.4.1 -->
## Single-device and multidevice managers, on premises or cloud

| Manager | Type | Where it runs | Best fit |
| --- | --- | --- | --- |
| Firewall Device Manager (FDM) | Single-device, on-box web manager | On the FTD itself (HTTPS, allowed on the inside interface by default on most models) | "Networks that include a single device or just a few" |
| Firewall Management Center (FMC) | Multidevice manager | On-premises hardware appliance or virtual machine (VMware, KVM, AWS…) | Many devices, advanced features, domains for multitenancy, event analysis on premises |
| Cloud-delivered Firewall Management Center (cdFMC) in **Cisco Security Cloud Control** | Multidevice manager, SaaS | Cisco cloud | Many devices without operating a manager: Cisco runs and updates it |

Exam topic 2.4 and the cdFMC documentation say Security Cloud Control (formerly Cisco Defense Orchestrator); Cisco's product page now presents the same service as Security in Cisco Cloud Control.

Facts that decide answers:

- The FMC "owns the Firewall Threat Defense configuration": a device managed by an FMC cannot be configured directly, and the FMC is not compatible with other managers: a device has one configuration manager.
- The FMC is "a powerful web-based multi-device manager that runs on its own server hardware or as a virtual device"; domains "segment user access to managed devices, configurations, and events"; a pair of management centers can run in high availability (Active/Standby).
- The cdFMC is "a software-as-a-service product" that offers much of the on-premises FMC functionality and **uses the same API**. Cisco updates it weekly in a maintenance window, and supports FTD 7.0.3 or later 7.0.x and 7.2 or later (not 7.1). A migration wizard moves devices from an on-premises FMC (7.2 or later) to cdFMC.
- With cdFMC, events go to Security Analytics and Logging (SaaS, viewed in Security Cloud Control) or on premises, and an on-premises FMC can still be used for **analytics only** (no policy configuration or upgrades from it).
- The FDM is configured through its own REST API (the FTD API of the previous chapter); the FMC has its own API, shared with cdFMC.

> **Exam trap.** "Single vs. multidevice" and "on-premises vs. cloud" are two separate axes. The FMC and the cdFMC are both multidevice managers; the FDM is the only single-device one. A branch with one firewall and no central team fits FDM; 200 firewalls without an on-premises server fits cdFMC in Security Cloud Control.

<!-- section: in-band-out-of-band | objectives: 2.4.1 -->
## In-band and out-of-band management

**Out-of-band** management uses a separate path that never carries user traffic: on FTD, each device has a dedicated **Management interface** "for communicating with the FMC". If the management network or the data network fails, the other path is unaffected, and management traffic is isolated from user traffic.

**In-band** management shares the data path: the manager reaches the device through a **data interface**. Cisco describes it as useful "if you want to manage the Firepower Threat Defense remotely from the outside interface" or when you "do not have a separate management network", typical for a small branch reached over the Internet. Limitations of manager access on a data interface:

- Manager access can be enabled on only one physical data interface.
- Routed firewall mode only, using a routed interface; PPPoE is not supported.
- Separate management and event-only interfaces are not possible.
- The Management interface still needs a static address, with its gateway set to `data-interfaces` (`configure network ipv4 manual` ... `data-interfaces`).

| Requirement | Choice |
| --- | --- |
| Management must stay reachable during a data-plane outage, and admin traffic must be isolated | Out-of-band (dedicated Management interface and network) |
| Remote branch with only an Internet link, manager in the data center or cloud | In-band through the outside data interface |
| Firewall in transparent mode | Out-of-band: manager access on a data interface needs routed mode |

> **Exam tip.** Device manager defaults help with "how do I first reach it" items: on most models the Management interface is a DHCP client, and HTTPS access to FDM is allowed on the inside interface (192.168.95.1 by default on most models). SSH on data interfaces is disabled until you add it to the management access list.

<!-- section: key-points -->
## Key points

- IPS is inline and drops; IDS sees a copy and only alerts. NGFW adds application, user, URL, reputation and file control to the stateful firewall. FTD runs on Secure Firewall appliances and as FTD Virtual; Snort 3 is the default engine for new 7.0+ devices; 7.6.0 is the last major version with Snort 2.
- Routed mode: a router hop. Transparent mode: bump in the wire with bridge groups and a BVI, ARP allowed by default, no dynamic routing or VPN for through traffic; changing mode erases the configuration.
- IPS-only interfaces: inline set (blocks), tap (inline copy, no block), passive (SPAN), ERSPAN (routed mode only); Snort fail open, hardware bypass and propagate link state for inline sets.
- FTD HA is Active/Standby with a dedicated failover link, identical units, optional stateful failover; clustering is for scale.
- Managers: FDM single-device on-box; FMC multidevice on premises; cdFMC multidevice SaaS in Security Cloud Control (same API, Cisco-maintained, analytics on premises possible). One manager per device.
- Out-of-band uses the dedicated Management interface; in-band uses one physical routed data interface (routed mode only, no PPPoE).
