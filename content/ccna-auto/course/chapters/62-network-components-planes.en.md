Applications that an automation engineer builds or calls sit behind switches, routers, firewalls and load balancers, and every one of these devices can block, rewrite or redirect the traffic. The exam asks what each component does, asks you to read a simple topology diagram with addresses and port values (which port a firewall must open, which address a client must call, where a request ends up), and asks which plane of a network device does a given job: management, control or data. Device APIs belong to the management plane, which is why this distinction matters to a developer. IP services and well-known ports are in chapter 63.

<!-- section: components | objectives: 6.3.1 -->
## Common networking components

| Component | Layer | Function | Decides with |
| --- | --- | --- | --- |
| **Switch** | 2 (and 3 for a multilayer switch) | Connects devices of the same LAN; forwards frames only to the right port; separates VLANs | MAC address table, VLAN |
| **Router** | 3 | Connects different networks (subnets, sites, the internet); forwards packets between them; often NAT and VPN at the edge | Routing table, longest prefix match |
| **Firewall** | 3 to 7 | Permits or denies traffic between security zones according to a policy; stateful inspection; next-generation features (application identification, intrusion prevention, URL filtering) | Rules on source, destination, protocol, port, application, user |
| **Load balancer** | 4 or 7 | Spreads client connections across a pool of servers behind one virtual IP; removes failed servers; can terminate TLS | Virtual IP and port, health checks, balancing algorithm |
| Wireless access point and controller | 2 | Connect Wi-Fi clients to the wired LAN; a controller (for example a Catalyst 9800) manages many access points | SSID, VLAN mapping |

**Switches.** An access switch connects end devices; distribution and core switches aggregate access switches. A **multilayer switch** also routes between VLANs with SVIs, so it can act as the default gateway of each VLAN.

**Routers.** A router's interfaces are each in a different subnet. At the edge of a site it connects to the provider, usually translates private addresses to a public one with NAT, and can build VPN tunnels to other sites.

**Firewalls.** A **stateful** firewall records each connection it permits and automatically allows the return traffic of that connection, so a rule is written for the direction in which the connection starts. Traffic from a lower-trust zone (outside) to a higher-trust zone (inside) is denied unless a rule permits it. A **DMZ** is a separate zone for servers that the internet must reach. Cisco Secure Firewall is Cisco's current firewall family.

**Load balancers.** Clients connect to a **virtual IP (VIP)** and port; the load balancer chooses a **real server** in a **pool** and forwards the connection, often to a different port. **Health checks** (a TCP connection, an HTTP request expecting 200) take a failed server out of rotation. Common algorithms: round robin, least connections, weighted, source-IP hash. **Persistence** (stickiness) sends a client back to the same server; **TLS offload** decrypts HTTPS at the load balancer so the servers receive plain HTTP or a new TLS session. A proxy-style load balancer opens its own connection to the server, often from its own address (**client NAT** or source NAT): the server then sees the load balancer's address, not the client's, so server logs and firewall rules between the load balancer and the servers must use that address, and the client's address travels in a header such as `X-Forwarded-For` when the load balancer adds it.

> **Exam trap.** A load balancer is not a firewall and a firewall is not a router, even if one appliance can do several jobs. Match the requirement: "spread requests over three API servers and stop sending to a failed one" = load balancer; "allow only HTTPS from the internet to the DMZ" = firewall; "connect the branch subnet to the data center subnet" = router; "connect twenty hosts of the same VLAN" = switch.

<!-- section: topology-reading | objectives: 6.4.1 -->
## Reading a topology diagram

Exam diagrams are simple: devices as boxes or icons, lines as links, labels with interface names, addresses and port values. In text form:

```text
 Internet clients
       |  TCP 443 to 203.0.113.10
 [FW1] outside 203.0.113.2/28 | inside 10.10.1.1/24
       |  static NAT 203.0.113.10 -> 10.10.1.10
 [SW1] multilayer switch, SVIs: Vlan10 10.10.1.2/24, Vlan20 10.10.2.1/24, Vlan30 10.10.3.1/24
       |
       +-- VLAN 10: [LB1] VIP 10.10.1.10:443 (HTTPS, TLS terminated)
       |            pool WEB = 10.10.2.11-13 port 8080, health check GET /health
       +-- VLAN 20: [WEB1] 10.10.2.11  [WEB2] 10.10.2.12  [WEB3] 10.10.2.13  (HTTP 8080)
       +-- VLAN 30: [DB1] 10.10.3.20 (PostgreSQL, TCP 5432)
```

Questions and how to answer them:

| Question | Answer from the diagram |
| --- | --- |
| Which address and port does an internet client use? | `203.0.113.10` TCP 443: the public address that the firewall translates |
| Which inbound rule does FW1 need? | Permit TCP 443 to the VIP (to `203.0.113.10` before NAT, or `10.10.1.10` after NAT, depending on the firewall); no rule for the return traffic on a stateful firewall |
| Which port do the web servers listen on? | 8080: the load balancer forwards from 443 to 8080 |
| Do WEB1 to WEB3 see HTTPS? | No: TLS terminates on LB1, the servers receive HTTP on 8080 |
| WEB2 stops answering `/health`. What happens? | LB1 removes it from the pool; clients keep working through WEB1 and WEB3 |
| Which device routes between the web servers and DB1? | SW1, through its SVIs: `10.10.2.1` is the web servers' gateway, `10.10.3.1` the database's |
| What can an internet client reach? | Only the public address `203.0.113.10`: the private addresses of LB1, the servers and DB1 are not routed on the internet |

