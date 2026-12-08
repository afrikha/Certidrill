A small office or home office (SoHo) wireless network is secured mostly by its encryption setting, not by hiding it. Beyond the access point, ACLs, firewalls, VPNs and network access control (NAC) decide who reaches what. The exam asks you to pick the right Wi-Fi security mode, recognize weak protections, read a simple ACL and choose the right access technology for a requirement.

<!-- section: wireless-encryption | objectives: 2.4.2 -->
## Wireless encryption standards

| Standard | Encryption | Status |
| --- | --- | --- |
| **WEP** | RC4 with short static keys | Broken: the key can be recovered from captured traffic. Never use |
| **WPA** | TKIP (still RC4-based) | Interim fix, deprecated. Never use |
| **WPA2** | AES-CCMP (IEEE 802.11i) | Still acceptable with a long passphrase, when WPA3 is not available |
| **WPA3** | AES (CCMP or GCMP) | **Preferred**: required for Wi-Fi CERTIFIED devices |

Each WPA generation has two modes:

- **Personal**: one shared passphrase for everyone. WPA2-Personal (PSK) lets an attacker capture a handshake and guess the passphrase **offline**, so a short passphrase falls quickly. **WPA3-Personal** uses **SAE** (Simultaneous Authentication of Equals), which resists offline dictionary attacks and provides **forward secrecy** (a passphrase found later does not decrypt traffic captured earlier).
- **Enterprise**: each user authenticates with their own credentials or certificate through **802.1X** and a **RADIUS** server; removing one user does not require changing a shared key. WPA3-Enterprise adds an optional **192-bit** mode for sensitive networks.

WPA3 also makes **Protected Management Frames** (PMF) mandatory, which blocks forged disconnection frames. **WPA3 transition mode** (WPA2+WPA3 mixed mode) lets old clients join with WPA2; use it only while legacy devices remain. **Wi-Fi Enhanced Open** (OWE) encrypts open networks, such as a café hotspot, without a password, but authenticates nobody.

Disable **WPS** (Wi-Fi Protected Setup): its PIN method can be brute-forced and bypasses the passphrase.

> **Exam trap.** "WPA2 with TKIP" or "WPA/WPA2 mixed" is not the secure choice: TKIP is the weak WPA-era cipher. The strongest SoHo answer is WPA3-Personal (SAE), or WPA2 with AES if a device cannot do WPA3.

<!-- section: ssid | objectives: 2.4.3 -->
## SSID

The **SSID** is the name of the wireless network, announced in the access point's beacons.

- **Change the default SSID**: a factory name reveals the router's brand and model, and so its known vulnerabilities and default password.
- **Hiding the SSID** (disabling the broadcast) is **not a security control**: the name still appears in the probe requests and association frames of every client, so any wireless capture reveals it.
- Use a **separate guest SSID**, mapped to its own network with internet access only and **client isolation** (guests cannot reach each other), and a separate SSID or network for IoT devices.

<!-- section: mac-filtering | objectives: 2.4.1 -->
## MAC address filtering

**MAC address filtering** lets only listed MAC addresses (allow list) join the access point, or blocks listed ones (deny list).

| Limitation | Why |
| --- | --- |
| Easy to bypass | MAC addresses travel unencrypted in every frame: an attacker captures an allowed address and copies it to their own adapter |
| No confidentiality | Filtering encrypts nothing; without WPA2 or WPA3 the traffic stays readable |
| Hard to manage | Every new device must be added by hand; randomized (private) MAC addresses on phones change the address per network |

> **Exam trap.** When a question asks for the control that actually protects a SoHo wireless network, hiding the SSID and MAC filtering are distractors. The answer is strong encryption with a strong passphrase (WPA3, or WPA2-AES).

<!-- section: soho-checklist | objectives: 2.4.1, 2.4.2, 2.4.3 -->
## Securing a SoHo wireless router

A typical order of setup for a new SoHo router:

1. Connect to it by cable and **change the default administrator password** (and username if possible).
2. **Update the firmware**, then turn on automatic updates if offered.
3. Set the security mode to **WPA3-Personal** (or WPA2-Personal with AES) and a long, unique passphrase; **disable WPS**.
4. **Rename the SSID** without identifying information; create a **guest SSID** with client isolation.
5. **Disable remote management** from the internet and **UPnP** unless needed, and remove unused port forwarding rules.
6. Optionally add MAC filtering, then back up the configuration.

<!-- section: acl | objectives: 2.5.1 -->
## Access control lists (ACLs)

An **ACL** is an ordered list of **permit** and **deny** statements that a router, switch or firewall applies to packets on an interface, in one direction (**in** or **out**).

- Statements are checked **top-down**; the **first match** decides and the rest is ignored. Put specific statements before general ones.
- Every ACL ends with an **implicit deny**: traffic that matches no statement is dropped. An ACL with only deny statements blocks everything.
- **Standard** ACLs (numbers 1 to 99 and 1300 to 1999) match only the **source** address. **Extended** ACLs (100 to 199 and 2000 to 2699) match protocol, source, destination and ports. Named ACLs work the same way.
- Cisco ACLs use a **wildcard mask**: a 0 bit must match, a 1 bit is ignored. `0.0.0.255` matches a `/24`, `host 192.0.2.10` (or wildcard `0.0.0.0`) matches one address, `any` matches everything.

