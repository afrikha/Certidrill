Every encrypted connection of this course rests on the same IOS XE construction: an IKEv2 configuration that authenticates the peer, an IPsec profile that protects the data, and a tunnel interface that lets routing decide what is encrypted. This chapter builds it once, between an on-premises router and a Catalyst 8000V hosted in a cloud. Chapters 32 to 35 only add what each peer changes: AWS, Azure, Google Cloud or a secure internet gateway. If you can say which object holds which parameter, most configuration questions become a comparison between two ends.

<!-- section: exchange | objectives: 3.2.1 -->
## What the two routers negotiate

[IKEv2](https://www.rfc-editor.org/rfc/rfc7296) sets up a tunnel with two exchanges, four messages in all:

| Exchange | What it does | IOS XE object that feeds it |
| --- | --- | --- |
| IKE_SA_INIT | Agrees on the algorithms of the IKE SA, exchanges nonces and Diffie-Hellman values, detects NAT | IKEv2 proposal and policy |
| IKE_AUTH | Authenticates both peers, exchanges identities, creates the first IPsec SA | IKEv2 profile and keyring, then IPsec profile |
| CREATE_CHILD_SA | Creates more SAs or renews them | IPsec profile, including perfect forward secrecy (PFS) |

The order tells you where a failure comes from. No common algorithm stops the first exchange. A wrong key or identity stops the second. A PFS mismatch appears later: IKE_AUTH carries no Diffie-Hellman exchange of its own, so the first IPsec SA comes up and [the error shows only at the rekey](https://csrc.nist.gov/pubs/sp/800/77/r1/final), sometimes hours later.

**NAT traversal.** Both peers detect address translation during IKE_SA_INIT. If there is one, IKE and ESP both move to UDP port 4500. Otherwise, IKE uses UDP 500 and ESP travels as IP protocol 50. A router hosted in a cloud usually sits behind a translation, so plan for UDP 4500.

<!-- section: ikev2-objects | objectives: 3.2.1 -->
## The IKEv2 objects and their rules

The [IKEv2 configuration guide](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-cfg-ikev2-flex.html) defines four objects:

| Object | Contains | Rule to remember |
| --- | --- | --- |
| Proposal | Encryption, integrity, PRF, Diffie-Hellman groups | With AES-GCM, a PRF is mandatory and no integrity algorithm is allowed. With AES-CBC, an integrity algorithm is required |
| Policy | One or more proposals; optional `match fvrf` and `match address local` | A policy with no proposal attached uses the default one |
| Keyring | Peers, with their address and pre-shared key | The peer address is the IKE endpoint, not its identity |
| Profile | Remote identity to match, local identity, authentication methods, keyring, DPD, lifetime | A `match identity` or `match certificate` statement is required |

**Defaults.** IOS XE has a default proposal (AES-CBC-256; SHA-512 and SHA-384; groups 19, 14, 21 and 5) and a default policy. There is no default profile and no default keyring. Write your own proposal when the peer or an audit imposes parameters: it also removes group 5 from what you offer.

**Identity.** With a pre-shared key, the local identity is the router's IP address unless you set `identity local`. Behind NAT, that address is the private one, while the remote end sees the public one. You have two clean solutions: match the private address in the remote profile, or use an FQDN identity at both ends.

**Authentication is directional.** The profile accepts only one local method, but several remote methods. Configure both directions, even when the method is the same. With certificates, also name the trustpoint in the profile (`pki trustpoint`): IKEv2 doesn't fall back to a trustpoint that exists only in the global configuration.

**One profile for each identity.** If the identity of a peer matches several profiles, IOS XE selects none of them. Two cloud routers with the same private address therefore need different FQDN identities.

**Dead peer detection (DPD)** is disabled by default in IKEv2. `dpd 10 3 periodic` sends a probe every 10 seconds and retries every 3 seconds. In [on-demand mode](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-ipsec-dead-peer-0.html), the router probes only when it has traffic to send and doubts the peer, which costs less but finds a failure later.

> **Exam trap.** `address 203.0.113.20` in the keyring and `match identity remote address 203.0.113.20` in the profile look alike and answer two different questions: "which key do I use with this endpoint?" and "who does the peer claim to be?" Behind NAT, the two values differ.

<!-- section: ipsec-vti | objectives: 3.2.1 -->
## IPsec profile and tunnel interface

The IPsec profile links three things: a transform set (how packets are protected), an IKEv2 profile (who is allowed) and PFS (whether a rekey uses a new Diffie-Hellman exchange). PFS isn't requested by default. With a bare `set pfs`, the group is 14 from IOS XE 17.6.1; write it explicitly to match the peer.

The tunnel interface then decides the encapsulation:

| | `tunnel mode ipsec ipv4` (static VTI) | `tunnel mode gre ip` with protection |
| --- | --- | --- |
| Encapsulation | IPsec only | GRE inside IPsec |
| Traffic selector | One "any to any" IP selector by default | The GRE flow between the two endpoints |
| Works with native cloud VPN gateways | Yes: it is the route-based model | No GRE inside AWS Site-to-Site VPN; use a VTI |
| Typical use in this course | Chapters 32 to 35 | Between two IOS XE routers, when a non-IP or legacy design needs GRE |

With a VTI, [routing decides what is encrypted](https://www.cisco.com/c/en/us/td/docs/routers/ios/config/17-x/sec-vpn/b-security-vpn/m_sec-ipsec-virt-tunnl-0.html): a packet routed to the tunnel is protected, any other packet isn't. You add a prefix with a route, not with an ACL. Rules from the same guide:

- The transform set must use **tunnel mode**.
- **Shut down the tunnel interface before you configure its protection**, then enable it.
- Don't add the `shared` keyword to the tunnel protection with `tunnel mode ipsec ipv4`.
- If a third-party peer mishandles the IKEv2 configuration request, enter `no config-exchange request` in the IKEv2 profile.

A peer that requires specific subnets as traffic selectors doesn't fit the "any to any" selector. IOS XE 16.12 and later offer the [multi-SA VTI](https://www.cisco.com/c/en/us/support/docs/security-vpn/ipsec-negotiation-ike-protocols/214728-configure-multi-sa-virtual-tunnel-interf.html), which adds `tunnel protection ipsec policy ipv4` and an ACL to the tunnel. Route only the traffic of that ACL to the interface.

<!-- section: hosting | objectives: 3.2.1 -->
## Hosting a Catalyst 8000V in a cloud

The router configuration is the same in the three clouds. The settings around the virtual machine are not, and each one can stop the tunnel or the traffic behind it.

| Setting | AWS | Azure | Google Cloud |
| --- | --- | --- | --- |
| Public address | [Elastic IP](https://www.cisco.com/c/en/us/td/docs/routers/C8000V/AWS/deploying-c8000v-on-amazon-web-services/deploy-c8000v-on-amazon-web-services.html), associated with the private address of the interface | [Public IP set to static](https://www.cisco.com/c/en/us/td/docs/routers/C8000V/Azure/deploying-cisco-catalyst-8000v-on-microsoft-azure/configure-cisco-c8000v-on-azure.html) | Static, regional external address |
| Let IKE and ESP in | Security group: UDP 500 and 4500 | Network security group: the template opens TCP 22, UDP 500 and UDP 4500 | VPC firewall rule: ingress is denied until you allow it |
| Let the router forward packets of other hosts | [Disable the source/destination check](https://docs.aws.amazon.com/AWSEC2/latest/UserGuide/using-eni.html) on the network interface | [Enable IP forwarding](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-network-interface) on each interface that forwards | [IP forwarding set to On](https://www.cisco.com/c/en/us/td/docs/routers/C8000V/GCP/c8000v-deployment-guide-for-google-cloud-platform/deploying-c8000v-on-google-cloud-platform.html) for the VM |
| Send workload traffic to the router | Route table entry toward its network interface | User-defined route, next hop type virtual appliance | Static route with the VM as next hop |
| Specific point | Network ACLs are stateless: allow both directions | GRE packets are [blocked in a virtual network](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-faq) | One subnet per interface; several interfaces can share a VPC network [only if nic0 is in it](https://docs.cloud.google.com/vpc/docs/multiple-interfaces-concepts). [Default MTU of 1,460 bytes](https://docs.cloud.google.com/vpc/docs/mtu) |

> **Exam trap.** The tunnel is up, the router pings the remote site, but the workloads don't. The router's own packets carry its own address, so they pass the source check. Look at the forwarding setting and at the route table of the workload subnet before you touch the crypto configuration.

<!-- section: worked-config | objectives: 3.2.1 -->
## A complete configuration, both ends

R1 is on premises with the public address 198.51.100.10. C8KV1 has the private address 10.20.0.4 on GigabitEthernet1, translated to 203.0.113.20. The sites use FQDN identities because of this translation.

```text
R1(config)# crypto ikev2 proposal PROP-GCM
R1(config-ikev2-proposal)# encryption aes-gcm-256
R1(config-ikev2-proposal)# prf sha256
R1(config-ikev2-proposal)# group 19
R1(config-ikev2-proposal)# crypto ikev2 policy POL-CLOUD
R1(config-ikev2-policy)# proposal PROP-GCM
R1(config-ikev2-policy)# crypto ikev2 keyring KR-CLOUD
R1(config-ikev2-keyring)# peer C8KV1
R1(config-ikev2-keyring-peer)# address 203.0.113.20
R1(config-ikev2-keyring-peer)# pre-shared-key Example_Key_Site1
R1(config-ikev2-keyring-peer)# crypto ikev2 profile PROF-CLOUD
R1(config-ikev2-profile)# match identity remote fqdn c8kv1.example.com
R1(config-ikev2-profile)# identity local fqdn r1.example.com
R1(config-ikev2-profile)# authentication remote pre-share
R1(config-ikev2-profile)# authentication local pre-share
R1(config-ikev2-profile)# keyring local KR-CLOUD
R1(config-ikev2-profile)# dpd 10 3 periodic
```

```text
R1(config)# crypto ipsec transform-set TS-GCM esp-gcm 256
R1(cfg-crypto-trans)# mode tunnel
R1(cfg-crypto-trans)# crypto ipsec profile IPSEC-CLOUD
R1(ipsec-profile)# set transform-set TS-GCM
R1(ipsec-profile)# set pfs group19
R1(ipsec-profile)# set ikev2-profile PROF-CLOUD
R1(ipsec-profile)# interface Tunnel1
R1(config-if)# shutdown
R1(config-if)# ip address 172.16.31.1 255.255.255.252
R1(config-if)# ip mtu 1400
R1(config-if)# ip tcp adjust-mss 1360
R1(config-if)# tunnel source GigabitEthernet1
R1(config-if)# tunnel mode ipsec ipv4
R1(config-if)# tunnel destination 203.0.113.20
R1(config-if)# tunnel protection ipsec profile IPSEC-CLOUD
R1(config-if)# no shutdown
R1(config-if)# ip route 10.20.0.0 255.255.0.0 Tunnel1
```

On C8KV1, the proposal, transform set, PFS group and key are identical. The rest is mirrored:

| Parameter | R1 | C8KV1 |
| --- | --- | --- |
| Keyring peer address | 203.0.113.20 | 198.51.100.10 |
| `match identity remote fqdn` | `c8kv1.example.com` | `r1.example.com` |
| `identity local fqdn` | `r1.example.com` | `c8kv1.example.com` |
| Tunnel address | 172.16.31.1/30 | 172.16.31.2/30 |
| Tunnel source | GigabitEthernet1 (198.51.100.10) | GigabitEthernet1 (10.20.0.4) |
| Tunnel destination | 203.0.113.20 | 198.51.100.10 |
| Route to the other side | 10.20.0.0/16 through Tunnel1 | On-premises prefixes through Tunnel1 |

C8KV1 never configures its own public address: the cloud translates it. NAT keepalives, also disabled by default, can be enabled on that side with `nat keepalive 20` in the profile. The interval, in seconds, must be shorter than the timeout of the NAT device.

```text
R1# show crypto ikev2 sa
Tunnel-id Local                 Remote                fvrf/ivrf    Status
1         198.51.100.10/4500    203.0.113.20/4500     none/none    READY
      Encr: AES-GCM, keysize: 256, PRF: SHA256, Hash: None, DH Grp:19,
      Auth sign: PSK, Auth verify: PSK
      Life/Active Time: 86400/255 sec
```

`READY` confirms the IKE SA, port 4500 confirms NAT traversal, and `Hash: None` is normal with AES-GCM. The IKE SA proves nothing about the data: check the counters of `show crypto ipsec sa` next (chapter 51).

<!-- section: mtu-mss | objectives: 3.2.1 -->
## MTU and MSS

IPsec adds headers to each packet. If the result exceeds the path MTU, packets are fragmented or dropped: small pings work, large transfers hang.

| Encapsulation on a 1,500-byte path | Largest inner packet | TCP MSS (−40 bytes, IPv4) |
| --- | --- | --- |
| [AES-GCM, no NAT](https://docs.aws.amazon.com/vpn/latest/s2svpn/cgw-best-practice.html) | 1,446 | 1,406 |
| AES-GCM with NAT traversal | 1,438 | 1,398 |
| AES-CBC with SHA-256 and NAT traversal | 1,422 | 1,382 |
| Common safe setting | 1,400 | 1,360 |

- `ip mtu` limits the IP packets that enter the tunnel. It covers every protocol.
- `ip tcp adjust-mss` [rewrites the MSS option in TCP SYN packets](https://www.cisco.com/c/en/us/support/docs/ip/generic-routing-encapsulation-gre/25885-pmtud-ipfrag.html) that cross the interface, in both directions. It does nothing for UDP.
- Subtract 40 bytes from the MTU to get the MSS: 20 for IPv4 and 20 for TCP.
- Path MTU discovery depends on ICMP messages that firewalls often block. Clamping the MSS doesn't.
- Start from the real path. On a 1,460-byte network, AES-GCM with NAT traversal (62 bytes) leaves 1,398 bytes, so 1,400 is already too large.

> **Exam tip.** "Ping works, SSH opens, file copies freeze" is an MTU symptom. The expected fix is `ip mtu` with `ip tcp adjust-mss` on the tunnel interface, not a new proposal.

<!-- section: key-points -->
## Key points

- Proposal and policy serve IKE_SA_INIT; profile and keyring serve IKE_AUTH; the IPsec profile protects the data.
- AES-GCM needs a PRF and no integrity algorithm. A complete proposal also has a Diffie-Hellman group.
- The keyring address is the endpoint; the profile matches the identity. Behind NAT they differ, so use an FQDN or the private address. An identity must match one profile only.
- A PFS mismatch shows at the first rekey, not at startup.
- A static VTI uses tunnel mode and an "any to any" selector. Routes choose the traffic. Shut the interface before you add protection.
- In a cloud, allow UDP 500 and 4500, permit IP forwarding on the interface or the VM, and route the workload subnets to the router.
- 1,400 and 1,360 fit most 1,500-byte paths. Recalculate on a smaller path MTU.
