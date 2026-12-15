Users work from anywhere and applications sit in SaaS and public clouds, so backhauling every connection to a data center firewall no longer fits. Topic 4.1 asks you to describe the two architectures that answer this, Security Service Edge (SSE) and Secure Access Service Edge (SASE). Topic 4.3 asks you to configure the private-access side of Cisco's SSE, Cisco Secure Access Secure Private Access: zero trust access (ZTA, Cisco's ZTNA) and VPN as a service to private resources, the resource connectors and network tunnels that reach them, and the private access rules that allow them.

<!-- section: sse-vs-sase | objectives: 4.1.1 -->
## SSE and SASE

Cisco defines **SASE** as "a cloud-delivered architecture that combines software-defined wide area networking with security services", and **SSE** as "the security-services portion of SASE": SASE = SSE functions + SD-WAN functions.

| Capability | What it does | SSE | SASE |
| --- | --- | --- | --- |
| Secure web gateway (SWG) | Full proxy that inspects web traffic, blocks malicious sites and risky downloads | Yes | Yes |
| Cloud access security broker (CASB) | Visibility and control of SaaS application use | Yes | Yes |
| Zero trust network access (ZTNA) | Access to one application at a time, based on identity, device and context | Yes | Yes |
| Firewall as a service (FWaaS) | Network-layer policy enforced in the cloud instead of on appliances | Yes | Yes |
| DLP, remote browser isolation (RBI), sandboxing, DNS-layer security | Data protection and threat defense delivered from the cloud | Yes (vendor dependent) | Yes |
| SD-WAN | Steers branch traffic across several transports to the best path, including to the security cloud | No | Yes |

- Both are cloud delivered and built on **zero trust** (Cisco describes Secure Access as "grounded in zero trust"): no user or device is trusted because of its network location.
- An organization can deploy SSE alone (keeping its current WAN) or full SASE (SSE plus SD-WAN under one policy framework).
- **Cisco Secure Access** is Cisco's SSE: one cloud service with SWG, CASB, ZTNA, VPN as a service (VPNaaS), cloud firewall rules with IPS, DNS-layer security, multimode DLP, RBI and file sandboxing, one agent (Cisco Secure Client) and one Access policy. Cisco's SASE solution converges it with Cisco SD-WAN: Catalyst SD-WAN and Meraki MX branches build IPsec tunnels to Secure Access.
- Secure Access groups its services as **Secure Internet Access** (SIA: users and branches to the internet and SaaS) and **Secure Private Access** (SPA: users to private applications through ZTNA or VPNaaS). Features depend on the purchased package (Essentials or Advantage); the current package is listed on the Admin > Licensing page.

> **Exam trap.** SSE does not contain SD-WAN. A stem that needs "one cloud-delivered architecture that optimizes branch WAN paths and secures them" is SASE; a stem that only needs SWG, CASB and ZTNA for remote users is SSE. SASE is an architecture, not a single product.

<!-- section: ztna-vs-vpn | objectives: 4.1.1, 4.3.1 -->
## Zero trust access compared with VPN

Secure Access offers two ways to reach a private resource, and you can allow either or both for each resource:

| Criterion | Zero trust access (ZTA) | Remote access VPN (VPNaaS) |
| --- | --- | --- |
| Scope | One configured private resource per connection | The whole network or segment allowed by VPN traffic steering |
| Network exposure | Internal network hidden, even from an attacker on the device | Network reachable once connected |
| Posture | Evaluated on each access, as a rule-matching criterion | Evaluated when the device connects; non-compliant devices cannot connect |
| Login | No separate network login; same experience in the office and remote | User connects the VPN first |
| Blocked traffic | Client-based users see a block page | Normal network behavior |
| Destinations | Only resources defined as private resources | Also destinations not defined as private resources |

