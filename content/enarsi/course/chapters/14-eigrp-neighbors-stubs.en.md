Topic 1.9 asks you to troubleshoot EIGRP in classic and named mode, in the global table and in VRFs. This chapter covers address families, neighbor requirements, authentication and stub routing; metrics, DUAL, stuck in active and load balancing are in the next chapter. Items show a configuration extract, `show ip eigrp neighbors` output or a `%DUAL-5-NBRCHANGE` log line and ask for the cause. Topology: R1 and R2 are headquarters distribution routers; branch routers R3 and R4 connect to both.

<!-- section: classic-named | objectives: 1.9.1 -->
## Classic mode and named mode

**Classic mode** (`router eigrp 100`) creates one instance per autonomous system number, with commands split between the process and the interfaces (`ip hello-interval eigrp 100`, `ip authentication mode eigrp 100 md5`). **Named mode** (`router eigrp NAME`) creates no instance by itself: routing starts in an `address-family` block that carries the AS number, and everything sits in one hierarchy.

| Named-mode level | Prompt | Holds |
| --- | --- | --- |
| `router eigrp CAMPUS` | `(config-router)#` | Container only |
| `address-family ipv4 unicast autonomous-system 100` | `(config-router-af)#` | `network`, `eigrp router-id`, `eigrp stub`, `metric weights`, `metric rib-scale`, `neighbor` |
| `af-interface GigabitEthernet0/0/1` or `af-interface default` | `(config-router-af-interface)#` | `hello-interval`, `hold-time`, `passive-interface`, `authentication`, `summary-address`, `shutdown` |
| `topology base` | `(config-router-af-topology)#` | `variance`, `maximum-paths`, `traffic-share balanced`, `timers active-time`, `redistribute` |

```text
R1(config)# router eigrp CAMPUS
R1(config-router)# address-family ipv4 unicast autonomous-system 100
R1(config-router-af)# network 10.1.0.0 0.0.255.255
R1(config-router-af)# af-interface GigabitEthernet0/0/3
R1(config-router-af-interface)# passive-interface
R1(config-router-af-interface)# exit-af-interface
```

A classic router and a named router with the same AS number, K values and subnet become neighbors; what differs is the feature set. Cisco recommends named mode because new features such as wide metrics, IPv6 VRF-Lite and route tag enhancements exist only there, and HMAC-SHA-256 authentication is named-only too. `eigrp upgrade-cli`, entered under a classic `router eigrp 100`, converts that AS to named mode without a network flap (neighbors go through a graceful restart). It is one-way, runs once per AS and separately for IPv4 and IPv6, and lives in the running configuration until saved.

> **Exam trap.** In named mode the AS number in `address-family ... autonomous-system 100` must match, not the name. `router eigrp CAMPUS` and `router eigrp HQ` peer if both use AS 100; two `CAMPUS` routers with AS 100 and AS 200 never do.

<!-- section: address-families-vrf | objectives: 1.9.1 -->
## IPv4, IPv6 and VRF address families

EIGRP for IPv4 and for IPv6 are separate: each has its own neighbors, topology table and routes.

