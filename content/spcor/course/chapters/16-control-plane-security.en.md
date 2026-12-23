A PE router forwards hundreds of gigabits per second without effort, because specialized chips do the work. Its route processor is only a computer. If an attacker floods it, the BGP sessions and the IGP adjacencies suffer. This chapter protects the processor first, then the BGP and LDP sessions that it maintains. Chapter 17 protects the routes themselves.

Situation: PE1 runs IOS XR, PE2 runs IOS XE. Both are in AS 64500, with the loopbacks 10.0.0.1 and 10.0.0.2. PE1 has the customer AS 64496 behind it, at 192.0.2.2.

<!-- section: punted-packets | objectives: 1.5.1 -->
## The packets that reach the processor

Most packets only cross the router. Some are for the router itself: a routing protocol message, an SSH session, a ping to its loopback. They are sent to the processor: the usual word is **punted**.

The two mechanisms of this section are placed on the way to the processor:

| | **LPTS** (local packet transport services) | **CoPP** (control plane policing) |
| --- | --- | --- |
| System | IOS XR | IOS XE |
| Active without configuration | **Yes** | No: you write the policy |
| Classes | Built by the system from the configuration and the open sessions | Written by you: access lists, class maps |
| Configuration | The rates of the policers, if needed | Class map, policy map, `control-plane` |
| Where the excess is dropped | On the line card that receives the packet | In the policy attached to the control plane |

> **Exam trap.** "LPTS can't be configured" is false. It works without configuration, and you can change its rates. CoPP is the opposite: without your policy, it does nothing.

<!-- section: lpts | objectives: 1.5.1 -->
## LPTS on IOS XR

LPTS keeps a table of the packets that the router expects for itself. Each entry says which flow is concerned, and which processor or line card must receive it.

Each **flow type** has its own policer. BGP alone has three:

| Flow type | Packets | Interest |
| --- | --- | --- |
| BGP-known | From an established session | An attack on the other two doesn't consume its rate |
| BGP-cfg-peer | From a configured neighbor while the session opens | A neighbor can come up during an attack |
| BGP-default | From a source that isn't configured, or only just | The place where a flood from strangers ends |

LDP, OSPF and SSH are divided in a similar way. The verification command shows one line per flow type. Extract, some columns removed:

```text
RP/0/RP0/CPU0:PE1#show lpts pifib hardware police location 0/2/CPU0
FlowType               Cur. Rate  Def. Rate  Accepted   Dropped
---------------------- ---------- ---------- ---------- ----------
BGP-known              2500       2500       48210      0
BGP-cfg-peer           2000       2000       12         0
BGP-default            2500       2500       91744      6120533
```

Read it: somebody sends BGP packets from unknown addresses. LPTS drops the excess, and the established sessions lose nothing. The default rates depend on the platform, so compare the current rate with the default rate of the same line.

To reduce the noise further, lower one rate. Without `location`, the change applies to all the nodes:

```text
lpts pifib hardware police
 flow bgp default rate 500
!
```

With `lpts pifib hardware police location 0/2/CPU0`, it applies to one line card only. If drops increase on BGP-known, the problem is different: legitimate traffic exceeds the policer.

<!-- section: copp | objectives: 1.5.1 -->
## CoPP on IOS XE

CoPP is a QoS policy attached to the control plane. PE2 must protect its BGP sessions, limit SSH and limit the rest:

```text
ip access-list extended CP-ROUTING
 permit tcp host 10.0.0.1 any eq bgp
 permit tcp host 10.0.0.1 eq bgp any
ip access-list extended CP-SSH
 permit tcp 10.255.0.0 0.0.0.255 any eq 22
!
class-map match-all ROUTING
 match access-group name CP-ROUTING
class-map match-all SSH
 match access-group name CP-SSH
!
policy-map CONTROL-IN
 class ROUTING
  police rate 5000 pps
   conform-action transmit
   exceed-action transmit
 class SSH
  police rate 200 pps
   conform-action transmit
   exceed-action drop
 class class-default
  police rate 500 pps
   conform-action transmit
   exceed-action drop
!
control-plane
 service-policy input CONTROL-IN
```

Four rules explain most of the faults:

- In these access lists, `permit` means "belongs to this class", not "is allowed". A `deny` line sends the packet to the next class, and doesn't drop it.
- The classes are read in order, and `class-default` takes the rest. LDP, OSPF and ICMP aren't in a class above, so they share 500 packets per second here. A forgotten protocol fails during an attack, not on the day of the change.
- The BGP access list needs both directions of the port: the neighbor can be the client or the server of the TCP session.
- For the routing class, the first version transmits the excess too: you count before you drop.

`show policy-map control-plane` gives for each class the packets that conform and those that exceed:

```text
 Class-map: class-default (match-any)
   police:
     conformed 731022 packets, 58481760 bytes; action:transmit
     exceeded 94210 packets, 7536800 bytes; action:drop
```

If the LDP sessions of PE2 fall while this counter rises, LDP is a victim of `class-default`: add a class for it.

With `service-policy output`, a policy limits what the control plane **sends**, for example ICMP messages.

<!-- section: ttl-security | objectives: 1.5.2 -->
## TTL security for eBGP

A TTL starts at 255 at most and loses one at each router. So a packet that arrives with 255 was sent by a direct neighbor: nobody can forge this from far away. This is **GTSM** (generalized TTL security mechanism, RFC 5082). A distant attacker can still send packets to TCP port 179, but the router drops them before BGP reads them.

| | IOS XR | IOS XE |
| --- | --- | --- |
| Command, under BGP | `ttl-security` for the neighbor | `neighbor 192.0.2.6 ttl-security hops 1` |
| Lowest TTL accepted | 255 from a direct neighbor | 255 minus the number of hops |

On IOS XE, `hops 1` accepts 254 and more, and `hops 3` accepts 252 and more. The command replaces `ebgp-multihop`: IOS XE doesn't accept both for the same neighbor.

**Configure both sides.** Ordinary eBGP sends TTL 1, and RFC 5082 asks a router that uses the mechanism to send 255. Cisco's IOS XE guide describes only the check of the packets that arrive and recommends the command on both routers. Suppose that PE1 has `ttl-security` and the customer doesn't. PE1 receives TTL 1 and drops the packets without a message. The ping works, the AS numbers are correct, and the session never establishes.

On IOS XE, `show ip bgp neighbors` confirms the setting with a line such as `External BGP neighbor may be up to 2 hops away` for `hops 2`.

> **Exam trap.** TTL security proves the distance, not the identity. It stops neither an attacker on the same link nor a wrong route.

<!-- section: bgp-authentication | objectives: 1.5.2 -->
## Authentication of BGP

Each TCP segment can carry a code calculated with a shared secret. A segment with a wrong code is discarded, even if its addresses, ports and sequence numbers are right.

| | TCP MD5 | TCP-AO (RFC 5925) |
| --- | --- | --- |
| State | Old, still widespread | Its replacement |
| Algorithm | MD5 only | Several, chosen in the key |
| Change of key | Difficult without cutting the session | Planned, with a key chain |

The two ends must use the same method. A **key chain** contains several keys, each with a period of validity. On PE1:

```text
key chain CUST-A
 key 1
  accept-lifetime 00:00:00 january 1 2027 00:00:00 july 2 2027
  send-lifetime 00:00:00 january 1 2027 00:00:00 july 2 2027
  cryptographic-algorithm HMAC-SHA1-96
 !
 key 2
  accept-lifetime 00:00:00 july 1 2027 infinite
  send-lifetime 00:00:00 july 1 2027 infinite
  cryptographic-algorithm HMAC-SHA1-96
 !
!
router bgp 64500
 neighbor 192.0.2.2
  remote-as 64496
  keychain CUST-A
  ttl-security
```

The `key-string` lines, which hold the secrets, aren't shown. On 1 July, both keys are valid during one day: the two routers can change without losing the session. The `keychain` command is the IOS XR form without TCP-AO options; for TCP-AO, a `tcp ao` block gives each key a send ID and a receive ID, and the neighbor uses `ao`. The send ID of one router is the receive ID of the other.

IOS XR rejects a key without a lifetime. `accept-tolerance` accepts a key for some seconds before and after its period.

