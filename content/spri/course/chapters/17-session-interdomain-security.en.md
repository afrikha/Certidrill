BGP believes its neighbors. A forged packet can disturb a session, and a wrong announcement from a real neighbor can attract the traffic of somebody else. These are two different problems, with different tools. TTL security and authentication protect the **session**. Origin validation and BGP roles check the **routes** that arrive on a session that is perfectly healthy. This chapter explains what each tool proves, how it is configured on IOS XR and IOS XE, and how it fails.

Topology: PE1 is in AS 64496 and runs IOS XR. It has two eBGP neighbors: a customer, AS 64500, at 192.0.2.2, and a peer network, AS 64511, at 192.0.2.6.

<!-- section: which-protection | objectives: 1.5.5 -->
## What each protection proves

| Threat | Tool | What it doesn't do |
| --- | --- | --- |
| Packets forged by a distant host, to load the CPU or disturb the session | TTL security (GTSM, RFC 5082) | Stop an attacker on the link itself |
| Segments forged by somebody who doesn't have the key | Authentication: TCP-AO, or the older MD5 | Check the content of the routes |
| A network that announces a prefix which isn't its own | Origin validation with the RPKI (RFC 6811) | Check the rest of the AS path |
| A customer or a peer that passes on routes which it shouldn't | BGP roles and the OTC attribute (RFC 9234) | Check who owns the prefix |
| A neighbor that announces unexpected prefixes | Prefix filter (chapters 34 and 37) | Follow the changes by itself |

> **Exam trap.** "The session is authenticated, so the routes are safe" is false. The key proves which router is talking, not that what it says is true.

<!-- section: ttl-security | objectives: 1.5.5 -->
## TTL security

Every router that forwards a packet subtracts one from the TTL. The highest value is 255, so a packet that arrives with 255 was sent on the local link: nobody farther away can produce it. A forged packet that has crossed 6 routers arrives with 249 at most.

| | IOS XR | IOS XE |
| --- | --- | --- |
| Command | `ttl-security` under the neighbor | `neighbor 192.0.2.1 ttl-security hops 1` |
| Accepted TTL, adjacent neighbor | 255 only | 255 minus the number of hops, or more |
| Rejected packet | Dropped silently, without an ICMP message | The same |
| Neighbors | eBGP | eBGP; iBGP isn't supported |

On IOS XE, the arithmetic is the question. With `hops 2`, the lowest value accepted is 255 - 2 = 253. A packet with 252 is dropped. Give the real distance: `hops 254` accepts almost everything and protects nothing. IOS XE refuses `ttl-security` and `ebgp-multihop` for the same neighbor.

```text
router bgp 64496
 neighbor 192.0.2.2
  remote-as 64500
  ttl-security
  address-family ipv4 unicast
   route-policy FROM-CUST in
   route-policy TO-CUST out
  !
 !
!
```

**The usual fault is one side only.** Each router checks what it receives, so both must be configured. On IOS XR, Cisco describes the symptom: the session reaches OpenSent or OpenConfirm, stays there until the hold time ends, then starts again. An address or routing problem looks different: TCP doesn't connect, and the session never reaches OpenSent.

On IOS XR, if the session is already up when you add the command, clear it with `clear bgp`.

<!-- section: authentication | objectives: 1.5.5 -->
## Authentication with a key chain

A key chain holds several keys with their lifetimes, so the key changes without closing the session. The TCP Authentication Option (TCP-AO, RFC 5925) uses such a chain and replaces the MD5 option. On IOS XR:

```text
key chain BGP-KEYS
 key 1
  accept-lifetime 00:00:00 january 1 2027 infinite
  send-lifetime 00:00:00 january 1 2027 infinite
  cryptographic-algorithm HMAC-SHA-1-96
 !
!
tcp ao
 keychain BGP-KEYS
  key 1 sendID 5 receiveID 6
 !
!
router bgp 64496
 neighbor 192.0.2.2
  ao BGP-KEYS include-tcp-options disable
 !
!
```

The extract leaves out `key-string`, the secret itself, which must be the same on both routers. In one key, Cisco asks for the same send and accept lifetimes. On IOS XE, the chain is created with `key chain BGP-KEYS tcp`, each key has a `send-id` and a `recv-id`, and the neighbor line is `neighbor 192.0.2.1 ao BGP-KEYS`.

| Fault | Why the session fails |
| --- | --- |
| Send ID 5 on both routers, receive ID 6 on both | The send ID of one router must be the receive ID of the other: here, 5 and 6 must be reversed on the neighbor |
| TCP-AO on one side, MD5 on the other | The two options don't understand each other |
| Different secrets or algorithms | The code of each segment is wrong |
| No key valid at this moment on both sides | The lifetimes don't overlap, or a clock is wrong |

The last one appears long after the change, on the day when the old key ends. Compare the clocks (NTP), then `show key chain` on both routers: the lifetimes are marked `[Valid now]` on IOS XR. Prepare the next key on both routers in advance, with lifetimes that overlap between the two keys. On IOS XE, don't edit a chain that a session is using: the session can break.

A neighbor uses TCP-AO or MD5, never both. On IOS XR, the neighbor command `keychain` is an older form of the same idea: a key chain on one end and a simple password on the other doesn't work.

<!-- section: origin-validation | objectives: 1.5.5 -->
## Origin validation: the three states

The owner of a prefix signs a **ROA** in the RPKI. It says which AS may originate the prefix, and up to which length. A validation server checks the signatures, and the router downloads the results from it with the RTR protocol (RFC 8210). The router then compares each route with this list. Suppose that it contains two entries:

| Prefix | Maximum length | Origin AS |
| --- | --- | --- |
| 203.0.113.0/24 | 24 | 64500 |
| 2001:db8:100::/40 | 44 | 64501 |

