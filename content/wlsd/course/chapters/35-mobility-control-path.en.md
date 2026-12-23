Controllers that share clients must first talk to each other. This conversation is the **control path** of the mobility tunnel. Without it, no controller can announce that a client has moved, and no guest reaches an anchor. A design must therefore say which controllers talk, through which firewall, with which addresses and with which proof of identity. This chapter gives the flow plan, the identity of the peers, the rules of NAT, and the way to read the state of a tunnel. The data path, which carries the traffic of the clients, is in chapter 36.

<!-- section: what-it-carries | objectives: 3.3.2 -->
## What the control path carries

A mobility tunnel between two Catalyst 9800 controllers has two paths, with two ports:

| Path | Port | Content | Encryption |
| --- | --- | --- | --- |
| **Control** | **UDP 16666** | Messages between controllers: a client has roamed, its entry must move or be copied, a guest needs an anchor | DTLS, **always** |
| **Data** | **UDP 16667** | Traffic of the clients that are anchored on the other controller | DTLS, **optional** |

Both paths use the **wireless management interfaces** of the two controllers. The controllers watch each path with keepalive messages, so one can be down while the other is up.

Don't confuse this tunnel with that of the access points:

| | Mobility tunnel | Tunnel of an access point |
| --- | --- | --- |
| Between | Controller and controller | Access point and controller |
| Ports | UDP 16666 and 16667 | UDP 5246 and 5247 |
| If it is blocked | Roaming between controllers and guest anchor fail | The access point doesn't join |

This table answers many questions. If all the access points have joined and the internal clients work, ports 5246 and 5247 are open. A failure that touches only the guests of the DMZ, or only the clients that change controller, points to the mobility tunnel.

> **Exam trap.** "The firewall allows CAPWAP, so mobility works" is false. The mobility tunnel is based on CAPWAP, but it has its own two ports.

<!-- section: flow-plan | objectives: 3.3.2 -->
## The flow plan for the firewall team

Every peer is configured **on both sides**, and each pair of controllers that shares clients needs its tunnel. Count the pairs before you write the request. For `n` controllers that all exchange clients, there are `n x (n - 1) / 2` pairs.

A company has four campus controllers that share a roaming area, and two guest anchors in the DMZ:

```text
Campus group, 4 controllers      4 x 3 / 2 =  6 tunnels   inside the campus
Campus to anchors                4 x 2     =  8 tunnels   through the DMZ firewall
Anchor to anchor                 no client moves between them: 0
Total                                        14 tunnels, 28 peer entries
```

The firewall team needs a rule for the eight tunnels only. A request that works:

| Source | Destination | Port | Direction |
| --- | --- | --- | --- |
| Management addresses of the 4 campus controllers | Management addresses of the 2 anchors | UDP 16666, 16667 | Both |

What the request must **not** contain is just as interesting:

- the subnets of the access points: they don't talk to the anchor;
- the guest VLAN between campus and DMZ: this traffic is inside the tunnel;
- "any to any" between the campus and the DMZ: nothing in the tunnel needs it.

Other flows of the DMZ, such as the portal, DNS or administration, need their own rules. They aren't part of mobility.

A new controller creates new pairs. If a fifth campus controller arrives, it needs four entries for its group and two for the anchors, plus one entry on each of these six peers. If the rule names addresses one by one, it also needs an update. This is a frequent cause of "guests work everywhere except in the new building".

> **Exam trap.** A guest who fails in one building only, while the other buildings use the same anchor, clears the anchor itself. Look at the peer entry and the firewall rule of the controller of this building.

<!-- section: identity | objectives: 3.3.2 -->
## The identity of a peer

The control path starts with a DTLS handshake (version 1.2 on the 9800). Each controller checks that the other is the expected one. The design document must therefore contain, for every controller:

| Information | Why | If it is wrong |
| --- | --- | --- |
| Management IP address | Destination of the tunnel | No answer |
| **Mobility MAC address** | Identity of the peer | The peer is refused: address mismatch |
| **Mobility group name** of this peer | Compared by the other side | The peer is refused: group name mismatch |
| **Certificate hash**, for a virtual controller | Its certificate is self-signed | The DTLS handshake fails |

Three design cases come from this table.

**Different groups.** Two controllers may belong to different groups (chapter 31). But the entry for a peer must carry the name of the group that the **peer** uses. "Different names" is a design. "A wrong name in the entry" is a fault.

**A pair with stateful switchover.** Two physical controllers act as one. If the mobility MAC address isn't set explicitly, it can change with the failover. The peers then see an unknown controller, and the tunnels fail. Set the address by hand on every pair. The clients survive the failover, and so must the tunnels.

**A virtual controller.** The hardware models have a certificate installed at the factory. The Catalyst 9800-CL uses a self-signed one, so its peers need its hash. If the certificate is generated again, the hash must be checked again on all of them.

On every model, the certificate of wireless management must be an **RSA** one. Mobility tunnels don't support ECDSA certificates or trustpoints. If the security team wants to replace this certificate, say so before the work.

