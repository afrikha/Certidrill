The data plane forwards packets without asking whether they are honest. This chapter gives four tools to the provider of the examples, AS 64500: a check of the source address (uRPF), a filter (ACL), a way to drop an attack on every edge router at once (RTBH), and the encryption of a link (MACsec). PE1 and PE2 are edge routers on IOS XR, PE9 is an edge router on IOS XE, and T1 is the trigger router.

<!-- section: urpf-modes | objectives: 1.7.1 -->
## uRPF: does this source make sense?

A router normally reads only the destination address. With **unicast reverse path forwarding** (uRPF), it also looks up the **source** address in its forwarding table (the FIB, built by Cisco Express Forwarding). If the check fails, the packet is dropped. The check applies to packets that arrive on the interface.

| Mode | Keyword | The packet passes if | Place |
| --- | --- | --- | --- |
| **Strict** | `rx` | The route back to the source uses the **interface where the packet arrived** | Customer with one connection |
| **Loose** | `any` | A route to the source exists, through any interface | Peers, transit, any place where routing isn't symmetric |

A **default route** doesn't count unless you add `allow-default`; in strict mode, the packet must then arrive on the interface of the default route. A source whose route points to **Null0** fails, in loose mode too: source-based RTBH uses this fact.

PE1 has these routes:

| Prefix | Next interface |
| --- | --- |
| 203.0.113.0/24 | GigabitEthernet0/0/0/1 (customer) |
| 198.51.100.0/24 | GigabitEthernet0/0/0/2 (peer) |
| 0.0.0.0/0 | GigabitEthernet0/0/0/3 (transit) |

Four packets arrive on the **customer's** interface:

| Source | Strict | Loose | Loose with `allow-default` |
| --- | --- | --- | --- |
| 203.0.113.7 | Passes | Passes | Passes |
| 198.51.100.9 | Dropped: the route points to the peer | Passes | Passes |
| 192.0.2.50 | Dropped | Dropped: only the default route matches | Passes |
| 203.0.113.200, with a /32 route to Null0 | Dropped | Dropped | Dropped |

The second line shows the weakness of loose mode: a spoofed address that exists somewhere in the table passes.

> **Exam trap.** Loose mode with `allow-default`, on a router that has a default route, accepts almost every source.

<!-- section: urpf-configuration | objectives: 1.7.1 -->
## Configuring uRPF, and asymmetric routing

On IOS XR, with strict mode toward the customer and loose mode toward the peer:

```text
interface GigabitEthernet0/0/0/1
 ipv4 verify unicast source reachable-via rx
 ipv6 verify unicast source reachable-via rx
!
interface GigabitEthernet0/0/0/2
 ipv4 verify unicast source reachable-via any
```

The two protocols are checked separately. Cisco's ASR 9000 guide contradicts itself on IPv6 uRPF for some line cards: check yours.

On IOS XE:

```text
PE9(config)# interface GigabitEthernet0/0/1
PE9(config-if)# ip verify unicast source reachable-via rx
```

Now the customer buys a second link, to PE2, and asks for its incoming traffic to use it. PE1 learns that the best path to 203.0.113.0/24 goes through PE2, in the core. The customer still sends some packets to PE1.

| Step | Result on PE1 |
| --- | --- |
| Packet from 203.0.113.7 arrives on GigabitEthernet0/0/0/1 | Lookup of 203.0.113.7 |
| Best route: toward PE2, another interface | Strict mode drops a **legitimate** packet |

Three repairs are possible: loose mode, an ACL with the customer's prefixes, or a policy that makes PE1 prefer its own link (weight). The IOS XE command also accepts an access list at its end. It is read only when the check fails, and a `permit` saves the packet.

> **Exam tip.** The words "multihomed", "asymmetric" or "another provider" next to `rx` announce dropped legitimate packets. For the same reason, don't use strict mode on core interfaces.

<!-- section: acls | objectives: 1.7.2 -->
## ACLs at the edge of a provider

Entries are read in order, the first match decides, and everything else is denied at the end. A provider uses ACLs for a precise goal: an **infrastructure ACL** protects the provider's own addresses and lets the customers' transit traffic pass.

The order of its entries is always the same:

1. permit the necessary protocols toward the routers, for example the eBGP session;
2. deny everything else toward the infrastructure addresses;
3. permit the rest.

On PE2 (198.51.100.1), toward the peer 198.51.100.2, with the core in 10.0.0.0/8:

```text
ipv4 access-list INFRA-IN
 10 permit tcp host 198.51.100.2 host 198.51.100.1 eq 179
 20 permit tcp host 198.51.100.2 eq 179 host 198.51.100.1
 30 deny ipv4 any host 198.51.100.1
 40 deny ipv4 any 10.0.0.0 0.255.255.255
 50 permit ipv4 any any
!
interface HundredGigE0/0/0/3
 ipv4 access-group INFRA-IN ingress hardware-count
```

Without line 50, the implicit deny stops all the customers' traffic. Lines 10 and 20 are two because either router may open the TCP session.

| Subject | IOS XR | IOS XE |
| --- | --- | --- |
| Create | `ipv4 access-list INFRA-IN` | `ip access-list extended INFRA-IN` |
| Apply | `ipv4 access-group INFRA-IN ingress` | `ip access-group INFRA-IN in` |
| IPv6 | `ipv6 access-list`, `ipv6 access-group` | `ipv6 access-list`, `ipv6 traffic-filter` |
| Any protocol | `permit ipv4 any any` | `permit ip any any` |

Points that cause faults on IOS XR:

- A group that names an ACL that **doesn't exist** filters nothing: all packets pass.
- An IPv6 ACL permits neighbor discovery (`nd-na`, `nd-ns`) implicitly before its final deny. If you write your own `deny ipv6 any any`, it matches first: permit neighbor discovery before it.
- An entry typed without a number goes to the end of the list, so after a final `deny`.
- An entry with `fragments` matches only the fragments after the first. They carry no port number, so the keyword can't be combined with a port.

The line cards filter the packets, so ask them for the counters. On some of them, IPv4 counting must be turned on with `hardware-count`, as above.

```text
RP/0/RP0/CPU0:PE2# show access-lists ipv4 INFRA-IN hardware ingress location 0/0/CPU0
ipv4 access-list INFRA-IN
 10 permit tcp host 198.51.100.2 host 198.51.100.1 eq 179 (512 hw matches)
 20 permit tcp host 198.51.100.2 eq 179 host 198.51.100.1 (37 hw matches)
 30 deny ipv4 any host 198.51.100.1 (8841 hw matches)
 40 deny ipv4 any 10.0.0.0 0.255.255.255 (20377 hw matches)
 50 permit ipv4 any any (91440216 hw matches)
```

> **Exam trap.** Without the word `hardware`, the IOS XR command shows software counters, which count only the packets sent to the processor. "Zero matches" there doesn't prove that the ACL is inactive.

<!-- section: rtbh-destination | objectives: 1.7.3 -->
## Destination-based RTBH

An ACL on fifty routers takes too long during an attack. **Remotely triggered black hole** filtering uses BGP instead: one router announces a route, and every edge router sends the matching traffic to **Null0**, an interface that drops everything.

| Part | Work |
| --- | --- |
| **Trigger** (T1) | Announces the /32 in iBGP, with a community chosen for this use and `no-export` |
| **Edge routers** | Recognize the community and set a next hop that leads to Null0 |

On T1 (IOS XR), one static route starts the action:

```text
router static
 address-family ipv4 unicast
  203.0.113.10/32 Null0 tag 777
!
route-policy TRIGGER
  if tag eq 777 then
    set community (64500:666, no-export) additive
  else
    drop
  endif
end-policy
!
router bgp 64500
 address-family ipv4 unicast
  redistribute static route-policy TRIGGER
```

On the IOS XR edge routers, a policy applied inbound to the iBGP neighbor T1:

```text
route-policy BLACKHOLE
  if community matches-any (64500:666) then
    set next-hop discard
  else
    pass
  endif
end-policy
```

On PE9 (IOS XE), an unused address leads to Null0 and becomes the next hop. The route map is applied inbound to T1 too:

```text
ip route 192.0.2.1 255.255.255.255 Null0
ip community-list standard RTBH permit 64500:666
!
route-map BLACKHOLE permit 10
 match community RTBH
 set ip next-hop 192.0.2.1
route-map BLACKHOLE permit 20
```

On PE1, `show route 203.0.113.10/32` then gives a BGP route through Null0. To end the action, remove the static route on T1.

The network is saved, but the victim is unreachable for **everybody**. So use a /32, never the customer's /24. `no-export` keeps the route inside AS 64500; an output filter is a second safety.

