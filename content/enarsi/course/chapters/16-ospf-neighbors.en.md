Topic 1.10 opens with the two things that must work before any OSPF route appears: the right protocol version or address family on each interface, and a FULL adjacency with every neighbor that should have one. This chapter covers OSPFv2 and OSPFv3 address families (1.10.1), then adjacency requirements, neighbor states and authentication (1.10.2). Network types, area types and path preference follow in the next chapter. Topology: R1 and R2 share 10.0.12.0/30 in area 0; R2 and R3 share 10.0.23.0/30 in area 1.

<!-- section: ospfv2-ospfv3-families | objectives: 1.10.1 -->
## OSPFv2, OSPFv3 and address families

**OSPFv2** carries IPv4 only. **OSPFv3** was written for IPv6 (RFC 5340); on IOS XE its **address-family** feature lets one OSPFv3 process carry IPv6 or IPv4 unicast routes.

| Item | OSPFv2 | OSPFv3 |
| --- | --- | --- |
| Process | `router ospf 1` (VRF: `router ospf 10 vrf GUEST`) | `router ospfv3 1`, then `address-family ipv6 unicast` or `address-family ipv4 unicast` (VRF: `address-family ipv6 unicast vrf GUEST`) |
| Enable on an interface | `network 10.0.12.0 0.0.0.3 area 0` or `ip ospf 1 area 0` | `ospfv3 1 area 0 ipv6` or `ospfv3 1 area 0 ipv4`; legacy `ipv6 ospf 1 area 0` |
| Packets sourced from | The interface's primary IPv4 address | The IPv6 link-local address (FE80::/10) |
| Multicast groups | 224.0.0.5 and 224.0.0.6 | FF02::5 and FF02::6 |
| Router ID | 32 bits | 32 bits; neighbors always identified by router ID |
| Authentication | In the OSPF header | Removed from the header: IPsec or the authentication trailer |
| Several instances on one link | No | Instance ID in the header, which must match |

```text
R2(config)# router ospfv3 1
R2(config-router)# router-id 10.255.0.2
R2(config-router)# address-family ipv6 unicast
R2(config-router-af)# exit-address-family
R2(config-router)# address-family ipv4 unicast
R2(config-router-af)# exit-address-family
R2(config-router)# exit
R2(config)# interface GigabitEthernet0/0/1
R2(config-if)# ipv6 enable
R2(config-if)# ospfv3 1 area 1 ipv6
R2(config-if)# ospfv3 1 area 1 ipv4
```

Address-family rules Cisco documents:

- **Each address family is separate**: its own adjacencies, link-state database, SPF tree and routing table. An IPv4 AF adjacency can be FULL while the IPv6 AF adjacency on the same link is down.
- **The IPv4 AF needs both stacks on the link**: an IPv4 address on the interface and IPv6 enabled (`ipv6 enable` is enough). Without IPv6, the IPv4 AF cannot run, since OSPFv3 always uses IPv6 link-local packets.
- **Interoperability**: other vendors' devices do not set the AF bit, so they do not neighbor with Cisco devices in the IPv4 AF.
- Each address family uses its own range of instance IDs.

OSPFv3 processes **per link, not per subnet**: two IPv6 neighbors with different global prefixes can still form an adjacency. OSPFv2 neighbors need the same subnet and mask, except on point-to-point links, where the mask is not checked.

The OSPFv3 router ID stays a 32-bit number, and RFC 5340 says it can no longer be assigned as an IPv6 address. On a router with no IPv4 address, configure `router-id` under `router ospfv3`: Cisco pages disagree on what the process does without one.

> **Exam trap.** Two OSPFv3 routers in the right area that never see each other, with all timers matching, often have different instance IDs: the instance ID is checked on every received packet. Check `instance` on the `ospfv3` interface commands of both routers.

<!-- section: adjacency-requirements | objectives: 1.10.2 -->
## Adjacency requirements

RFC 2328 lists the fields every hello is checked against, and Cisco's checklist adds the rest:

| Must match or be valid | Symptom when wrong |
| --- | --- |
| Area ID, on a common link | No neighbor entry |
| Subnet and mask (not on point-to-point links) | No neighbor entry |
| Hello and dead intervals | No neighbor entry |
| Stub flag (both sides stub, NSSA or neither) | No neighbor entry |
| Authentication type and key | No neighbor entry; debug shows a mismatch |
| Unique router IDs | Routers with the same router ID ignore each other's hellos |
| Interface MTU | Stuck in EXSTART or EXCHANGE |
| Network type | Adjacency may form, but routes are missing (next chapter) |
| Interface not passive, OSPF on the primary address | No hellos sent; no adjacency over a secondary network |

Timer facts from the command reference:

- `ip ospf hello-interval` defaults to 10 seconds on Ethernet and 30 on nonbroadcast networks.
- `ip ospf dead-interval` defaults to **four times the hello interval**. Changing only the hello on one router therefore changes its dead interval too: `ip ospf hello-interval 5` on R1 gives 5 and 20 against R2's 10 and 40, and both values mismatch.
- `ip ospf dead-interval minimal hello-multiplier 3` to 20 sets a 1-second dead interval with sub-second hellos; both ends need it.

Router ID selection: the `router-id` command, else the highest loopback address, else the highest address of any other interface. On older releases a new `router-id` takes effect only after `clear ip ospf process` or a reload. From IOS XE 17.13.1a it applies at once and resets the adjacencies.

> **Exam tip.** In an exhibit, compare `Timer intervals configured, Hello 10, Dead 40` in `show ip ospf interface` on both routers before anything else: a timer mismatch is the most common configuration-extract answer.

<!-- section: adjacency-troubleshooting | objectives: 1.10.2 -->
## Neighbor states and troubleshooting

| State in `show ip ospf neighbor` | Meaning and next check |
| --- | --- |
| Neighbor absent | No valid hello received: interface down, ACL, passive interface, OSPF not enabled, area, mask, timer, stub flag or authentication mismatch, duplicate router ID. `ping 224.0.0.5` tests multicast |
| DOWN | Normally only a neighbor configured with the `neighbor` command (NBMA, point-to-multipoint non-broadcast) from which no hello arrived within the dead interval |
| INIT | Hellos received, but the router does not see its own router ID in them: communication is one-way |
| 2WAY | Bidirectional. **Normal** between two DROTHER routers on a broadcast or NBMA segment |
| EXSTART or EXCHANGE, stuck | Database description exchange fails: usually an MTU mismatch, or an unexpected DBD sequence number |
| LOADING, stuck | Link-state requests not satisfied: corrupted LSAs, usually with a `%OSPF-4-BADLSA` message |
| FULL | Adjacency complete (`FULL/DR`, `FULL/BDR`, `FULL/DROTHER`, or `FULL/  -` on point-to-point) |

Cisco's MTU example, with Router 7's interface MTU lower than Router 6's:

```text
router-6#show ip ospf neighbor
Neighbor ID     Pri   State           Dead Time   Address         Interface
172.16.7.11      1   EXCHANGE/  -    00:00:36    172.16.7.11    Serial2.7
router-6#
router-7#show ip ospf neighbor
Neighbor ID     Pri   State           Dead Time   Address         Interface
10.170.10.6      1   EXSTART/  -     00:00:33    10.170.10.6    Serial0.6
```

Router 6 sends a database description packet larger than Router 7's MTU, which Router 7 drops, so the exchange never completes. Fix the MTU on the interfaces. `ip ospf mtu-ignore` skips the MTU check, but Cisco recommends correcting the MTU instead.

Useful commands: `show ip ospf interface` (area, timers, network type, DR and BDR, passive state, authentication), `show ip ospf neighbor detail`, and `debug ip ospf adj`, which logs authentication mismatches and adjacency steps. For OSPFv3 the same commands exist with `ospfv3` in place of `ip ospf`.

> **Exam trap.** Two routers in 2WAY on an Ethernet segment are not a fault if neither is the DR or BDR: DROTHERs only become FULL with the DR and BDR. A pair stuck in 2WAY on a point-to-point link, or a DR that is not FULL with everyone, is a fault.

<!-- section: ospfv2-authentication | objectives: 1.10.2 -->
## OSPFv2 authentication

OSPFv2 carries an authentication type in every packet: type 0 (null), type 1 (plain text) or type 2 (cryptographic: MD5, or HMAC-SHA with a key chain). Both ends of a link must use the same type and key.

| Method | Configuration |
| --- | --- |
| Enable for a whole area | `area 0 authentication` (plain text) or `area 0 authentication message-digest` under `router ospf` |
| Enable per interface (overrides the area) | `ip ospf authentication` (plain text), `ip ospf authentication message-digest`, `ip ospf authentication key-chain NAME`, or `ip ospf authentication null` to disable it |
| Plain-text key | `ip ospf authentication-key PASSWORD` |
| MD5 key | `ip ospf message-digest-key 1 md5 KEY` (key ID 1 to 255; same ID and key on both ends) |
| HMAC-SHA key chain | `key chain` with `cryptographic-algorithm hmac-sha-256` per key, then `ip ospf authentication key-chain NAME` |

```text
R1(config)# key chain OSPF-KEYS
R1(config-keychain)# key 1
R1(config-keychain-key)# key-string Ar3a0-Key
R1(config-keychain-key)# cryptographic-algorithm hmac-sha-256
R1(config-keychain-key)# exit
R1(config-keychain)# exit
R1(config)# interface GigabitEthernet0/0/0
R1(config-if)# ip ospf authentication key-chain OSPF-KEYS
```