Diagram conventions to recognize:

- **Interface names**: `Gi1/0/1` (GigabitEthernet, switch 1, module 0, port 1), `Te1/1/1` (TenGigabitEthernet), `Gi0/0/0` on routers, `Vlan20` for an SVI, `Po1` for an EtherChannel.
- **Addresses** with prefix on a link (`10.10.1.1/24`) are interface addresses; addresses with a port (`10.10.1.10:443`) are services.
- A cloud icon stands for a network you do not manage (the internet, a provider WAN).
- A **management network** may be drawn separately: an automation server reaching devices on SSH (22), NETCONF (830) or RESTCONF/HTTPS (443), a monitoring server on SNMP (UDP 161).

> **Exam trap.** Follow the port through each device. A firewall rule, a NAT rule and a load-balancer listener can each use a different address or port for the same flow: the client's port 443 can become 8080 on the server. The question usually asks for the value at one precise hop.

<!-- section: device-planes | objectives: 6.5.1 -->
## Management, control and data planes

Cisco describes a network device as three planes of operation: the **data plane** forwards packets, the **control plane** works out how to route them correctly, and the **management plane** manages the device.

| Plane | Function | Examples | Where it runs |
| --- | --- | --- | --- |
| **Data** (forwarding) | Moves user traffic through the device: frame switching, packet forwarding, applying ACLs, NAT, QoS and encapsulation to transit packets | A frame from PC1 forwarded to PC2; a packet routed from VLAN 10 to the WAN | In hardware (ASICs) on Catalyst switches, at high speed |
| **Control** | Builds the tables the data plane uses: exchanges routing and topology information, decides the best paths | OSPF, EIGRP, BGP, Spanning Tree, ARP and IPv6 Neighbor Discovery, LACP, CDP and LLDP | On the device CPU |
| **Management** | Lets people and systems configure, monitor and operate the device | SSH, Telnet, the web UI, SNMP, syslog, NETCONF, RESTCONF, gNMI, the API calls of Catalyst Center | On the device CPU |

How they relate: the management plane changes the **configuration** (enable OSPF on an interface, add a static route); the control plane uses that configuration and its exchanges with neighbors to build the routing table, MAC table and other forwarding tables; the data plane forwards each packet using those tables, without involving the CPU for ordinary traffic.

| Traffic | Plane |
| --- | --- |
| A user's HTTPS session passing **through** the router | Data |
| An OSPF hello received from a neighbor | Control |
| A RESTCONF `PATCH` that changes an interface description | Management |
| An SNMP poll of interface counters | Management |
| A BPDU between two switches | Control |
| An ACL dropping a transit packet | Data |

Traffic addressed **to** the device itself (routing protocols, SSH, SNMP, API calls) is handed to the CPU. **Control Plane Policing (CoPP)** rate-limits that traffic so a flood of it cannot overload the CPU; on Catalyst 9000 switches it is applied in the ingress direction with the system-defined `system-cpp-policy`.

**Controllers and the planes.** A controller centralizes part of the work. Cisco Catalyst Center and the Meraki dashboard centralize **management**: policy and configuration are pushed to the devices, which keep their own control and data planes, so user traffic keeps flowing if the controller is unreachable. Meraki's own documentation calls its cloud an "out of band" control plane that separates management data (configuration, statistics, monitoring) from user data; user traffic never flows through the Meraki cloud, and a device that loses the cloud keeps running on its last known configuration. In the three-plane model of this chapter, that cloud role is management, whatever name the vendor gives it. In a classic software-defined networking (SDN) model, the controller also takes over **control-plane** decisions and programs forwarding tables into the devices; the data plane always stays on the devices. A controller exposes a **northbound** API to applications and scripts, and uses **southbound** protocols (NETCONF, RESTCONF, SSH, SNMP, OpenFlow and others) to talk to devices.

> **Exam trap.** NETCONF, RESTCONF and SNMP are management-plane protocols, even though they configure routing; OSPF and BGP are control plane even though they "carry routes"; only the actual forwarding of user packets is data plane. A question about "which plane is affected when the routing table is rebuilt after a link failure" answers control plane.

<!-- section: key-points -->
## Key points

- Switch: Layer 2, same LAN, MAC table and VLANs; multilayer switch also routes with SVIs.
- Router: Layer 3, joins different networks, routing table, NAT and VPN at the edge.
- Firewall: policy between zones, stateful (return traffic allowed automatically), DMZ for public servers.
- Load balancer: VIP and port, pool of real servers, health checks, algorithms (round robin, least connections), persistence, TLS offload.
- Topology diagrams: follow the address and port at each hop (public address, NAT, VIP, server port); interfaces with a prefix are links, addresses with a port are services.
- Data plane forwards transit traffic (hardware); control plane builds the tables (OSPF, BGP, STP, ARP); management plane configures and monitors (SSH, SNMP, NETCONF, RESTCONF, APIs).
- CoPP protects the CPU from control and management traffic floods; controllers centralize management (Catalyst Center, Meraki) or control (SDN), never the data plane; northbound API up, southbound protocols down.
