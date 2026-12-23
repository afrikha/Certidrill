A distributed attack fills a customer's link. Access lists would stop it, but someone must write them on every edge router, then remove them. BGP Flow Specification (FlowSpec, objective 1.5.j) sends the filtering rule itself in BGP: one router announces it, and the edge routers apply it. This chapter covers the rule, its actions, the check that decides whether to trust it, the configuration and the faults.

Situation used below: provider AS 64500, customer AS 64497 with 203.0.113.0/24. The web server 203.0.113.10 receives a flood of UDP packets from source port 53. C1 (10.0.0.9) is the FlowSpec controller, R1 (IOS XR) and R2 (IOS XE) are edge routers, all in iBGP.

<!-- section: why-flowspec | objectives: 1.5.10 -->
## From blackhole routes to rules

| Method | What is dropped | Limit |
| --- | --- | --- |
| Access list on each edge router | Exactly the attack | Manual work on every router |
| Blackhole route sent in BGP | **Everything** toward the server | The attack stops, and so does the service |
| FlowSpec | Only the packets that match the rule | Routers must support the address family and have room for the rules |

FlowSpec doesn't change the routing table. The unicast route to 203.0.113.0/24 stays the same; the rule acts only on the packets that match.

It is defined by RFC 8955 for IPv4 and RFC 8956 for IPv6, which replace RFC 5575. The Cisco guides may still cite the old number.

| Item | Value |
| --- | --- |
| Address family | AFI 1 (IPv4) or 2 (IPv6), **SAFI 133**; SAFI 134 for the rules of a VPN |
| NLRI | The match conditions (which packets) |
| Extended communities | The actions (what to do with them) |
| Next hop | Not used: its length is 0 in the update |

> **Exam trap.** The match is in the NLRI, the action in the extended communities. A rule that arrives without its communities has no action left: the default action is to **accept** the packet. If a rule is present but drops nothing, check the communities.

<!-- section: match-and-actions | objectives: 1.5.10 -->
## Match conditions and actions

A rule contains one or more components. A packet must satisfy **all** of them (logical AND). Inside one component, several values or ranges can be listed: any of them is enough.

| Type | Component | Type | Component |
| --- | --- | --- | --- |
| 1 | Destination prefix | 7 | ICMP type |
| 2 | Source prefix | 8 | ICMP code |
| 3 | IP protocol | 9 | TCP flags |
| 4 | Port: source **or** destination | 10 | Packet length |
| 5 | Destination port | 11 | DSCP |
| 6 | Source port | 12 | Fragment |

Port components match only TCP and UDP, and never a fragment other than the first one: such a fragment has no transport header. To stop a flood that uses large fragmented packets, add a second rule with the fragment component.

| Action | Effect | On IOS XR (policy map) |
| --- | --- | --- |
| Traffic rate | Limits the flow. **Rate 0 = drop** | `police rate`, `drop` |
| Traffic action | Sampling, or continue with the following rules (terminal bit) | `sample-log` |
| Redirect to VRF | Sends the flow to the VRF that imports a route target, for example toward a scrubbing center | `redirect` with a route target |
| Marking | Changes the DSCP | `set dscp` |
| Redirect to IP | Sends the flow to a next hop (RFC 10085) | `redirect ... nexthop` |

**Several rules for one packet.** The order doesn't depend on arrival time, so every router uses the same one. RFC 8955 compares the components from the lowest type: a rule that has a lower type comes first; between two prefixes, the more specific one comes first.

| Rule | Components | Order |
| --- | --- | --- |
| A | Destination 203.0.113.10/32 | 1st: both A and B have type 1, and /32 is more specific than /24 |
| B | Destination 203.0.113.0/24, protocol 17, source port 53 | 2nd |
| C | Source 198.51.100.0/24 | 3rd: its lowest type is 2 |

A DNS reply from 198.51.100.7 to 203.0.113.10 matches the three rules. The action of A applies, although B has more conditions. The IOS XR guide says it plainly: only the first matching rule is applied.

If the first components are identical, the next ones are compared: destination and source (type 2) come before the same destination and a protocol (type 3). A first rule without an action accepts its packets, so it makes an exception to the second.