Cisco recommends VPN for access to a whole network, to destinations not configured as private resources, for endpoint checks only the VPN posture profile offers, during a migration to ZTA, and for applications ZTA cannot carry. VPNaaS uses an organization FQDN of the form `<org-id>.vpn.sse.cisco.com`; users are placed in the closest region, administrators can push region-specific profiles, and each region needs IP pools (up to 50 per region).

ZTA itself has two connection types:

| Feature | Client-based ZTA | Browser-based ZTA |
| --- | --- | --- |
| Software on the device | Cisco Secure Client with the Zero Trust Access module | None, a browser only |
| Typical users | Employees on managed devices | Contractors, vendors, BYOD, unsupported operating systems |
| Protocols | Any TCP or UDP the client initiates | HTTP or HTTPS (SSH and RDP through the browser) |
| Address used | The internal address of the resource | A remotely accessible "dummy" URL that hides the real address |
| Posture options | More (OS, firewall, endpoint security agents, system password, disk encryption, Windows domain join, MDM compliance) | Fewer (OS, browser and browser version, platform firewall, disk encryption) |
| When blocked | Block page | Standard browser error, to give an attacker nothing |
| Session limit | Timeouts by protocol | A browser-based session lasts at most 30 minutes |

A client-based ZTA resource must not need client-to-client or server-to-client traffic (peer-to-peer VoIP, remote assistance), a unique client IP address (SMBv1) or an ICMP check before connecting, and its dependencies must also be ZTA private resources. A browser-based resource should use a public CA certificate and relative URLs only.

> **Exam trap.** Browser-based ZTA is the answer for "no software can be installed" and "do not reveal the internal hostname". It does not carry arbitrary TCP or UDP applications: a thick client on a contractor laptop needs client-based ZTA or VPN.

<!-- section: connect-private-resources | objectives: 4.3.1 -->
## Connecting the data center: resource connectors and network tunnels

Two components connect Secure Access to the private resources:

| Need | Resource connector group | Network tunnel group |
| --- | --- | --- |
| What it is | Virtual machines (AWS, Azure, VMware ESXi, or a Docker container) deployed next to the resources | IPsec IKEv2 tunnels from a firewall or router to Secure Access hubs |
| Connectivity | Outbound connections only; no public IP address or inbound rule needed | Tunnel to a primary and a secondary hub |
| Traffic carried | Zero trust access to private resources | ZTA, VPN, branch-to-private, branch-to-branch and internet-bound traffic |
| Typical use | Data centers and cloud networks where only outbound connections are allowed | Branches and data centers with an IKEv2 device (Catalyst SD-WAN, ISR, Secure Firewall, ASA, Meraki MX, cloud VPN gateways) |

**Resource connectors.** Deploy one connector group per data center, branch or security zone; all connectors of a group in the same environment, with identical instance types, each able to reach every resource assigned to the group. A connector group's region cannot be changed (create a new group instead); groups associated with the same resources in different regions give redundancy. Limits: 50 connector groups per organization, 50 connectors per group. Connectors support IPv4 only and a single network interface; DTLS is needed for full throughput: connections are downgraded to TLS, with a significant loss of throughput, if UDP is blocked or if the DTLS and TLS connections to Secure Access leave from different originating IP addresses (for example an egress NAT that uses several public addresses). ZTA traffic egresses from the connector, so a connector deployed in a given country gives the application a source IP from that country.

**Network tunnels.** The tunnel parameters are fixed by Secure Access:

| Parameter | Secure Access value |
| --- | --- |
| IKE version and authentication | IKEv2 only (no IKEv1), pre-shared key (tunnel passphrase generated in Secure Access) |
| NAT traversal | ESP in UDP, port 4500 |
| IKE encryption, hash, DH | AES-GCM or AES-CBC (128/256); SHA-256 or SHA-1; groups 14, 15, 19, 20 |
| Child SAs | One per tunnel |
| DPD | Every 30 seconds, 5 retransmits with exponential backoff: 156 seconds maximum |
| Throughput | 1 Gbps per tunnel; more with several tunnels (ECMP, up to 10 tunnels per hub) or policy-based routing |
| PFS | Allowed, but a tunnel that negotiates PFS may fail to rekey after a reconnection; Secure Access prefers non-PFS |
| Fragmentation | IP fragmentation not supported; IKE fragmentation (RFC 7383) enabled |
| MTU and MSS | Inner MTU no larger than 1390 bytes; Secure Access clamps TCP MSS to 1350 bytes |
| Tunnels per hub | 100 on a hub configured for NAT, 10 otherwise |

