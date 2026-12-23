Two controllers can be mobility peers, exchange messages all day, and still fail to carry a single client packet. The control path and the data path of a mobility tunnel are separate, and each can be down alone. Chapter 35 covers the control path, the ports to open, DTLS and NAT. This chapter covers the other half: which client traffic uses the tunnel, how much load it adds, what a tunnel that is half up means, and how to prove that the data path works before the users do. It covers objective 3.3.1.

<!-- section: who-uses-the-tunnel | objectives: 3.3.1 -->
## Which traffic crosses the data path

The tunnel between two Catalyst 9800 controllers is a CAPWAP tunnel with two parts:

| Part | Port | Carries |
| --- | --- | --- |
| Control path | UDP 16666 | Messages between the controllers, always encrypted with DTLS |
| **Data path** | UDP 16667 | Traffic of the clients that are anchored on the other controller |

Before you size or test the data path, find out who uses it:

| Situation | Does client traffic cross the tunnel? |
| --- | --- |
| Roam between two access points of one controller | No. There is no second controller |
| Layer 2 roam between controllers, same client VLAN | No. The client entry moves, and traffic leaves at the new controller |
| **Layer 3 roam** between controllers, different client VLANs | **Yes.** The client keeps its address, and its traffic goes from the foreign controller to the anchor |
| **Guest WLAN with an anchor controller** | **Yes**, for every client, from its first connection |
| FlexConnect local switching | No. The traffic leaves at the switch of the access point. Seamless roaming between controllers isn't supported for such a WLAN |

On the 9800, the **VLAN** decides between the two kinds of roam, not the subnet. The VLAN plan of chapter 33 therefore decides whether the data path is busy or almost empty.

For an anchored client, the path is longer than it looks:

```text
Client -> access point -> foreign controller -> anchor controller -> client VLAN
              CAPWAP          mobility tunnel (UDP 16667)      exit to the network
```

Everything that the client sends takes this path, not only its web pages. The foreign controller also forwards the **DHCP** requests of an anchored WLAN to the anchor. This gives a useful clue. A guest who is accepted on the WLAN and never gets an address may have a data path problem, not a DHCP problem.

> **Exam trap.** "All clients of a mobility group are tunneled" is false. Tunneling is the result of a Layer 3 roam or of an anchor that the administrator chose.

<!-- section: load | objectives: 3.3.1 -->
## The load that the tunnel adds

An anchored client uses **both** controllers. Its traffic enters the foreign controller from the access point and leaves toward the anchor. Then it enters the anchor and leaves toward the client VLAN.

Size three things: the link between the sites, the uplinks of the two controllers, and the throughput of each controller.

**Worked case.** A company has two buildings with a controller each. The client VLANs differ. The link between the buildings runs at 1 Gb/s.

```text
Clients on WLC-2 at the busy hour             1,200
Share that arrived by a Layer 3 roam          30 %
Average traffic of a client at that hour      1.5 Mb/s, both directions together
Other traffic on the link between buildings   600 Mb/s
```

- Anchored clients: 1,200 × 0.30 = 360.
- Traffic in the tunnel: 360 × 1.5 = 540 Mb/s, plus the headers of the tunnel.
- Total for the link: 600 + 540 = 1,140 Mb/s.

This sum mixes both directions, and the link carries 1 Gb/s in each. The missing information is the **share of each direction**. If 85 % goes toward WLC-2, the link carries 1,140 × 0.85 = 969 Mb/s that way, before the headers. That is no design for a network with voice.

What can the designer change?

| Choice | Effect on the data path |
| --- | --- |
| Same client VLAN on both controllers | Layer 2 roams, no tunneled traffic. Costs a larger Layer 2 domain between the buildings |
| All access points of a roaming area on one controller | No roam between controllers in that area |
| A faster link | The tunnel remains, with enough room |
| More access points | None: the number of anchored clients doesn't fall |

Cisco advises keeping all the access points of one RF space on a single controller. Neighbors spread over several controllers still work, but cause more roams between controllers.

> **Exam trap.** The tunnel is encrypted on its control path only, unless you ask for more. **Data link encryption** is optional and off by default. Cisco recommends it when the tunnel crosses a network that you don't trust.

<!-- section: half-up | objectives: 3.3.1 -->
## A tunnel that is half up

The controller reports one of four states for each peer:

| State | Control path | Data path | What it means for the design |
| --- | --- | --- | --- |
| `Up` | Works | Works | The only correct state |
| `Control Path Down` | Fails | Works | The controllers can't exchange the messages of a roam |
| `Data Path Down` | Works | **Fails** | The controllers know each other, but client traffic has no tunnel |
| `Control And Data Path Down` | Fails | Fails | No route, both ports blocked, or a peer that is wrong or absent |

`Data Path Down` is the most deceptive state. The peer is configured, the names and the MAC addresses are right, and messages pass. Clients that need no tunnel work normally. Only guests, or users who walk to the other building, complain.

The usual causes, in the order in which a designer can exclude them:

| Cause | Why it is a suspect | How to confirm |
| --- | --- | --- |
| A firewall allows UDP 16666 but not 16667 | The two paths use different ports | Read the rule in **both** directions |
| Data link encryption on one side only | The setting must be identical at both ends. A mismatch is a common cause of failure (chapter 35) | Compare the setting of the peer on the two controllers |
| Address translation that isn't one to one | Only static one-to-one NAT is supported, not port translation (chapter 35) | Look at the translation of both ports |