| Task | Classic mode | Named mode |
| --- | --- | --- |
| IPv6 process (after `ipv6 unicast-routing`) | `ipv6 router eigrp 100` | `address-family ipv6 unicast autonomous-system 100` |
| IPv6 interfaces | `ipv6 eigrp 100` on each interface; no `network` statement | No `network` statement either (Cisco's named-mode IPv6 example has none); per-interface control under `af-interface`, where `shutdown` disables the address family on that interface |
| IPv4 VRF | `address-family ipv4 vrf GUEST autonomous-system 100` under `router eigrp 100` | `address-family ipv4 unicast vrf GUEST autonomous-system 100` |
| IPv6 VRF | Not available | `address-family ipv6 unicast vrf GUEST autonomous-system 100` |
| Verify | `show ip eigrp vrf GUEST neighbors`, `show ipv6 eigrp neighbors` | `show eigrp address-family ipv4 vrf GUEST neighbors` (Cisco's recommended form) |

```text
R1(config)# vrf definition GUEST
R1(config-vrf)# rd 65000:10
R1(config-vrf)# address-family ipv4
R1(config-vrf-af)# exit-address-family
R1(config-vrf)# exit
R1(config)# interface GigabitEthernet0/0/4
R1(config-if)# vrf forwarding GUEST
R1(config-if)# ip address 10.20.0.1 255.255.255.0
R1(config-if)# exit
R1(config)# router eigrp CAMPUS
R1(config-router)# address-family ipv4 unicast vrf GUEST autonomous-system 100
R1(config-router-af)# network 10.20.0.0 0.0.0.255
```

- **The VRF must exist first** (with a route distinguisher in Cisco's procedure) and the interface must be in it. A global `network` statement never enables EIGRP on a VRF interface, and VRF neighbors appear only when the command names the VRF.
- **Redistribution between VRFs is not supported** by EIGRP: each VRF instance is a separate domain.
- **IPv6 needs a 32-bit router ID**: on a router with no IPv4 address, configure `eigrp router-id` or the instance does not start. Cisco also lists a shutdown state for the classic IPv6 process, which must be in `no shutdown`.
- **IPv6 neighbors use link-local addresses** (hellos to FF02::A), so they need no common global prefix (RFC 7868). IPv4 neighbors must share a subnet.

> **Exam trap.** A named-mode IPv6 address family has no `network` statement to remove. To stop an unwanted IPv6 adjacency with a provider, act under that interface's `af-interface`: `passive-interface` stops the adjacency and keeps advertising the link's prefix, `shutdown` disables the address family on the interface.

<!-- section: neighbor-requirements | objectives: 1.9.2 -->
## Neighbor requirements and common failures

Hellos go to 224.0.0.10 every 5 seconds (60 seconds on NBMA interfaces at T1 speed or slower). The default hold time is three times the hello: 15 seconds, or 180 on slow NBMA links. Each router advertises its own hold time in its hellos, and the neighbor uses that value.

| Must match | Need not match |
| --- | --- |
| AS number | Hello and hold timers |
| K values (`metric weights`) | Instance names, classic or named style |
| Common subnet (IPv4): hellos and all other packets are sourced from the interface's primary address, and a router accepts them only if that source falls in its primary or one of its secondary subnets on the interface | Interface bandwidth and delay |
| Authentication: mode, key string, and the key ID for MD5 | Router IDs (a duplicate only makes external routes from the other router be ignored) |

Other causes: a **passive interface** (no hellos sent or processed, subnet still advertised), an ACL dropping IP protocol 88, and **static neighbors**. Once one `neighbor 10.1.13.2 GigabitEthernet0/0/1` statement exists on an interface, the router stops sending and processing multicast EIGRP there: the peer needs a matching static `neighbor`, and so does any other router on that segment. With the command on one side only, each side ignores the other's hellos.

| Log reason after `is down:` | Meaning |
| --- | --- |
| `holding time expired` | Nothing received within the hold time: link, multicast or ACL problem |
| `retry limit exceeded` | Hellos arrive but a reliable packet was never acknowledged after 16 retransmissions: MTU, unicast path, one-way link |
| `K-value mismatch` | Different `metric weights` (an old peer also logs it on a goodbye message) |
| `Interface Goodbye received` | The peer shut down its process or interface |
| `authentication mode changed` | Authentication added or changed on the interface |

With `eigrp log-neighbor-warnings`, a hello from another subnet is logged as `not on common subnet`. A different AS number logs nothing: `debug eigrp packets hello` shows no hello received for the local AS.

```text
R1# show ip eigrp neighbors
H   Address                 Interface       Hold Uptime   SRTT   RTO  Q  Seq
                                            (sec)         (ms)       Cnt Num
1   10.1.14.2               Gi0/0/2           12 00:01:10    1  5000  1  0
0   10.1.13.2               Gi0/0/1           13 02:15:33    2   200  0  86
```

R4 (10.1.14.2) is listed because its hellos arrive, but its uptime keeps resetting, its queue never empties and no sequence number has been received: R1's initial update is never acknowledged. Check MTU, the unicast path and one-way links; `show ip eigrp neighbors detail` shows the same packet retransmitted. With default timers the Hold column counts down from 15 to about 10; 180 to 120 means slow NBMA defaults.

> **Exam tip.** A neighbor in `show ip eigrp neighbors` is not proof of a working adjacency: Q Cnt must return to 0 and Uptime must keep growing.

<!-- section: authentication | objectives: 1.9.2 -->
## Authentication

Authentication is per interface. A router drops packets with no digest or a wrong one, so the adjacency fails with retries or an expired hold time; `debug eigrp packets` shows `ignored packet from 10.1.13.3, opcode = 1 (missing authentication or key-chain missing)`.

| Method | Classic mode | Named mode |
| --- | --- | --- |
| MD5 with a key chain | `ip authentication mode eigrp 100 md5` and `ip authentication key-chain eigrp 100 NAME` on the interface (`ipv6 ...` forms for IPv6) | `authentication mode md5` and `authentication key-chain NAME` under `af-interface` |
| HMAC-SHA-256 | Not available | `authentication mode hmac-sha-256 {0 \| 7} password` under `af-interface` |
| All interfaces at once | Not available | Under `af-interface default`, overridden per interface |

```text
R1(config)# key chain BRANCH-KEYS
R1(config-keychain)# key 1
R1(config-keychain-key)# key-string Br4nch-K3y
R1(config-keychain-key)# exit
R1(config-keychain)# exit
R1(config)# interface GigabitEthernet0/0/1
R1(config-if)# ip authentication mode eigrp 100 md5
R1(config-if)# ip authentication key-chain eigrp 100 BRANCH-KEYS

R3(config)# router eigrp CAMPUS
R3(config-router)# address-family ipv4 unicast autonomous-system 100
R3(config-router-af)# af-interface GigabitEthernet0/0/0
R3(config-router-af-interface)# authentication mode hmac-sha-256 0 Br4nch-Secret
```

- The key ID travels with the MD5 digest and the receiver uses the key with **that ID**: the same string under key 1 and key 2 fails.
- One digest is sent per packet: the router examines keys from the lowest ID up and **sends the first valid one**. `send-lifetime` and `accept-lifetime` decide validity and depend on the clock, so a router with a wrong time can stop sending or accepting a key.
- Both commands are needed: a key chain without `authentication mode`, or a mode without a key chain, does not authenticate.
- HMAC-SHA-256 mixes the shared secret with the sender's source address, which defeats replays from a spoofed source; the password cannot start with a digit.

> **Exam trap.** HMAC-SHA-256 exists only in named mode. If SHA-256 is required between a classic router and a named router, the classic router must move to named mode (`eigrp upgrade-cli`); otherwise both must use MD5.

<!-- section: stub-routing | objectives: 1.9.4 -->
## Stub routing

A stub router announces its status to its neighbors in a special peer-information packet. They then **never query it**, and it answers any query with "inaccessible". On the hub, the stub status is the last line of each stub neighbor in `show ip eigrp neighbors detail` (`show eigrp address-family ipv4 neighbors detail` in named mode). Stubs bound the query range, the main defense against stuck-in-active routes in hub-and-spoke designs.

| Command on the branch | Advertises |
| --- | --- |
| `eigrp stub` | Connected and summary routes (the default) |
| `eigrp stub connected static` | Connected and static routes; summaries no longer sent |
| `eigrp stub redistributed` | Routes redistributed from other protocols or AS numbers |
| `eigrp stub leak-map NAME` | Routes a stub would suppress, selected by a route map |
| `eigrp stub receive-only` | Nothing; no other keyword allowed |

`connected`, `static`, `summary` and `redistributed` combine freely, and once one is present only the listed types are advertised. A keyword only permits a route type: static routes still need `redistribute static`, and connected subnets outside the `network` statements need `redistribute connected`.

```text
R3(config)# router eigrp 100
R3(config-router)# network 10.3.0.0 0.0.255.255
R3(config-router)# network 10.1.13.0 0.0.0.3
R3(config-router)# eigrp stub connected summary
```

- **Only remote routers are stubs.** A stub should have no EIGRP neighbors other than its distribution routers; on a multiaccess segment, every router except the hub must be a stub.
- **Dual-homed stubs are never transit paths.** Without stub routing, R3 learns core routes from R1 and advertises them to R2, which could then send core traffic through the branch. As a stub, R3 advertises only its own route types. The flip side: if R2 loses its core links, it cannot reach the core through R3. Routes learned from one distribution router are among those the stub suppresses, and a leak map "identifies routes that would have been suppressed": a route map that matches only the default route lets R3 pass that one route while staying a stub.
- **Stub routing does not filter what the branch receives**; the hub still sends everything unless it summarizes.

| Symptom | Cause |
| --- | --- |
| Branch LAN missing on the hub after `eigrp stub static` | Connected routes no longer advertised: use `eigrp stub connected static` |
| Branch static route not advertised with the default `eigrp stub` | Default = connected and summary: add `static` and `redistribute static` |
| Adjacency up, hub learns nothing from the branch | `eigrp stub receive-only` |

> **Exam tip.** "Stop the hub from querying the branches" and "prevent stuck-in-active routes caused by slow branch links" both mean `eigrp stub` on the branches, not timer changes.

<!-- section: key-points -->
## Key points

- Classic `router eigrp 100`; named `router eigrp NAME` + `address-family ... autonomous-system 100`, `af-interface`, `topology base`. The AS number must match, not the name. `eigrp upgrade-cli` converts one way.
- IPv6 EIGRP is separate, needs a 32-bit router ID, peers over link-local addresses; named mode uses no `network` statement, interfaces are controlled under `af-interface`.
- VRF instances: `address-family ipv4 vrf NAME autonomous-system 100` (classic), `address-family ipv4 unicast vrf NAME autonomous-system 100` (named); verify with `vrf`.
- Same AS, K values, common subnet (the peer's primary address in one of the local interface's subnets) and authentication; timers may differ. Hello 5 s, hold 15 s (60/180 on slow NBMA).
- One static `neighbor` disables multicast EIGRP on that interface: configure both ends.
- Q Cnt stuck above 0, Seq 0, resetting uptime: reliable packets unacknowledged.
- MD5: key ID and string must match; lowest valid key ID is sent. HMAC-SHA-256: named mode only.
- `eigrp stub` = connected + summary; stubs are never queried and never transit; `receive-only` stands alone.