> **Exam trap.** "The most detailed rule wins" is false. The longest **destination** prefix comes before the number of conditions.

<!-- section: validation | objectives: 1.5.10 -->
## Validation: who may filter this traffic?

Without a check, any neighbor could ask you to drop the traffic of someone else. RFC 8955 and RFC 9117 therefore set three conditions. By default, a received rule is feasible only if all of them are true (the IOS XR guide words them in another way):

| Condition | Question it answers |
| --- | --- |
| a. The rule contains a destination prefix | Whose traffic is it? |
| b. Its originator is also the originator of the best unicast route for this prefix, **or** its AS path is empty | Does it come from the network that receives the traffic, or from my own AS? |
| c. No more specific unicast route comes from another neighboring AS | Would the rule touch the traffic of a third party? |

The second part of condition b comes from RFC 9117. It lets a central controller inside the AS announce rules for any destination, although it isn't on the path of the traffic. In a confederation, a path made only of confederation segments counts as empty.

Apply it to the situation. R1 has these unicast routes:

| Unicast route | Learned from |
| --- | --- |
| 203.0.113.0/24 | AS 64497, eBGP neighbor 192.0.2.6 |
| 198.51.100.0/24 | AS 64499, eBGP neighbor 192.0.2.10 |

| Rule received | Result |
| --- | --- |
| From 192.0.2.6: destination 203.0.113.10/32, UDP, source port 53 | Valid: the same neighbor announces the best route |
| From 192.0.2.6: destination 198.51.100.0/24, any protocol | **Invalid**: the best route comes from another neighbor |
| From 192.0.2.6: protocol UDP, source port 53, no destination | **Invalid**: condition a |
| From C1, iBGP, empty AS path: destination 198.51.100.0/24 | Valid: the rule was created inside the AS |

Now suppose that 203.0.113.0/25 also arrives from AS 64499. A rule from AS 64497 for 203.0.113.0/24 becomes invalid (condition c), while its rule for 203.0.113.128/25 stays valid. Validation runs again each time the unicast routes change, so a rule can become invalid without any FlowSpec change.

On IOS XR, validation is enabled by default. For an eBGP neighbor, `flowspec validation disable` in its address family stops the check completely, and `flowspec validation redirect disable` stops only the check of the redirect next hop. Rules of a VPN aren't checked. Before you disable validation, ask why it failed: accepting a customer's rule for a prefix that it doesn't own is the attack that validation prevents.

<!-- section: configuration | objectives: 1.5.10 -->
## Controller and client

| Role | Task | Systems |
| --- | --- | --- |
| **Controller** (server) | Creates the rules and announces them | IOS XR router, or an external tool that speaks BGP. The IOS XE guide says that IOS XE doesn't support this role |
| **Client** | Receives, validates and installs the rules | IOS XR, IOS XE |
| Route reflector | Passes the rules on | Same rules as in chapter 14, for the FlowSpec address family |

On the IOS XR controller, a rule is written as a class map and a policy map of type `pbr`:

```text
class-map type traffic match-all DNS-FLOOD
 match destination-address ipv4 203.0.113.10/32
 match protocol 17
 match source-port 53
 end-class-map
!
policy-map type pbr FS-RULES
 class type traffic DNS-FLOOD
  drop
 !
 class type traffic class-default
 !
 end-policy-map
!
flowspec
 address-family ipv4
  service-policy type pbr FS-RULES
```

On controller and clients, BGP needs the address family twice: for the process and for the neighbor. Client R1, IOS XR:

```text
router bgp 64500
 address-family ipv4 flowspec
 !
 neighbor 10.0.0.9
  remote-as 64500
  update-source Loopback0
  address-family ipv4 flowspec
!
flowspec
 local-install interface-all
```

Client R2, IOS XE:

```text
R2(config)# router bgp 64500
R2(config-router)# neighbor 10.0.0.9 remote-as 64500
R2(config-router)# neighbor 10.0.0.9 update-source Loopback0
R2(config-router)# address-family ipv4 flowspec
R2(config-router-af)# neighbor 10.0.0.9 activate
R2(config-router-af)# end
R2# configure terminal
R2(config)# flowspec
R2(config-flowspec)# address-family ipv4
R2(config-flowspec-af)# local-install interface-all
```