What **doesn't** explain it? A route that is missing for both paths, or a lack of radio coverage, which never changes the state of a tunnel.

> **Exam trap.** A successful ping between two controllers proves that IP works. It says nothing about UDP 16666 or 16667.

**Low PMTU.** The summary also shows a **PMTU**, the largest packet that the tunnel carries in one piece. The maximum is 1385 bytes. Larger packets are fragmented, and some websites can fail if the fragments arrive late or out of order. If the PMTU drops to a low value such as 576, clients lose performance. The usual cause is path MTU keepalives that are missed between the two peers, so find where they are lost.

<!-- section: validation | objectives: 3.3.1 -->
## Validating the data path

Does the traffic of a real anchored client arrive, in both directions, at full size? No single test answers it.

| Test | What it proves | What it doesn't prove |
| --- | --- | --- |
| Ping between the management addresses | Routing | Ports, encryption, client traffic |
| State `Up` on **both** controllers | Both paths answer from each side | That a client can use them |
| Counters of data keepalives, sent and received | The data path itself answers over time | Full-size packets |
| Test client that roams between two VLANs | The address is kept, the role is right | Load at the busy hour |
| Large file transfer after the roam | Full-size packets pass, both ways | Behavior after a controller failure |
| Same test after a forced switchover, if a controller is an SSO pair | The tunnel comes back | |

These tests belong in the acceptance plan of the project, with the two VLANs and the expected role of each controller.

`show wireless mobility summary` gives the states, and `show wireless stats mobility messages` counts the data keepalives separately from the control keepalives. A counter of data requests that rises without responses points to the data path.

For the client test, three results together prove the design:

1. **The address doesn't change** after the walk.
2. The new controller shows the client with the role **Foreign**, and the first one with the role **Anchor**. If the role is Local, the roam was a Layer 2 roam and the tunnel wasn't tested at all.
3. **Traffic passes both ways**, also with large packets.

**The case of an SSO pair.** Its mobility MAC address must be set explicitly. Otherwise, the address changes at the switchover, and the tunnels to all peers go down at the moment when the network needs them most. The error is invisible until the first failover, so test one (chapter 42).

> **Exam tip.** When a question shows a validation plan, look for the test that was done with a client that never changed VLAN. It proves the radio design and the keys, not the data path.

<!-- section: review-case | objectives: 3.3.1 -->
## Worked case: a site accepted too early

A distribution company opens a warehouse next to its offices. Each site has a 9800, and a firewall separates them. The requirements:

- scanners and laptops keep their session when their users walk from the offices to the warehouse;
- client VLANs stay different, by decision of the security team;
- traffic between the sites is encrypted.

The project is accepted after three tests: a ping between the controllers, 40 laptops connected in each site, and a voice call while walking inside the offices. On the first day, users who walk to the warehouse stay connected to Wi-Fi, and their applications stop. The engineer reads this on the controller of the offices (columns shortened):

```text
WLC-1# show wireless mobility summary
IP            Public Ip     Group Name   Status
------------------------------------------------------
10.10.0.5     N/A           LOGISTICS    N/A
10.20.0.5     10.20.0.5     LOGISTICS    Data Path Down
```

**Reading.** The first line is the controller itself, so `N/A` is normal. The second is the peer. The control path is up, so the controllers reach each other. Client traffic can't cross.

**Why did the tests miss it?** The ping tested IP only. The laptops connected locally in each site. The call stayed on one controller. None of the three crossed the tunnel.

**Which facts are missing to finish?** The rule of the firewall for UDP 16667 in both directions, and the data link encryption setting on each controller. Because of the encryption requirement, someone may have enabled it on one side only.

**Which proposals break a requirement?**

| Proposal | Verdict |
| --- | --- |
| Put both sites in one client VLAN | Removes the need for the tunnel, but breaks the decision of the security team |
| Turn off data link encryption on both sides | Settles a mismatch, but client traffic between the sites is no longer encrypted |
| Raise the power of the access points near the door | The signal isn't the problem |
| Allow UDP 16667 in both directions, set encryption identically on both controllers, then repeat the walk with a file transfer | **Meets all the requirements** and proves it |

> **Exam trap.** "The clients stay associated, so mobility works" is wrong. The association needs only the access point and the foreign controller. The applications need the path to the anchor.

<!-- section: key-points -->
## Key points

- The data path (UDP 16667) carries the traffic of clients after a Layer 3 roam and of guests with an anchor. Layer 2 roams and local switching don't use it.
- An anchored client loads two controllers and the link between them. Reduce the load with the VLAN plan or by keeping a roaming area on one controller.
- `Data Path Down` means that the control path works. Think of a blocked UDP 16667, or data link encryption that differs.
- Encryption of the data path is off by default, optional, and identical on both sides.
- A ping proves IP. `Up` on both sides proves the tunnel. A client that changes VLAN, keeps its address and moves large packets proves the design.
- A PMTU far below 1385 usually means missed path MTU keepalives. Set the mobility MAC address of an SSO pair.