The **keepalive** settings must also be the same on both sides. Keep the default values unless there is a reason: a slow or saturated link that loses keepalives is a problem to solve, not to hide.

> **Exam trap.** A tunnel that worked for a year and fails just after a switchover isn't a firewall problem. The rule hasn't changed. The identity of the controller has.

<!-- section: encryption-choice | objectives: 3.3.2 -->
## Which encryption to request

There is no decision to make for the control path: it is always encrypted. The choice concerns the data path, and it belongs to the same peer entry:

| Situation | Data path encryption |
| --- | --- |
| Both controllers in one data center, trusted network | Optional, usually not needed |
| Tunnel across a network that you don't control | **Recommended** by Cisco |
| Requirement: "no client traffic in clear text between sites" | Required, even on a private link |

The setting must be **identical on both sides**. A difference is a common cause of a tunnel that fails, and a classic result of a security change made on one controller only. (For a 9800 with an older AireOS controller, Cisco writes that a mismatch disables the data path.) Plan it as one operation on the two peers, in a maintenance window.

A requirement about "administration messages between controllers" is already met by default. A requirement about "the traffic of visitors" isn't.

<!-- section: nat | objectives: 3.3.2 -->
## When NAT stands between the controllers

An anchor in a DMZ or in a hosting center may be reached through a translated address. The 9800 supports this. The peer entry then holds two addresses: the **private** one, which the controller really has, and the **public** one, which the other side sees.

| Rule | Consequence for the design |
| --- | --- |
| Only static one-to-one NAT | One public address for each controller |
| No port address translation (PAT) | Several controllers can't hide behind one public address |
| Each peer has its own public address | Count the addresses: two anchors, two public addresses |
| Private addresses are unique among the peers | Two sites that both use 10.0.0.5 for their controller are in conflict |
| No translation of IPv6 addresses | Use IPv4, or IPv6 without translation |

NAT at one end or at both ends is supported. Between Catalyst 9800 controllers, Layer 2 and Layer 3 roaming also work through NAT.

A short example. A chain merges with another company. Both have a controller with the address 10.0.0.5, and only one public address is free at the second site, which has two controllers. Two rules are broken: the private addresses aren't unique, and PAT would be necessary. The correction is a new management address for one controller and a second public address. A private link without NAT would remove the second problem, but the duplicate address would still have to change.

> **Exam trap.** "The other site already reaches the internet through its public address" describes PAT for users. It isn't enough for a mobility peer. Ask for a static one-to-one translation.

<!-- section: read-state | objectives: 3.3.2 -->
## Validating the control path

The state of the tunnel is evidence. The controller shows one state for each peer:

```text
WLC-1# show wireless mobility summary
(output shortened)
IP            Public Ip      Group Name    Status
10.10.0.5     N/A            CAMPUS        N/A
10.20.0.5     N/A            CAMPUS        Up
10.30.0.5     N/A            CAMPUS        Control And Data Path Down
192.0.2.10    N/A            DMZ-GUEST     Data Path Down
10.40.0.5     N/A            CAMPUS        Control Path Down
```

The first line is the controller itself. Read the others with this table:

| State | What it says | First suspects |
| --- | --- | --- |
| **Up** | Both paths work | Look elsewhere: WLAN profile, policy profile, VLAN |
| **Control Path Down** | The data path answers, the control path doesn't | UDP 16666 blocked, DTLS handshake refused: certificate, hash |
| **Data Path Down** | The control path answers, the data path doesn't | UDP 16667 blocked, data encryption different on the two sides (chapter 36) |
| **Control And Data Path Down** | Nothing answers | Routing, both ports blocked, peer missing or wrong on the other side: address, MAC, group name |

A successful `ping` between the two management addresses proves the routing only. It says nothing about UDP 16666. A packet capture on both controllers decides: if the messages leave one side and never arrive at the other, the fault is on the path. If they arrive and are refused, the fault is in the identity.

**Validation plan for a new design:**

1. Compare the document with each controller: address, mobility MAC, group name, encryption, hash.
2. Check that **every** peer is Up, seen from **both** sides.
3. Move a test client between two controllers, and connect a guest through each anchor.
4. For a pair with stateful switchover, trigger a failover in a maintenance window, and check the tunnels again.
5. Keep the result as a reference, and monitor the state of the peers.

Step 3 is essential. "Up" proves the tunnel. It doesn't prove that the profiles match.

<!-- section: key-points -->
## Key points

- Control: UDP 16666, always DTLS. Data: UDP 16667, DTLS optional, same setting on both sides. Not the CAPWAP ports of the access points.
- Tunnels join the wireless management interfaces. Count the pairs, and open the two ports in both directions for them only.
- Identity of a peer: address, mobility MAC, its group name, and the hash for a 9800-CL. RSA certificates only.
- Set the mobility MAC by hand on a pair with stateful switchover.
- NAT: static, one-to-one, unique private and public addresses, no PAT.
- Control down, data up: port 16666 or DTLS. Both down: path or identity. A ping proves neither port.
- After "Up", test a real roam and a real guest.
