An automation script never talks to a device in a vacuum: DHCP gave the device (and the script's host) an address, DNS turns `api.meraki.com` or `sandbox-iosxe.example.com` into an IP address, NAT rewrites that address on the way out, SNMP is the older management interface that model-driven APIs are replacing, and NTP keeps the clocks that certificates, tokens and logs depend on. Every one of these services, and every API, listens on a known port. The exam asks what each service does, its port, and how it affects a script, not deep device configuration.

<!-- section: dhcp | objectives: 6.6.1 -->
## DHCP: automatic addressing

The Dynamic Host Configuration Protocol (RFC 2131) gives a host its IP configuration for a limited time, the **lease**. The exchange has four messages, remembered as **DORA**:

| Step | Message | Sent by | Addressing |
| --- | --- | --- | --- |
| 1 | Discover | Client | Broadcast, from `0.0.0.0` |
| 2 | Offer | Server | Proposes an address and options |
| 3 | Request | Client | Broadcast: accepts one offer (several servers may have answered) |
| 4 | Acknowledge (ACK) | Server | Confirms the lease; the client starts using the address |

- **Ports**: the server listens on UDP **67**, the client on UDP **68**.
- **What a lease carries**: address and subnet mask, plus options such as the default gateway (option 3), DNS servers (option 6), domain name and lease time. The client renews before the lease expires.
- **Relay**: Discover is a broadcast and routers don't forward broadcasts. When the server is on another subnet, the router interface that faces the clients relays the messages as unicast to the server (`ip helper-address` on Cisco IOS XE).

```text
R1(config)# interface GigabitEthernet0/0/1
R1(config-if)# ip helper-address 10.1.1.67
```

DHCP matters to automation in two ways:

- **Zero-touch provisioning.** An IOS XE device that boots without a startup configuration enters ZTP mode: it gets an address from DHCP, and DHCP **option 67** gives the path of a Python script on an HTTP or TFTP server. The device downloads and runs the script in Guest Shell to configure itself. Cisco Network Plug and Play is the other day-0 method.
- **Addresses change.** A dynamically addressed host can get a different address after its lease expires. Servers, API endpoints and managed devices get static addresses or DHCP reservations, and scripts use DNS names rather than hard-coded addresses.

> **Exam trap.** A host that shows an address in `169.254.0.0/16` got **no answer** from DHCP (link-local self-assigned address): the server or the relay is missing. It is not a NAT or DNS problem, and an API call from that host fails at the first hop.

<!-- section: dns | objectives: 6.6.1 -->
## DNS: names to addresses

The Domain Name System maps names to records. A client (the stub resolver of the operating system) asks a **recursive resolver**, which walks the hierarchy when the answer isn't in its cache: root servers, then the top-level domain servers (`.com`), then the **authoritative** server of the zone, which holds the record. Each answer carries a **TTL**: resolvers and clients cache it for that many seconds, so a changed record is not seen everywhere at once.

DNS uses port **53**, UDP for most queries and TCP for zone transfers and responses too large for a UDP message.

| Record | Maps | Example use |
| --- | --- | --- |
| A | Name to IPv4 address | `controller.example.com` to `192.0.2.10` |
| AAAA | Name to IPv6 address | `controller.example.com` to `2001:db8::10` |
| CNAME | Alias to the canonical name | `api.example.com` to `lb1.example.com` |
| MX | Domain to its mail servers | Mail for `example.com` |
| PTR | Address to name (reverse lookup) | `10.2.0.192.in-addr.arpa` to `controller.example.com` |
| NS | Zone to its authoritative name servers | Delegation of `example.com` |
| TXT | Free text attached to a name | Domain verification, mail policies |

Checking resolution from a client:

```bash
nslookup controller.example.com
dig controller.example.com AAAA
```

```python
import socket

# Returns the addresses the operating system resolver finds; raises socket.gaierror if the name doesn't resolve
for family, _, _, _, sockaddr in socket.getaddrinfo("controller.example.com", 443, proto=socket.IPPROTO_TCP):
    print(family.name, sockaddr[0])
```

Why DNS matters to an API client:

- The URL of every cloud API is a name (`api.meraki.com`, `webexapis.com`): no DNS, no API call, even if the network path is fine.
- The TLS certificate is checked against the **name** in the URL. Calling `https://192.0.2.10/` when the certificate was issued for `controller.example.com` fails verification.
- Internal names often resolve only through internal DNS servers (on site or through the VPN); a local `hosts` file entry overrides DNS on that machine.

> **Exam trap.** "Name or service not known", "Failed to resolve" or `socket.gaierror` means the **name** didn't resolve: the request never left the host. It is not a closed port, a proxy or an authentication problem.

<!-- section: nat | objectives: 6.6.1 -->
## NAT: address translation at the edge

Network Address Translation rewrites IP addresses as packets cross a router or firewall. Its main job is to let hosts with private RFC 1918 addresses (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`) reach the internet with a public address.

| Type | Mapping | Typical use |
| --- | --- | --- |
| Static NAT | One private address to one public address, permanent | A server that outside clients must reach |
| Static PAT (port forwarding) | One public address and port to one private address and port | Publish only HTTPS of one server, or several servers behind one address |
| Dynamic NAT | Private addresses to addresses taken from a pool | Each host gets its own public address while it sends |
| PAT (NAT overload) | Many private addresses to one public address, sessions kept apart by port | Branch and home internet access |

Cisco names the addresses from the router's point of view: the **inside local** address is the private address of the inside host, the **inside global** address is the public address that represents it outside.

What NAT means for applications:

- **Outbound works, inbound doesn't by default.** A script on a private address can call a cloud API, because PAT creates the mapping when the first packet leaves. An outside system can't open a connection to that private address unless a static NAT or port-forwarding entry exists.
- **The server sees the public address.** An API's IP allow list, a log entry or a rate-limit counter shows the inside global address, shared by every user behind the same PAT.
- **Cloud management is designed around it.** Meraki devices always initiate their management tunnel outbound to the Meraki cloud (UDP 7351, with a fallback over HTTP/HTTPS), so they work behind NAT without any inbound rule.

<!-- section: snmp | objectives: 6.6.1 -->
## SNMP: the classic management protocol

The Simple Network Management Protocol lets a **manager** (the network management station) read and change data on **agents** (the devices). The data is organized in a **MIB** (Management Information Base), each object identified by an **OID**, a dotted number such as `1.3.6.1.2.1.1.5.0` (`sysName`).

| Operation | Direction and port | Purpose |
| --- | --- | --- |
| Get, GetNext, GetBulk | Manager to agent, UDP **161** | Read one object, walk a table, read large blocks (GetBulk: v2c and v3) |
| Set | Manager to agent, UDP 161 | Write a value |
| Trap | Agent to manager, UDP **162** | Unsolicited notification, not acknowledged |
| Inform | Agent to manager, UDP 162 | Notification that the manager acknowledges (v2c and v3) |

| Version | Security |
| --- | --- |
| SNMPv1, SNMPv2c | Community string sent in clear text; read-only or read-write community |
| SNMPv3 | Users; security levels noAuthNoPriv, authNoPriv (authentication), authPriv (authentication and encryption) |

SNMP is polling-based and its MIBs are a flat collection of objects with little structure for configuration. Model-driven programmability (YANG models over NETCONF or RESTCONF, and model-driven telemetry that **pushes** data) is the modern replacement for configuration and high-volume monitoring; SNMP remains widespread for monitoring.

> **Exam trap.** Polls go **to** the agent on UDP 161; traps and informs come **from** the agent to the manager on UDP 162. A firewall that permits 161 only lets the manager poll but drops every trap.

<!-- section: ntp | objectives: 6.6.1 -->
## NTP: synchronized time

The Network Time Protocol (NTPv4, RFC 5905) synchronizes clocks over UDP port **123**. Servers are arranged in **strata**: stratum 1 servers are directly attached to a reference clock (GPS, atomic clock), a server that synchronizes to a stratum 1 server is stratum 2, and so on up to 15. Stratum 16 means **unsynchronized**.

```text
R1(config)# ntp server 192.0.2.123
R1# show ntp status
R1# show ntp associations
```

`show ntp status` says whether the clock is synchronized and at which stratum; `show ntp associations` lists the configured servers and marks the one the device is synchronized to.

Why automation cares about time:

| Depends on time | What goes wrong with a wrong clock |
| --- | --- |
| TLS certificates (validity dates) | A valid certificate is rejected as not yet valid or expired |
| Tokens with an expiry (OAuth access tokens, Catalyst Center tokens) | A fresh token is judged expired, or an expired one accepted |
| Logs, syslog and telemetry from many devices | Events can't be correlated across devices |
| Scheduled jobs and backups | Jobs run at the wrong time |

> **Exam tip.** When a TLS handshake fails with a certificate "not yet valid" or "expired" error on a certificate that is known to be good, check the client or device clock (NTP) before the certificate.

<!-- section: ports | objectives: 6.7.1 -->
## Common protocol ports

A port number identifies the application on a host; the transport (TCP or UDP) is part of the identity. IANA divides the range (RFC 6335): system (well-known) ports **0–1023**, user (registered) ports **1024–49151**, dynamic (ephemeral) ports **49152–65535**. A client picks an ephemeral source port and connects to the server's well-known destination port.

| Protocol | Transport and port | Automation context |
| --- | --- | --- |
| FTP | TCP 21 (control), 20 (active data) | Legacy file transfer, clear text |
| SSH (also SCP, SFTP) | TCP **22** | CLI access, Netmiko, Ansible `network_cli` |
| Telnet | TCP **23** | Clear-text CLI, avoid |
| DNS | UDP and TCP 53 | Name resolution |
| DHCP | UDP 67 (server), 68 (client) | Addressing, ZTP |
| TFTP | UDP 69 | Image and configuration transfer, ZTP |
| HTTP | TCP **80** | Clear-text web and APIs |
| NTP | UDP 123 | Time synchronization |
| SNMP | UDP 161 (polls), 162 (traps) | Monitoring |
| HTTPS | TCP **443** | REST APIs, RESTCONF, cloud APIs and webhooks |
| Syslog | UDP 514 | Device log messages |
| NETCONF over SSH | TCP **830** | YANG-based configuration (`netconf-yang` on IOS XE) |
| NETCONF over TLS | TCP 6513 | Defined by RFC 7589 |

The two model-driven protocols use different ports. On IOS XE, NETCONF uses SSH as its transport and **port 830** by default; it is enabled with `netconf-yang`. RESTCONF (RFC 8040) runs over **HTTPS**, port 443, and needs `restconf` plus the HTTPS server (`ip http secure-server`); its URLs start with the root resource `/restconf`.

```text
R1(config)# netconf-yang
R1(config)# ip http secure-server
R1(config)# restconf
```

APIs and test servers also use alternate ports chosen by the administrator (8080 and 8443 are common for HTTP and HTTPS): the URL then carries the port, `https://controller.example.com:8443/api/v1/...`. Without a port in the URL, a client uses 80 for `http://` and 443 for `https://`.

> **Exam trap.** NETCONF is **830** and runs over SSH; RESTCONF is **443** and runs over HTTPS. SSH CLI is 22 and Telnet is 23. Both use SSH, but a firewall rule that permits TCP 22 doesn't permit NETCONF on TCP 830.

> **Exam tip.** Learn the port with its transport: DNS is UDP/TCP 53, DHCP is UDP 67/68, SNMP is UDP 161/162, NTP is UDP 123, syslog is UDP 514; SSH, Telnet, HTTP, HTTPS and NETCONF are TCP.

<!-- section: key-points -->
## Key points

- DHCP: DORA (Discover, Offer, Request, ACK), server UDP 67, client UDP 68; leases with mask, gateway, DNS options; `ip helper-address` relays to a remote server; IOS XE ZTP gets its script path in option 67.
- DNS: recursive resolver, authoritative server, caching by TTL; A, AAAA, CNAME, MX, PTR, NS, TXT; port 53; a resolution failure stops the request before any connection.
- NAT: static, static PAT, dynamic, PAT (overload); outbound calls work behind PAT, inbound connections need static NAT or port forwarding; servers see the public address.
- SNMP: manager polls the agent on UDP 161, agent sends traps and informs to UDP 162; v1/v2c community strings in clear text, v3 adds authentication and encryption (authPriv).
- NTP: UDP 123, stratum 1 is attached to a reference clock, 16 means unsynchronized; wrong time breaks certificates, tokens and log correlation.
- Ports: SSH 22, Telnet 23, HTTP 80, HTTPS 443 (REST, RESTCONF), NETCONF 830 over SSH; well-known 0–1023, registered 1024–49151, ephemeral 49152–65535.
