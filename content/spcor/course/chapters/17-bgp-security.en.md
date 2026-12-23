Chapter 16 protected the BGP sessions. The routes that travel on them are another subject. A session can be authenticated and carry a route that harms you. This chapter answers three questions. Which of your own prefixes should never be visible outside? How can a router verify the AS path that a neighbor announces? And how can BGP itself carry a filter that stops an attack?

Situation: the provider is AS 64500. PE1 and P1 run IOS XR, PE2 runs IOS XE. The core uses 10.0.0.0/8, and the provider's public block is 198.51.100.0/24. AS 64496 is a customer, with 203.0.113.0/24. AS 64511 is a transit provider.

<!-- section: which-threat | objectives: 1.5.3, 1.5.5, 1.5.6 -->
## Four tools, four questions

| Threat | Tool | Question answered |
| --- | --- | --- |
| An outsider aims at your routers and core links | Keep infrastructure prefixes out of BGP | Can the attacker reach this address? |
| A network announces a prefix that isn't its own | Origin validation (RFC 6811) | May this AS originate this prefix? |
| A network announces a false AS path | **BGPsec** (RFC 8205) | Did each AS of the path really pass the route on? |
| A flood toward a customer | **BGP FlowSpec** (RFC 8955) | Which packets must be dropped or limited, everywhere at once? |

The first and the last are configured on Cisco routers. Origin validation is described only to separate it from BGPsec, which is taught here as a principle.

<!-- section: infrastructure-prefixes | objectives: 1.5.3 -->
## BGP prefix suppression: hide the infrastructure

The exam topic says "BGP prefix suppression". No Cisco router feature has exactly this name. This course reads it as a goal: **the prefixes of the infrastructure don't appear in BGP, and even less at the neighbors**. A question should say what it is looking for.

Sort the prefixes of a provider:

| Prefix | Needed by | Place |
| --- | --- | --- |
| Loopbacks of the PEs | The other PEs, as BGP next hop | IGP only |
| Links between core routers | Nobody, except for a traceroute or a test | IGP, or suppressed there too |
| Links toward customers and transit | The border router | Not in the IGP if possible, not announced |
| Public block for services and customers | The whole Internet | BGP, as an aggregate |

Two gains follow. First, **security**: an address without a route on the Internet is hard to attack from the Internet. Second, **stability**: a core link that goes down changes nothing in the tables of the neighbors.

**Four actions on the BGP side.**

1. **Originate with precision.** Announce the public block with a `network` statement or an aggregate. A redistribution of connected or IGP routes into BGP takes the links of the core with it.
2. **Set the next hop to yourself.** With `next-hop-self` toward iBGP, the border router replaces the external next hop with its loopback. The other routers then don't need the prefix of the external link.
3. **Filter on output.** The policy toward each eBGP neighbor lists what may leave. What isn't in the list stays inside.
4. **Filter on input.** RFC 7454 recommends that you refuse your own prefixes from a peer. Otherwise, a false route could attract internal traffic. Refuse the more specific ones too: `198.51.100.0/24 le 32` in a prefix set, because an entry without `le` matches one length only. Take care with multihomed customers, whose routes you may need by another path.

An output filter on IOS XR for the rule "only the public blocks, never the core":

```text
prefix-set PUBLIC
  198.51.100.0/24,
  203.0.113.0/24
end-set
!
route-policy TO-TRANSIT
  if destination in PUBLIC then
    pass
  endif
end-policy
!
router bgp 64500
 neighbor 192.0.2.9
  remote-as 64511
  address-family ipv4 unicast
   route-policy TO-TRANSIT out
```

A route that matches nothing is dropped at the end of the policy: no line is needed for 10.0.0.0/8. Chapter 26 explains the language. The extract shows only the output policy; IOS XR also needs an input one to receive routes.