- With a key chain configured, OSPF **ignores** any `ip ospf message-digest-key` on that interface.
- Key chain keys are numbered 1 to 255. When several are valid, OSPF sends with the one with the **longest lifetime** (infinite first), and on a tie the **higher key ID**. A receiver drops a packet whose key ID it does not have.
- MD5 rollover: with key 1 and key 2 configured, the router sends with both until the neighbor also uses key 2 (`Send with youngest Key` in the debug).
- `show ip ospf interface` ends with `Message digest authentication enabled` and `Youngest key id is 1` for MD5, or `Cryptographic authentication enabled` and the sending key, algorithm and key chain for a key chain.

`debug ip ospf adj` names the problem:

| Debug text | Cause |
| --- | --- |
| `Mismatch Authentication type.` | Different types, for example type 1 on one side and type 0 on the other |
| `Mismatch Authentication Key - Clear Text` | Same plain-text type, different passwords |
| `Mismatch Authentication Key - No message digest key 2 on interface` | The neighbor sends key ID 2, which the local interface does not have |

> **Exam trap.** A virtual link belongs to area 0, so area 0 authentication applies to it: the remote ABR, with no interface in area 0, still needs `area 0 authentication message-digest`, and the key goes on the virtual link (`area 1 virtual-link 10.255.0.3 message-digest-key 1 md5 KEY`). Virtual links suppress hellos, so an authentication change on one takes effect only after `clear ip ospf process`.

<!-- section: ospfv3-authentication | objectives: 1.10.2 -->
## OSPFv3 authentication

OSPFv3 has no authentication field in its header. IOS XE offers two methods:

| Method | Configuration | Notes |
| --- | --- | --- |
| IPsec AH | `ipv6 ospf authentication ipsec spi 500 md5 KEY` (interface) or `area 1 authentication ipsec spi 678 md5 KEY` (process) | Needs a crypto image, not on the IP Base license; the SPI must be unique across interfaces |
| IPsec ESP | `ipv6 ospf encryption ...` | Encryption and authentication |
| Authentication trailer (RFC 7166) | `ospfv3 1 ipv6 authentication key-chain NAME` (interface), `area 1 authentication key-chain NAME` (address family) | HMAC-SHA-1, -256, -384 or -512 from a key chain; sequence numbers protect against replay |

With IPsec, the interface configuration overrides the area configuration, and `ipv6 ospf authentication null` exempts one interface from area authentication. With the trailer, the router sets the **AT-bit** in its hellos and database descriptions, and picks the key that expires **last**, then the highest key ID. `authentication mode deployment` under the address family eases migration between routers with and without the trailer.

```text
R2# show ospfv3 neighbor detail
OSPFv3 1 address-family ipv6 (router-id 10.255.0.2)
 Neighbor 10.255.0.1
    In the area 0 via interface GigabitEthernet0/0/0
    Neighbor: interface-id 2, link-local address FE80::1
    Neighbor priority is 1, State is FULL, 6 state changes
    DR is 10.255.0.2 BDR is 10.255.0.1
    Options is 0x000413 in Hello (V6-Bit, E-Bit, R-Bit, AT-Bit)
    Options is 0x000413 in DBD (V6-Bit, E-Bit, R-Bit, AT-Bit)
    Dead timer due in 00:00:33
    Neighbor is up for 00:05:07
    Last packet authentication succeed
    Index 1/1/1, retransmission queue length 0, number of retransmission 0
    First 0x0(0)/0x0(0)/0x0(0) Next 0x0(0)/0x0(0)/0x0(0)
    Last retransmission scan length is 0, maximum is 0
    Last retransmission scan time is 0 msec, maximum is 0 msec
```

`AT-Bit` in the options and `Last packet authentication succeed` confirm the trailer works with this neighbor.

> **Exam tip.** If a question shows `ip ospf authentication` or `ip ospf message-digest-key` as the OSPFv3 fix, it is wrong: those are OSPFv2 commands. OSPFv3 uses IPsec (`ipv6 ospf authentication ipsec`) or the trailer (`ospfv3 ... authentication key-chain`).

<!-- section: key-points -->
## Key points

- OSPFv3 AF: `router ospfv3 1` + `address-family ipv6 unicast` or `ipv4 unicast`; interface `ospfv3 1 area 0 ipv6` or `ipv4`. Each AF has its own adjacencies and database.
- The IPv4 AF needs an IPv4 address and IPv6 enabled on the link; other vendors do not peer in it.
- OSPFv3 uses link-local sources, FF02::5 and FF02::6, per-link processing, and a matching instance ID.
- Must match: area, subnet and mask (not on point-to-point), hello and dead, stub flag, authentication; router IDs must differ.
- Dead defaults to 4 x hello: 10/40 on Ethernet, 30/120 nonbroadcast.
- EXSTART or EXCHANGE: MTU. INIT: one-way. 2WAY between DROTHERs: normal. LOADING: bad LSAs.
- OSPFv2: area or interface authentication, interface wins; MD5 key ID must match; a key chain overrides `message-digest-key`.
- OSPFv3: IPsec AH or ESP, or the RFC 7166 trailer with key chains and the AT-bit.