Example: users of `192.168.10.0/24` may reach the web server `192.0.2.10` over HTTPS only, may not reach any other host of `192.0.2.0/24`, and keep the rest of their access.

```text
R1(config)# access-list 110 permit tcp 192.168.10.0 0.0.0.255 host 192.0.2.10 eq 443
R1(config)# access-list 110 deny ip 192.168.10.0 0.0.0.255 192.0.2.0 0.0.0.255
R1(config)# access-list 110 permit ip any any
R1(config)# interface GigabitEthernet0/0/1
R1(config-if)# ip access-group 110 in
```

Without the last line, the implicit deny would block all other traffic. Apply an ACL close to the **source** of the traffic it filters, so unwanted packets do not cross the network.

<!-- section: firewall | objectives: 2.5.2 -->
## Firewalls

| Type | Decides on | Note |
| --- | --- | --- |
| **Packet filter** (stateless, an ACL) | Each packet alone: addresses, protocol, ports | Return traffic needs its own rules |
| **Stateful firewall** | Packets **and the connection state table** | Return traffic of an allowed connection is allowed automatically; unsolicited inbound packets are dropped |
| **Next-generation firewall** (NGFW) | State plus **applications, users, URLs, threats** | Integrates IPS, URL filtering, malware detection |
| **Web application firewall** (WAF) | HTTP requests to a web application | Blocks injection and similar web attacks; usually in front of servers |

A **network-based** firewall protects a network at its edge or between zones; a **host-based** firewall (Windows Firewall, the macOS firewall, `ufw` on Ubuntu) protects one device wherever it is. By default, Windows Firewall blocks incoming traffic that is not solicited or allowed by a rule, and allows outgoing traffic.

> **Exam tip.** A stateful firewall is the answer when return traffic must be allowed automatically while new inbound connections are blocked. A plain ACL cannot do this because it does not track connections.

<!-- section: vpn | objectives: 2.5.3 -->
## VPNs

A **VPN** builds an encrypted **tunnel** across an untrusted network such as the internet: confidentiality, integrity and authentication of the endpoints.

| Type | Connects | Typical technology |
| --- | --- | --- |
| **Site-to-site** | Two networks, through their gateways (routers or firewalls); users install nothing | IPsec |
| **Remote access** | One user's device to the organization's network | VPN client (for example Cisco Secure Client), IPsec or TLS |
| **Clientless (SSL/TLS)** | A browser to internal web applications through a portal | TLS on TCP 443 |

- **IPsec** uses IKE to negotiate keys (UDP 500, and UDP 4500 when NAT is in the path) and **ESP** (IP protocol 50) to encrypt the packets.
- **TLS VPNs** use TCP 443, which passes through almost every hotel or guest network firewall.
- **Full tunnel** sends all the user's traffic through the VPN (inspected by the company); **split tunnel** sends only corporate traffic through it, saving bandwidth but leaving internet traffic outside company controls.

> **Exam trap.** A VPN protects data **in transit** only. A compromised laptop on the VPN brings the malware inside the network, which is why VPN access is often combined with MFA and NAC posture checks.

<!-- section: nac | objectives: 2.5.4 -->
## Network access control (NAC)

**NAC** decides whether a device may join the network, and with what access, based on **who** (user and device identity) and **in what state** (posture: antivirus running and up to date, patches installed, firewall on, disk encrypted). Cisco's NAC product is **Cisco Identity Services Engine** (ISE).

**802.1X** is the standard for port-based access control on wired and wireless networks:

| Role | Device | Job |
| --- | --- | --- |
| **Supplicant** | The client device | Sends the user's or device's credentials (EAP) |
| **Authenticator** | The switch or wireless access point | Blocks the port except for authentication traffic and relays it to the server |
| **Authentication server** | A RADIUS server (for example Cisco ISE) | Checks credentials and posture, returns the access decision |

Devices without an 802.1X supplicant (printers, cameras) can use **MAB** (MAC Authentication Bypass), which authenticates by MAC address: weaker, so give them limited access. Guests can use a **web portal**.

Typical results: full access; limited access (a guest or IoT VLAN); or **quarantine** in a remediation network where the device can only download updates, then is checked again.

<!-- section: key-points -->
## Key points

- WEP is broken and WPA (TKIP) is deprecated. WPA2 needs AES and a long passphrase. WPA3 (SAE, forward secrecy, mandatory PMF) is preferred. Enterprise mode uses 802.1X and RADIUS. Disable WPS.
- Hiding the SSID and MAC filtering do not secure a network; change the default SSID and use a guest SSID with client isolation.
- SoHo setup: admin password, firmware, WPA3, SSID and guest network, remote management and UPnP off.
- ACLs: top-down, first match, implicit deny; standard (source only) vs extended; wildcard masks; applied in or out on an interface.
- Stateful firewalls track connections; NGFWs add applications and IPS; host firewalls protect a device anywhere.
- VPN: site-to-site vs remote access; IPsec (IKE UDP 500/4500, ESP) or TLS (TCP 443); full vs split tunnel; protects data in transit only.
- NAC checks identity and posture; 802.1X roles: supplicant, authenticator, authentication server; MAB for devices without a supplicant; quarantine for non-compliant devices.