| Route received | Origin AS | State | Reason |
| --- | --- | --- | --- |
| 203.0.113.0/24 | 64500 | Valid | Prefix covered, length and AS correct |
| 203.0.113.0/24 | 64511 | Invalid | Wrong origin AS |
| 203.0.113.0/25 | 64500 | Invalid | Right AS, but 25 is longer than 24 |
| 2001:db8:110::/44 | 64501 | Valid | Inside the /40, and 44 is allowed |
| 2001:db8:110::/48 | 64501 | Invalid | 48 is longer than 44 |
| 2001:db8:200::/40 | 64501 | Not found | No entry covers this prefix |

One matching entry is enough for Valid. Invalid needs an entry that covers the prefix, and none that matches. Not found is the state of everything that nobody has signed, so dropping it would cut a part of the Internet.

The origin is the **last** AS of the path. An attacker who writes the right origin at the end of a false path is Valid. BGPsec (RFC 8205) signs the whole path, which is another technique.

> **Exam trap.** A customer divides its /24 into two /25 to steer its traffic, and loses it. The routes are correct, but the ROA stops at /24, so they are Invalid. The customer must sign the /25 **before** announcing them. RFC 9319 advises signing exactly what is announced, not a generous maximum length.

<!-- section: rpki-systems | objectives: 1.5.5 -->
## Origin validation on IOS XR and IOS XE

The two systems don't have the same default, and this decides many questions:

| | IOS XR | IOS XE |
| --- | --- | --- |
| Server | `rpki server 10.0.0.50`, then `transport tcp port 3323` | `bgp rpki server tcp 10.0.0.50 port 3323 refresh 600` |
| Effect of the state on best path | None until `bgp bestpath origin-as use validity` | As soon as a server is configured |
| Invalid route, once the state is used | Not a candidate for best path | Not a candidate for best path |
| Keep Invalid routes as candidates | `bgp bestpath origin-as allow invalid` | `bgp bestpath prefix-validate allow-invalid` |

On IOS XR, write both lines in the address family. The first one computes the states, the second one uses them:

```text
router bgp 64496
 rpki server 10.0.0.50
  transport tcp port 3323
 !
 address-family ipv4 unicast
  bgp origin-as validation enable
  bgp bestpath origin-as use validity
 !
!
```

```text
RP/0/RP0/CPU0:PE1# show bgp origin-as validity
Origin-AS validation codes: V valid, I invalid, N not-found, D disabled
    Network            Next Hop            Metric LocPrf Weight Path
V*> 203.0.113.0/24     192.0.2.2                0             0 64500 i
I*  203.0.113.0/25     192.0.2.6                              0 64511 i
N*> 198.51.100.0/24    192.0.2.6                              0 64511 64502 i
```

The /25 has no `>`: PE1 doesn't use it, and the traffic follows the /24 to the customer. Without `use validity`, the same /25 would be the best path for its prefix, and the longest match would send half of the block to AS 64511.

A policy can act on the state instead. On IOS XR, the test is `if validation-state is invalid then`, in an inbound policy. On IOS XE, it is `match rpki invalid`, and the Invalid routes must first be allowed as candidates.

Only routes from eBGP are checked by default. On IOS XR, a route from iBGP takes its state from an extended community, and is Not found without it. So the router that checks the route must tell its iBGP neighbors the state: `bgp origin-as validation signal ibgp` on IOS XR, `neighbor ... announce rpki state` with `send-community extended` on IOS XE. Don't write the state in communities sent to eBGP neighbors: each change in the RPKI would send updates across the Internet (RFC 10102).

<!-- section: roles | objectives: 1.5.5 -->
## BGP roles against route leaks

In a **route leak**, the origin is right and the path is wrong: a customer passes the routes of one provider to another. Each side of the eBGP session declares its role, and the routers compare them in the OPEN message. The valid pairs are provider with customer, peer with peer, and route server with its client. Then the attribute **Only to Customer** (OTC) marks the routes that may only go down, towards customers. It contains an AS number.

| A route arrives | From a customer | From a peer | From a provider |
| --- | --- | --- | --- |
| Without OTC | Accepted | Accepted, OTC added with the peer's AS | Accepted, OTC added with the provider's AS |
| With OTC | **Leak**: not eligible | Leak, unless OTC is the peer's own AS | Accepted |

A route without OTC receives the router's own AS number in OTC when it is sent to a customer or a peer. A route that has OTC is never sent to a provider or a peer. On IOS XR, PE1 declares its own role:

```text
router bgp 64496
 neighbor 192.0.2.2
  remote-as 64500
  otc-local-role provider strict
 !
!
```

By default, the mode is loose: the session comes up even if the neighbor declares nothing. With `strict`, the neighbor must send its role. Two roles that don't match stop the session in both modes. `show bgp neighbor 192.0.2.2 detail` shows the local role and the remote one.

> **Exam trap.** The command gives the role of **your** router. PE1 is `provider` towards its customer, and the customer's router is `customer`. Two routers that both say `provider` never bring the session up.

<!-- section: key-points -->
## Key points

- TTL security and authentication protect the session; origin validation and roles protect the routes.
- IOS XR accepts a TTL of 255 only from an adjacent neighbor; IOS XE accepts 255 minus the hops, or more. Configure both sides.
- TCP-AO: same secret, reversed IDs, overlapping lifetimes, correct clocks. Never mixed with MD5.
- Valid: an entry matches. Invalid: covered, but wrong AS or too long. Not found: nothing covers the prefix.
- IOS XE excludes Invalid routes as soon as a server is configured; IOS XR only after `use validity`.
- Origin validation doesn't see a route leak: roles and OTC do.