Three checks for a session that fails after a key change: the **clocks** (use NTP), the overlap of the periods, and `show key chain` on both sides, where IOS XR marks the current period with `[Valid now]`.

<!-- section: ldp-authentication | objectives: 1.5.4 -->
## Authentication of LDP

LDP distributes the labels of the core (chapter 31). It finds its neighbors with UDP hello messages, then opens a **TCP session on port 646**. The TCP session is protected with an MD5 code.

| | IOS XR, under `mpls ldp` | IOS XE |
| --- | --- | --- |
| One neighbor | `neighbor 10.0.0.2:0 password`, then the secret | `mpls ldp neighbor 10.0.0.1 password`, then the secret |
| A group, with a key chain | | `mpls ldp password option 1 for 10 key-chain LDP-KEYS` |
| Refuse a neighbor without a password | | `mpls ldp password required for 10`; its hellos are ignored |

The neighbor is named by its **LDP router ID**, not by the address of the link. On IOS XE, 10 is an access list that permits the router IDs concerned. IOS XE looks for the password in this order: the one of the neighbor, the options by ascending number, then `mpls ldp password fallback`.

The log of IOS XE separates two faults:

| Start of the message | Meaning |
| --- | --- |
| `%TCP-6-BADAUTH: No MD5 digest from` … | The router named after "from" sends no code: it has no password |
| `%TCP-6-BADAUTH: Invalid MD5 digest from` … | It sends a code, but the two secrets differ |

> **Exam trap.** The password protects the TCP session, not the UDP hellos. With two different secrets, the discovery looks healthy, but the session never comes up.

<!-- section: ldp-label-filters | objectives: 1.5.4 -->
## Label allocation and label filters

By default, LDP creates a label for every prefix that isn't a BGP route, announces it to all neighbors and accepts everything. A VPN core needs labels only for the loopbacks of the PEs. Three controls act at three moments:

| Control | Question | IOS XR, in `address-family ipv4` of LDP | IOS XE |
| --- | --- | --- | --- |
| **Allocation** | Do I create a local label? | `label local allocate for PE-LOOPBACKS` | `allocate global prefix-list` or `allocate global host-routes`, under `mpls ldp label` |
| **Advertisement** (outbound) | Do I announce it, and to whom? | `label local advertise to 10.0.0.2:0 for PE-LOOPBACKS` | `mpls ldp advertise-labels` |
| **Acceptance** (inbound) | Do I keep what a neighbor announces? | `label remote accept from 10.0.0.2:0 for PE-LOOPBACKS` | `mpls ldp neighbor 10.0.0.1 labels accept 10` |

On IOS XR, `PE-LOOPBACKS` is an access list. The allocation filter of IOS XE accepts only a prefix list, and a list that isn't defined lets every prefix through. Allocation filtering saves the most: a label that doesn't exist uses no memory and is announced to nobody. The outbound filter hides an existing label from some neighbors. The inbound filter protects you from what others send. If you widen it on IOS XR, reset the session with `clear mpls ldp neighbor` to receive the labels refused before. If both sides can filter, Cisco recommends the outbound filter.

**The fault to recognize.** A new PE, 10.0.0.9, is added. Its loopback answers to ping from PE1, but no VPN packet arrives. On a P router in the middle, `show mpls ldp bindings 10.0.0.9/32` shows `No local binding`. The IGP knows the route, so the ping passes as an IP packet. The P router has no local label for this prefix: the access list of the allocation doesn't contain the new loopback. The label path of the VPN is cut here.

<!-- section: key-points -->
## Key points

- LPTS (IOS XR) works by itself, and its rates can be changed; CoPP (IOS XE) exists only when you configure it.
- LPTS separates established, configured and unknown BGP sources, so a flood from strangers doesn't touch open sessions.
- In a CoPP access list, `permit` classifies. What you forget goes to `class-default`.
- TTL security accepts 255 from a direct neighbor on IOS XR, 255 minus the hops or more on IOS XE; configure both ends.
- TCP-AO replaces MD5; a key chain changes keys without a cut if the periods overlap and the clocks agree.
- LDP authentication protects the TCP session on port 646, by LDP router ID.
- Allocation creates the label, advertisement shows it, acceptance keeps it. A PE loopback without a label breaks the VPN, not the ping.