Cisco recommends GCM for throughput.

**ECMP.** Secure Access load-balances across the primary tunnels of one network tunnel group (failover to the secondary tunnels is automatic), with these conditions:

- ECMP works only across tunnels of a single network tunnel group, never across groups.
- Each tunnel must be uniquely identifiable (a different public IP address, or the same tunnel name with sequential `+1`, `+2`... suffixes) and must present a unique combination of source IP address and UDP source port on the WAN (one loopback per tunnel, or NAT/PAT giving each tunnel its own source port); otherwise the tunnels hash to the same path.
- The default ECMP is stateless: the packets of one flow follow one path, but the return traffic may come back through another tunnel of the group.
- A network tunnel group configured with outbound NAT makes ECMP stateful for internet access, but does not support ECMP for private access.

For high availability, the branch connects to both hubs with auto-reconnect and DPD, IP SLA or BGP; after a silent failure, failover takes the shorter of the Secure Access DPD timeout and the BGP hold timer (90 seconds by default). Do not block, and do route through the tunnel, the CGNAT range `100.64.0.0/10` (used internally by ZTNA and resource connectors) and the VPN and system IP pools. By default Secure Access routes only RFC 1918 return traffic into a tunnel; other source prefixes must be added as client-reachable prefixes (static or BGP).

> **Exam trap.** A tunnel that comes up but loses large packets points to MTU or MSS (1390 inner MTU, 1350 MSS), not to the crypto proposal. A peer configured for IKEv1 never comes up, whatever its proposal.

<!-- section: private-resources | objectives: 4.3.1 -->
## Defining private resources

A private resource (Resources > Private Resources) is an application, network or subnet your organization controls that is not publicly reachable. It defines:

- **Internally reachable address**: IP address, CIDR block, FQDN or wildcard FQDN (`*.example.com`, the wildcard must be first), network objects, protocol and port. An FQDN needs at least one internal DNS server that can resolve it. Avoid duplicate or overlapping addresses between resources.
- **Connection methods**: client-based ZTA, browser-based ZTA (with the external URL users will receive, and HTTP/HTTPS in the protocol), VPN.
- **Certificate**: to inspect client-based ZTA traffic with IPS, file inspection or file type blocking, Secure Access needs the resource certificate, and global decryption must be enabled.
- **Connector group**: a resource added after its connector group must be assigned to it.

Enabling client-based ZTA on a resource adds a **traffic steering** entry (Connect > End User Connectivity > Zero Trust) automatically. Leave these entries alone: an edited entry no longer follows changes to the resource. A useful pattern is a **catch-all** private resource for the whole namespace (`*.example.com`, any TCP, any UDP, all ports, client-based ZTA): requests for internal names then never leak to public DNS, and the default private access rule blocks whatever no other rule allows. Private resource groups simplify rules, but attaching an empty group to a rule drops the whole rule.

<!-- section: private-access-rules | objectives: 4.3.1 -->
## Private access rules

Secure Access has a single **Access policy** (Secure > Access Policy) that holds private access rules, internet access rules, rule defaults and global settings.

| Behavior | Private access rules |
| --- | --- |
| Evaluation | Top down, first matching rule wins |
| Default rule | Default private access rule at the bottom: **Block**, action and logging not editable (traffic to private destinations is blocked unless a rule allows it) |
| Rule action | Allow or Block; an allowed flow is still blocked if it fails the rule's security controls |
| Sources | Users, groups, endpoint devices (AD or ZTA enrolled), SGTs from ISE, network tunnel groups, network objects and groups |
| Destinations | Private resources and groups, network and service objects and groups, SGTs |
| Security controls | IPS profile and security profile for private access (file inspection, file type blocking), from the rule defaults or chosen per rule; rule-level IPS and security profiles are not compatible with rules whose source is ZTA-enrolled devices |

