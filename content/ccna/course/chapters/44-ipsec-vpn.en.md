A virtual private network (VPN) carries private traffic across an untrusted network, usually the internet, by encrypting and authenticating it. IPsec is the IETF framework most site-to-site VPNs use, and one of the two protocol families of Cisco's remote access client. The CCNA objective is descriptive: know the two VPN types, the protocols of the IPsec suite (IKE, ESP, AH), what each one protects, and the difference between tunnel and transport mode.

<!-- section: vpn-types | objectives: 4.5.1 -->
## Site-to-site and remote access VPNs

| | Site-to-site VPN | Remote access VPN |
| --- | --- | --- |
| Connects | Two networks (branch to headquarters, office to cloud) | One user's device to a network |
| Endpoints | Two gateways: routers (IOS XE) or firewalls | Client software on the laptop or phone, and a head-end (Cisco Secure Firewall, IOS XE router) |
| Hosts | Unaware: they send ordinary traffic, the gateways encrypt it | The client builds the tunnel; the user usually authenticates |
| Duration | Permanent or on demand, always available | Per user session |
| Protocols | IPsec with IKE | IPsec with IKEv2, or TLS and DTLS |
| Addressing | Routes between the two sites' subnets | The head-end assigns the client an address from a pool |

**Cisco Secure Client** (formerly AnyConnect) is Cisco's remote access client. It supports SSL VPN (TLS 1.2, with DTLS 1.2 for latency-sensitive traffic such as voice) and IPsec IKEv2; on a Secure Firewall ASA head-end, SSL is the default and IKEv2 must be configured on both the head-end and the client profile.

Remote access designs choose between **full tunnel** (all of the user's traffic goes through the VPN) and **split tunnel** (only traffic for the company's subnets goes through the VPN; internet traffic leaves locally).

> **Exam trap.** In a site-to-site VPN, the end hosts need no VPN software and no configuration: only the two gateways know about the tunnel. "Install a client on every server" is wrong for site-to-site.

<!-- section: ipsec-protocols | objectives: 4.5.1 -->
## The IPsec protocols: IKE, ESP and AH

IPsec (architecture in RFC 4301) is a suite: one protocol negotiates the keys, two protocols protect the packets.

| Protocol | Role | Transport | Standard |
| --- | --- | --- | --- |
| IKE (Internet Key Exchange) | Authenticates the peers, negotiates algorithms, creates the keys and the security associations | UDP 500; UDP 4500 when NAT is detected (NAT traversal) | IKEv2: RFC 7296 (IKEv1: RFC 2409, legacy) |
| ESP (Encapsulating Security Payload) | Confidentiality (encryption), integrity, data origin authentication, anti-replay | IP protocol 50; inside UDP 4500 with NAT traversal (RFC 3948) | RFC 4303 |
| AH (Authentication Header) | Integrity, data origin authentication, anti-replay; **no encryption** | IP protocol 51 | RFC 4302 |

Security services and what provides them:

| Service | Meaning | Mechanism |
| --- | --- | --- |
| Confidentiality | Only the peers can read the data | Symmetric encryption such as AES (ESP only) |
| Integrity | The packet wasn't changed in transit | Keyed hash (HMAC-SHA-2) or an authenticated cipher such as AES-GCM |
| Authentication | The packet comes from the expected peer | Pre-shared keys or certificates during IKE; the shared keys afterwards |
| Anti-replay | Captured packets can't be sent again | Sequence numbers checked by the receiver |

A **security association (SA)** is the set of keys and algorithms for one direction of traffic, identified by its SPI (Security Parameter Index). A tunnel between two peers has one IKE SA and at least one pair of IPsec (child) SAs, one for each direction.

**IKEv2** sets up a tunnel in two exchanges of two messages each: `IKE_SA_INIT` (algorithms, Diffie-Hellman key exchange, nonces) and `IKE_AUTH` (peer identities and authentication, first child SA). IKEv1 needed phase 1 (main mode, 6 messages, or aggressive mode, 3) then phase 2 (quick mode). IKEv2 has built-in dead peer detection and NAT traversal and supports EAP authentication for remote users.

> **Exam trap.** AH authenticates fields of the outer IP header, so a NAT device that rewrites addresses breaks AH; and AH doesn't encrypt. Real VPNs use ESP. "Which IPsec protocol provides confidentiality?" has one answer: ESP.

> **Exam tip.** Diffie-Hellman doesn't encrypt anything: it lets the two peers compute the same secret key without sending it over the network.

<!-- section: ipsec-modes | objectives: 4.5.1 -->
## Tunnel mode and transport mode

The mode decides what is protected and which IP header the packet carries on the internet.

```text
Original packet:   [IP hdr A->B][TCP][Data]

Transport mode:    [IP hdr A->B][ESP hdr][TCP][Data][ESP trailer][ESP ICV]
                                         |---- encrypted ----|
                                |------------ authenticated ----------|

Tunnel mode:       [IP hdr GW1->GW2][ESP hdr][IP hdr A->B][TCP][Data][ESP trailer][ESP ICV]
                                             |---------- encrypted ----------|
                                    |---------------- authenticated --------------|
```