**In the IGP, a feature does have this name.** OSPF **prefix suppression** stops the advertisement of the prefixes of the links between routers. The adjacency and the traffic through the link don't change. IS-IS has an equivalent on IOS XR, the interface state `suppressed`. The OSPF form, on one core link of an IOS XR router:

```text
router ospf CORE
 area 0
  interface GigabitEthernet0/0/0/1
   network point-to-point
   prefix-suppression
```

| Command | System | Verification |
| --- | --- | --- |
| `prefix-suppression` for the process, an area or an interface | IOS XR | `show ospf interface`: `Primary addresses not advertised` |
| `prefix-suppression` in the process, or a command on the interface | IOS XE | `show ospfv3 interface` for OSPFv3 |

On IOS XE, the command of the OSPFv3 process leaves the prefixes of loopbacks and passive interfaces visible. That is what you want: the BGP next hops must stay reachable.

> **Exam trap.** Don't confuse this with `summary-only`, which suppresses the more specific routes of an aggregate (chapter 28). There, the routes belong to customers or services and are replaced by a larger one. Here, the infrastructure isn't announced at all.

**A frequent fault.** The engineer hides everything, including the loopback of PE2, and the customers' routes disappear on PE1. A BGP route is usable only if its next hop is reachable. Loopbacks leave BGP, never the IGP.

<!-- section: bgpsec | objectives: 1.5.5 -->
## BGPsec: a signature for each AS

In ordinary BGP, the AS path is a list that anybody can write. **Origin validation** compares only the last AS of the path, the origin, with an authorization of the RPKI (resource public key infrastructure). An attacker can write the correct origin at the end of a false path, and the check succeeds.

**BGPsec** verifies the path itself. Each AS adds its number and a **digital signature** with its private key. The signature covers the AS **to which** the route is sent. So a third network can't take the message and pretend that it received it.

```text
 AS 64496  -------->  AS 64500  -------->  AS 64511
 signs "to 64500"     signs "to 64511"     verifies both signatures
```

| | Origin validation | BGPsec |
| --- | --- | --- |
| Verifies | Prefix and origin AS | Each step of the AS path |
| Data in the RPKI | Route origin authorizations (ROA) | Certificates of the routers, with their public keys |
| Change in the BGP message | None: the router compares with a list | The attribute `BGPsec_PATH` **replaces** `AS_PATH` |
| Neighbor must take part | No | Yes: a capability is negotiated when the session opens |
| Results | Valid, invalid, not found | Valid, not valid |

Five facts of RFC 8205 decide the questions:

- BGPsec **completes** origin validation. The signature of the path doesn't say that the first AS owns the prefix. The two together give the complete guarantee.
- Support is negotiated for each direction and each address family. Without agreement, the session carries ordinary messages.
- The islands must touch. If one AS on the way doesn't support BGPsec, the message is converted into an ordinary one before it, and the protection ends there.
- A router needs a private key to sign toward an eBGP neighbor. It needs none to verify.
- The effect of the state "not valid" on the choice of the route is a local policy.

BGPsec has limits. It proves that each AS wanted to pass the route on, not that it had the right to under its contracts. A customer that announces the routes of one provider to another (a route leak) can produce valid signatures. And BGPsec neither encrypts anything nor protects the packets of the users.

> **Exam trap.** RPKI, origin validation and BGPsec aren't synonyms. The RPKI is the source of the proofs. Origin validation reads the first link of the chain, BGPsec reads the whole chain. Neither one is session authentication: TCP-AO (chapter 16) protects the transport between two neighbors.

<!-- section: flowspec-rule | objectives: 1.5.6 -->
## FlowSpec: a filter carried by BGP

The customer's server, 203.0.113.80, receives a flood of UDP packets from port 123. An access list on each border router would work, but it takes time. **FlowSpec** sends the filter as a BGP route: one router announces it, and all the border routers apply it.

A rule has two parts:

| Part | Place in BGP | Contents |
| --- | --- | --- |
| **Match** | The route itself (NLRI) | Destination, source, protocol, ports, ICMP type, TCP flags, length, DSCP, fragment |
| **Action** | Extended communities | Limit the rate (0 = drop everything), redirect to a VRF or a next hop, change the DSCP |