`local-install interface-all` installs the rules on all interfaces. The IOS XR guide marks it as optional: a client needs only the address family and a peer that uses it. The rules act on packets that **enter** the router. To exempt one interface on IOS XR, for example a management link, use `ipv4 flowspec disable` on it.

Limits from the Cisco guides: IPv4 match conditions can't be combined with IPv6 actions; on IOS XR, QoS takes precedence over FlowSpec, and multicast or MPLS traffic isn't matched. Apply the rules at the edge, where the packets still arrive as IP.

<!-- section: verification-faults | objectives: 1.5.10 -->
## Verify and troubleshoot

Follow the rule: created on the controller, present in BGP, valid, installed, matching packets.

| Step | IOS XR command | What to read |
| --- | --- | --- |
| Rule in BGP | `show bgp ipv4 flowspec` | The conditions, `valid`, `best`, and the community, such as `FLOWSPEC Traffic-rate:100,0` |
| Rule in the FlowSpec manager | `show flowspec summary` | Number of tables and flows |
| Rule and counters | `show flowspec ipv4 detail` | Actions, then matched, transmitted and dropped packets |
| Interfaces | `show policy-map transient targets type pbr` | The interfaces where the rules are programmed |

On IOS XE, `show bgp ipv4 flowspec summary` lists the neighbors of the address family.

In `Traffic-rate:100,0`, the first number is informational (an AS number) and the second is the rate: 0, so drop.

```text
AFI: IPv4
 Flow           :Dest:203.0.113.10/32,Proto:=17,SPort:=53
  Actions       :Traffic-rate: 0 bps  (bgp.1)
  Statistics                        (packets/bytes)
   Matched             :                   0/0
   Transmitted         :                   0/0
   Dropped             :                   0/0
```

This rule is installed, `bgp.1` shows that it came from BGP, and the action is a drop. But no packet matches: the conditions are wrong, or the attack doesn't enter through this router. BGP isn't the problem.

| Symptom | Likely cause |
| --- | --- |
| Unicast routes arrive, no FlowSpec rule at all | The FlowSpec address family is missing for the process or the neighbor, on one side |
| Rule in BGP but not valid | Validation: no destination prefix, another originator, or a more specific route from another AS |
| Rule in BGP and in the FlowSpec manager, no interface applies it | On IOS XE, `local-install interface-all` missing for this address family |
| Rule installed on R1, one interface still lets the flood in | `ipv4 flowspec disable` on this interface |
| Matched packets increase, nothing is dropped | The action is a rate above 0, a marking or a redirect |
| Legitimate traffic to the server is lost too | Conditions too wide: only a destination, for example |
| The first packets are dropped, large fragments pass | Port conditions don't match later fragments |

> **Exam trap.** An IOS XE router can't be the origin of the rules. If the design needs a controller, choose IOS XR or an external BGP speaker; IOS XE is the client.

**Remove the rule.** When the attack ends, the controller withdraws the rule like any route, and the edge routers remove it. The rules are BGP routes: if the only session that brings them goes down, they disappear too, and the flood comes back. Plan two controllers or two reflectors.

<!-- section: key-points -->
## Key points

- FlowSpec carries filtering rules in BGP: SAFI 133, RFC 8955 (IPv4) and 8956 (IPv6).
- NLRI = match, extended communities = action, rate 0 = drop, no action = accept.
- All components must match; port components ignore non-initial fragments.
- Order: lowest component type first, then the more specific prefix; on IOS XR only the first matching rule applies.
- Validation: a destination prefix, the same originator as the best unicast route **or** an empty AS path (rule from inside the AS), and no more specific route from another AS.
- IOS XR can be controller or client; IOS XE is a client.
- Rules act on incoming packets; `local-install interface-all` installs them, `ipv4 flowspec disable` exempts an interface.
- `show bgp ipv4 flowspec` = rule received; `show flowspec ipv4 detail` = actions and counters.