RFC 5635 describes two extensions. With one community for each group of routers, the black hole covers only a part of the network. A customer can also start it by announcing a /32 with the community: accept only addresses of this customer, and add `no-export`.

| Symptom | Cause |
| --- | --- |
| One edge router still forwards the attack | Policy missing there, or no static route to Null0 on IOS XE |
| No edge router has the route | Wrong tag on T1, or communities not sent (`send-community` on an IOS XE trigger) |
| Other static routes appear in BGP | The policy of T1 passes what has no tag |

<!-- section: rtbh-source | objectives: 1.7.3 -->
## Source-based RTBH

If the attack comes from a few addresses, drop the **sources** and keep the victim online. The mechanism is the same, with two changes: T1 announces the address of the attacker, with another community (RFC 5635), and the edge interfaces run **uRPF in loose mode**. The source now has a route to Null0, so the check fails.

| | Destination-based | Source-based |
| --- | --- | --- |
| Prefix announced | The victim | The attacker |
| uRPF on the edge | Not needed | **Required** |
| Victim during the action | Unreachable | Reachable for the others |
| Also lost | All the legitimate traffic to the victim | All the traffic to **and** from that source |
| Bad choice when | The service must stay online | The sources are spoofed or too many |

> **Exam trap.** A source announced with the right community, on an edge without uRPF, blocks only the traffic **toward** the attacker.

<!-- section: macsec | objectives: 1.7.4 -->
## MACsec: encrypting a link

A provider rents a fiber through a building that it doesn't control. **MACsec** (IEEE 802.1AE) encrypts and authenticates Ethernet frames between two neighbors. It works at Layer 2, so it protects IP, MPLS labels and IS-IS alike. Each router decrypts what it receives: the protection covers one link, not the path from end to end.

| Term | Role |
| --- | --- |
| **MKA** | The protocol by which the two routers recognize each other and agree on keys |
| **CAK** | The long-term secret, configured in a keychain (pre-shared key) |
| **CKN** | The name of this secret; it isn't secret, and must be the same on both sides |
| **SAK** | The key that encrypts the data; the key server creates and distributes it |

The router with the **lowest** priority value becomes the key server. On IOS XR:

```text
key chain MACSEC-KC
 macsec
  key 1234abcd5678
   key-string <64 hex digits> cryptographic-algorithm aes-256-cmac
   lifetime 05:00:00 01 January 2027 infinite
!
macsec-policy CORE
 security-policy must-secure
 cipher-suite GCM-AES-XPN-256
!
interface HundredGigE0/0/0/5
 macsec psk-keychain MACSEC-KC policy CORE
```

On IOS XE, the parts are `key chain ... macsec`, `mka policy`, then `mka pre-shared-key key-chain` and `macsec` on the interface.

`show macsec mka summary` must show the status `Secured` and one peer. If a problem remains:

| Cause | Check |
| --- | --- |
| Different CKN or CAK | Key identifier and key string on both sides |
| No active key | `lifetime`, and the clocks. Overlap two keys by at least one minute to change them without loss |
| `Secured`, but zero peers | Only the local side is secured: no MKA packet arrives from the neighbor |
| Large packets lost | MACsec adds 32 bytes: raise the interface MTU, for example from 1514 to 1546 |

**Must-secure**, the default, accepts only encrypted traffic: if MKA fails, the link carries no data. **Should-secure** lets clear traffic pass, which helps a migration but not confidentiality. A **fallback keychain** keeps the link up when the main key doesn't match.

If the link is a carrier's Ethernet service, IOS XE can leave the VLAN tag in the clear (`macsec dot1q-in-clear`), so that the carrier can tell the services apart.

> **Exam trap.** MACsec protects against someone on the cable. It doesn't stop a DDoS attack, and doesn't replace IPsec across a network that you don't control.

<!-- section: key-points -->
## Key points

- Strict uRPF wants the same interface; loose uRPF wants a route; Null0 fails both.
- Asymmetric routing and strict mode don't go together.
- Infrastructure ACL: permit what is needed, deny the infrastructure, permit the transit.
- On IOS XR, an ACL that doesn't exist filters nothing; read the `hardware` counters.
- RTBH: a tagged static route, a community, a next hop to Null0, `no-export`.
- Destination RTBH sacrifices the victim; source RTBH needs loose uRPF.
- MACsec works link by link: CAK, CKN, SAK, and MKA to agree.