| | Tunnel mode | Transport mode |
| --- | --- | --- |
| What is protected | The whole original packet, header included | The payload only; the original IP header stays |
| New IP header | Yes: gateway to gateway addresses | No |
| Inside addresses visible on the internet | No (only the gateways' public addresses) | Yes |
| Typical use | Site-to-site VPNs between gateways; remote access | Host-to-host protection; GRE over IPsec, where GRE already provides the outer header |
| Overhead | Higher (one more IP header) | Lower |

On IOS XE, the mode of a transform set (`mode tunnel` or `mode transport`) applies only to traffic whose source and destination are the IPsec peers themselves, such as GRE between the two routers; Cisco states that all other traffic, such as LAN-to-LAN traffic between two sites, is protected in tunnel mode. IPsec virtual tunnel interfaces use tunnel mode.

> **Exam trap.** Private addresses such as `10.1.1.0/24` can cross the internet inside a tunnel-mode VPN, because the outer header carries the gateways' public addresses. In transport mode, the original (private) header would be routed on the internet and fail.

<!-- section: ios-xe-site-to-site | objectives: 4.5.1 -->
## Site-to-site options on IOS XE

| Option | How traffic enters the VPN | Notes |
| --- | --- | --- |
| Crypto map (policy-based) | A crypto ACL selects the "interesting traffic"; the map is applied to the outside interface | Legacy; unicast only, so no routing protocol over it |
| Static virtual tunnel interface (sVTI, route-based) | Anything routed into the tunnel interface is encrypted | Routing protocols and multicast run over the tunnel; the routing table decides |
| GRE over IPsec | GRE tunnel interface, protected by IPsec (often transport mode) | Carries multicast and non-IP payloads |
| DMVPN, FlexVPN | Hub and spoke with dynamic spoke-to-spoke tunnels; FlexVPN is built on IKEv2 | Large designs; also remote access for FlexVPN |

An sVTI with IKEv2 and a pre-shared key, on R1 (the peer R2 has the mirror configuration):

```text
R1(config)# crypto ikev2 keyring KR-R2
R1(config-ikev2-keyring)# peer R2
R1(config-ikev2-keyring-peer)# address 198.51.100.2
R1(config-ikev2-keyring-peer)# pre-shared-key Example-Key-1
R1(config-ikev2-keyring-peer)# exit
R1(config-ikev2-keyring)# exit
R1(config)# crypto ikev2 profile PROF-R2
R1(config-ikev2-profile)# match identity remote address 198.51.100.2 255.255.255.255
R1(config-ikev2-profile)# authentication remote pre-share
R1(config-ikev2-profile)# authentication local pre-share
R1(config-ikev2-profile)# keyring local KR-R2
R1(config-ikev2-profile)# exit
R1(config)# crypto ipsec profile IPSEC-R2
R1(ipsec-profile)# set ikev2-profile PROF-R2
R1(ipsec-profile)# exit
R1(config)# interface Tunnel0
R1(config-if)# ip address 172.16.0.1 255.255.255.252
R1(config-if)# tunnel source GigabitEthernet0/0/0
R1(config-if)# tunnel mode ipsec ipv4
R1(config-if)# tunnel destination 198.51.100.2
R1(config-if)# tunnel protection ipsec profile IPSEC-R2
```

Without an explicit IKEv2 proposal or transform set, IOS XE applies the **IKEv2 smart defaults**: the default proposal (AES-CBC-256 with SHA-512 or SHA-384 integrity) and the default transform set (`esp-aes esp-sha-hmac`). Static or dynamic routes toward the remote LAN then point to `Tunnel0`. Verification commands: `show crypto ikev2 sa`, `show crypto ipsec sa` (packets encrypted and decrypted per SA), `show crypto session`, `show interfaces tunnel 0`.

<!-- section: key-points -->
## Key points

- Site-to-site: two gateways, transparent to the hosts, permanent. Remote access: client software (Cisco Secure Client) to a head-end, per user, IPsec IKEv2 or TLS/DTLS.
- IKE (UDP 500, UDP 4500 with NAT-T) negotiates and authenticates; ESP (IP 50) encrypts and authenticates; AH (IP 51) authenticates only and doesn't survive NAT.
- IKEv2: `IKE_SA_INIT` then `IKE_AUTH`; IKEv1: phase 1 (main or aggressive mode) then phase 2 (quick mode).
- Tunnel mode encapsulates the whole packet behind a new IP header (site-to-site traffic between LANs, VTIs); transport mode protects the payload and keeps the original header (host-to-host, GRE over IPsec).
- Crypto maps select traffic with an ACL; VTIs are routed interfaces that carry routing protocols and multicast.