**Posture and authentication in the rule.** A zero trust posture profile (Secure > Profiles > Endpoint Posture Profiles, client-based or browser-based) is a **matching criterion**: if the device does not meet it, the rule does not match and evaluation continues, usually down to the default block rule. Client-based posture is refreshed every 5 minutes and rejected as stale after 15 minutes; these timeouts do not apply to mobile ZTA. The **ZTA user authentication interval** makes users sign in again periodically; it applies when the destinations include a private resource and must be disabled in rules for iOS devices.

**Enforcement mode.** In the default mode (most specific match), the ZTA proxy first picks the single most specific private resource, and only rules containing it can match; multi-app modes are enabled through Cisco support.

ZTA sessions are re-established transparently after an idle timeout that depends on the traffic: UDP 300 seconds, TCP 80 and 443 1,200 seconds, other TCP ports 3,600 seconds.

> **Exam trap.** Order rules from specific to general. A broad Allow rule placed above a narrow Block rule makes the Block rule useless, and a rule whose posture profile the device fails is skipped, not "enforced with a warning".

<!-- section: troubleshoot-private-access | objectives: 4.3.1 -->
## Troubleshooting private access

| Symptom | Check |
| --- | --- |
| Rule never matches | Sources and destinations really include the user and resource; overlapping resource addresses; a higher rule matches first; the posture profile (test with a profile without requirements) |
| Traffic unexpectedly allowed | Some rule explicitly allows it (private traffic is blocked by default); IPS disabled in the rule or rule defaults; decryption disabled in global settings |
| Traffic unexpectedly blocked | The allowing rule is disabled or below a block; fails IPS; posture not met; resource dependency (App A needs App B) not defined |
| ZTA connection fails | ZTA enabled on the resource; traffic steering entry present and not edited; resource requirements (no server-to-client traffic, no SMBv1) |
| VPN connection fails | VPN traffic steering covers the address space; a rule allows it; the resource permits VPN; an enrolled device uses ZTA first if the resource allows it |

Activity Search and the rule hit count show which rule matched.

<!-- section: key-points -->
## Key points

- SSE = cloud security services (SWG, CASB, ZTNA, FWaaS, DLP, RBI); SASE = SSE + SD-WAN. Cisco Secure Access is Cisco's SSE.
- SIA protects internet and SaaS access; SPA gives ZTA or VPNaaS access to private resources.
- ZTA grants one resource at a time, checks posture on each access and hides the network; VPN grants a network and checks posture once at connection.
- Client-based ZTA: Secure Client ZTA module, any client-initiated TCP/UDP, block page. Browser-based ZTA: no client, dummy URL, HTTP/HTTPS (and browser SSH/RDP), 30-minute sessions, browser error when blocked.
- Resource connectors: outbound only, AWS/Azure/ESXi/Docker, IPv4, 50 groups × 50 connectors, region fixed, DTLS from the same originating IP as TLS. Network tunnels: IKEv2 + PSK only, NAT-T UDP 4500, 1 Gbps per tunnel, inner MTU 1390, MSS 1350, DPD 156 s maximum; ECMP within one tunnel group, unique source IP and UDP port per tunnel, not with NAT for private access.
- Route `100.64.0.0/10` and the VPN pools through the tunnel; non-RFC 1918 sources need client-reachable prefixes.
- Private access is blocked by default; first match wins; the default private rule blocks and cannot be changed.
- Posture profiles are matching criteria (5-minute refresh, 15-minute stale limit, not for mobile ZTA); the user authentication interval must be off for iOS; no rule-level IPS or security profile with ZTA-enrolled device sources.