The conditions add up: a packet must satisfy all of them. A rule without an action lets the packet pass normally. Compared with a blackhole route (chapter 19), which sacrifices every packet toward the server, FlowSpec removes only the attack.

| Role | Does | Systems |
| --- | --- | --- |
| **Controller** | Creates and announces the rules | IOS XR, or an external tool |
| **Client** | Receives the rules and applies them to incoming packets | IOS XR and IOS XE |

> **Exam trap.** IOS XE is a client only. A design with an IOS XE router as the origin of the rules doesn't work.

<!-- section: flowspec-configuration | objectives: 1.5.6 -->
## Configure and verify FlowSpec

The controller, here P1 with the loopback 10.0.0.5, describes the rule with a class map and a policy map of type `pbr` (protocol 17 is UDP):

```text
class-map type traffic match-all NTP-FLOOD
 match destination-address ipv4 203.0.113.80/32
 match protocol 17
 match source-port 123
 end-class-map
!
policy-map type pbr STOP-FLOOD
 class type traffic NTP-FLOOD
  drop
 !
 end-policy-map
!
flowspec
 address-family ipv4
  service-policy type pbr STOP-FLOOD
```

Each client needs the FlowSpec address family with the neighbor. `local-install interface-all` then installs the rules on all the interfaces; Cisco's IOS XR guide marks this command as optional. On PE1 (IOS XR), then on PE2 (IOS XE):

```text
router bgp 64500
 address-family ipv4 flowspec
 !
 neighbor 10.0.0.5
  remote-as 64500
  update-source Loopback0
  address-family ipv4 flowspec
!
flowspec
 address-family ipv4
  local-install interface-all
```

```text
router bgp 64500
 neighbor 10.0.0.5 remote-as 64500
 neighbor 10.0.0.5 update-source Loopback0
 address-family ipv4 flowspec
  neighbor 10.0.0.5 activate
!
flowspec
 address-family ipv4
  local-install interface-all
```

**Validation.** By default, a client doesn't believe every rule. A rule received from outside must contain a destination prefix, its sender must also be the one that announces the best route to this destination, and no more specific route may come from another AS. So a customer can ask you to filter its own traffic, not the traffic of another. The check is repeated when the unicast routes change (RFC 8955). A rule created inside the AS, with an empty AS path, is accepted for any destination (RFC 9117): this is the case of P1.

Verify in the order of the rule's journey:

| Question | Command on IOS XR |
| --- | --- |
| Did the rule arrive, and with which action? | `show bgp ipv4 flowspec` |
| Do packets match it? | `show flowspec ipv4 detail`: matched, transmitted, dropped |

| Evidence | Conclusion |
| --- | --- |
| Unicast routes arrive from 10.0.0.5, no rule does | The FlowSpec address family is missing on one side |
| The rule is in BGP, no interface applies it (IOS XE) | `local-install` is missing |
| The rule is applied, the matched counter stays at 0 | The conditions are wrong, or the flood enters elsewhere |
| Matched increases, dropped doesn't | The action isn't a drop |

On IOS XR, `ipv4 flowspec disable` exempts one interface.

<!-- section: key-points -->
## Key points

- Infrastructure prefixes stay in the IGP; BGP announces public blocks. "BGP prefix suppression" is a goal, not a Cisco command.
- `next-hop-self`, precise origination and output policies hide the links; the loopbacks must stay reachable in the IGP.
- OSPF prefix suppression hides the prefixes of links and keeps the adjacencies.
- Origin validation checks who announces; BGPsec signs each step of the path, and both use the RPKI.
- BGPsec needs a chain of participating ASes; an AS without it ends the protection.
- FlowSpec: match in the NLRI, action in the extended communities, rate 0 = drop.
- IOS XR can be controller or client, IOS XE only client.
