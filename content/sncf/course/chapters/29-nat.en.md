Network Address Translation (NAT) on Secure Firewall Threat Defense is configured in a **NAT policy** of the Management Center, shared by the devices you assign to it. The exam rarely asks what NAT is. It shows a rule table or `show nat detail` and asks which rule matches, why VPN traffic never enters the tunnel, or why a published server is unreachable. Three ideas solve most of these questions: the order of the three sections, the difference between auto and manual rules, and the real address in access control rules.

<!-- section: nat-types | objectives: 2.5.2 -->
## Types of translation

| Type | Translation | Who can start the connection |
| --- | --- | --- |
| **Static NAT** | One real address to one mapped address, permanently; can also translate a port | Both sides |
| **Dynamic NAT** | A group of real addresses to a usually smaller pool, first come, first served | In practice, only the real hosts |
| **Dynamic PAT** | Many real addresses to one address, with a different source port for each connection | Only the real hosts |
| **Identity NAT** | A static rule that translates an address to itself | Both sides; the traffic escapes the other NAT rules |

"Real" is the address configured on the host; "mapped" is the one seen on the other side. The words apply to inside or outside hosts alike.

Choose from the requirement:

| Requirement | Answer |
| --- | --- |
| Publish a DMZ web server on a public address | Static NAT |
| Publish several servers behind one public address | Static NAT with port translation, one rule per service |
| Give Internet access to users with the interface address | Dynamic PAT to the destination interface (interface PAT) |
| Many users, one address does not have enough ports | Dynamic PAT with a **PAT pool** |
| Protocols that cannot use PAT | Dynamic NAT, if the pool is large enough |
| Do not translate traffic to a VPN peer | Identity NAT or NAT exemption |

With dynamic NAT, the pool can run out. The option to **fall through to interface PAT** gives a way out, if the destination interface is not a bridge group member. For dynamic PAT, a pool has its own options:

- **Round robin** takes one port from each address in turn, instead of using all the ports of an address first.
- **Extended PAT** counts ports per destination service rather than per address, so the same port can be used again. It is not available for interface PAT.
- **Block allocation** reserves a block of ports for each host, for large-scale PAT. It reduces logging: the system logs the block, not each translation inside it. It works with round robin, not with extended PAT.

Limits of the platform: NAT works in routed and transparent mode, but not on **passive, inline or inline tap** interfaces. NAT between IPv4 and IPv6 needs routed interfaces. NAT applies to traffic that goes through the device, not to traffic that the device itself starts.

<!-- section: auto-manual | objectives: 2.5.2 -->
## Auto NAT and manual NAT

| | Auto NAT | Manual NAT |
| --- | --- | --- |
| Defined as | A property of one network object | A rule that refers to objects |
| Translates | The source only (or a destination, seen from the other side) | Source, and optionally destination, in one rule |
| Object groups as source | Not allowed | Allowed |
| Depends on the destination | No | Yes |
| Order | Automatic | The order you give |
| Section | 2 | 1 or 3 |

Cisco recommends auto NAT unless you need what manual NAT adds. The need is easy to recognise: the translation must **change according to the destination** or the destination port. "Hosts use 203.0.113.5 towards partner A and 203.0.113.6 towards everyone else" requires manual NAT. So does a rule for VPN traffic, because it applies to one destination only.

In a manual rule, the type (static or dynamic) concerns the **source**. A destination translation is always static. The **original destination** is the address in the packet as it arrives, before translation. If you do not want to change it, use the same object as original and translated destination: the rule then only *matches* on it.

**Interface objects** say where a rule applies: security zones or interface groups for source and destination. A rule reaches a device only if one of its interfaces belongs to those objects; a rule on "any" applies to every device of the policy. Bridge group members are never included in "any": name them. To share a policy between sites with different addresses, use **object overrides** instead of one policy per site.

<!-- section: rule-order | objectives: 2.5.2 -->
## The order of rules

The first matching rule wins, and the search goes through the sections in order.

| Section | Contents | Order inside |
| --- | --- | --- |
| 0 | Rules created by the system for its own use | Cannot be changed |
| 1 | Manual NAT, "NAT rules before" | From top to bottom, as you placed them |
| 2 | Auto NAT | Automatic |
| 3 | Manual NAT, "NAT rules after" | From top to bottom; for the most general rules |

Inside section 2, the system sorts the rules by four criteria, each used only if the one before is a tie:

1. **Static** rules before **dynamic** rules.
2. The **fewest real addresses** first: a host, then a /28, then a /24.
3. The **lowest** address first.
4. The object name, in alphabetical order.

Take five auto NAT rules created in any order. The device uses them like this:

```text
Order  Object       Real address     Type      Reason
1      DMZ-WEB      10.10.3.10/32    static    static, 1 address, lowest address
2      DMZ-MAIL     10.10.3.20/32    static    static, 1 address
3      LAB-SERVERS  10.10.2.0/28     static    static, 16 addresses
4      GUEST-NET    10.10.50.0/24    dynamic   dynamic, 256 addresses
5      INSIDE-NET   10.10.0.0/16     dynamic   dynamic, 65,536 addresses
```

LAB-SERVERS has the lowest address of the static rules, but the number of addresses is compared first. DMZ-WEB is also part of INSIDE-NET; it uses its own static rule because static rules come first.

> **Exam trap.** You cannot move an auto NAT rule. If an auto rule must be overridden for one case, write a **manual rule in section 1**. In the other direction, a broad manual PAT rule placed in section 1 captures traffic before every auto rule: the static rule of a server is then never used for the connections the server starts. Put such a catch-all in **section 3**.

In section 1, you are responsible for the order: a specific rule under a general one is never reached.

<!-- section: vpn-exemption | objectives: 2.5.2 -->
## NAT exemption for VPN traffic

The usual Internet rule translates everything that goes from inside to outside. Traffic to a remote VPN site leaves through the same outside interface, so it is translated too. Its source then no longer matches the networks protected by the tunnel: the traffic is dropped or leaves outside the tunnel. The answer is to **exempt** the VPN traffic.

| Case | How |
| --- | --- |
| **Policy-based site-to-site VPN** | The NAT exemption option of the VPN topology creates the rules; the NAT policy page can list them. All policy-based topology types are supported |
| **Remote access VPN** | A manual static identity rule: inside networks to the VPN address pool, both unchanged |
| **Route-based VPN (VTI)** | Traffic leaves by the tunnel interface, so a rule for the outside interface does not match it. A NAT rule cannot name the VTI: to translate tunnel traffic, use **any** as interface |

The hand-written exemption is a **manual, static** rule in **section 1**, above the general rules:

```text
Section 1, static, inside zone to outside zone
Original source       SITE-A-NET  10.10.1.0/24
Translated source     SITE-A-NET  10.10.1.0/24
Original destination  SITE-B-NET  10.2.2.0/24
Translated dest.      SITE-B-NET  10.2.2.0/24
```

Two advanced options belong to this rule:

- **Do not proxy ARP on Destination Interface.** For identity NAT, answering ARP for the addresses is normally not needed, and a broad rule can cause connectivity problems.
- **Perform Route Lookup for Destination Interface.** Without it, the device sends traffic through the interface named in the NAT rule instead of consulting the routing table. For remote access VPN, Cisco asks for this option: without it, some traffic, such as DHCP replies, can take the wrong path.

> **Exam trap.** NAT exemption does not permit traffic. It only leaves addresses unchanged; access control still applies, unless decrypted VPN traffic is allowed to bypass it. And an exemption placed in section 3 is useless if an auto PAT rule in section 2 matches first.

<!-- section: mapped-addresses | objectives: 2.5.2 -->
## Mapped addresses, access control and DNS

**Access control rules use the real address.** To publish the web server 10.10.3.10 as 203.0.113.10, the rule allows traffic from outside to **10.10.3.10**. A rule written for 203.0.113.10 never matches. The clients and public DNS still use the mapped address.

The network around the firewall must also deliver packets for the mapped address to it:

| Mapped address | What makes it work |
| --- | --- |
| In the subnet of the destination interface | The device answers ARP requests for it (**proxy ARP**) |
| In another subnet | The upstream router needs a **static route** to that subnet through the firewall |
| Address of the interface itself | Nothing more to do |

If you disable proxy ARP on an ordinary static rule, you need correct routes upstream.

**Translate DNS replies.** An internal client asks a public DNS server for `www.example.com` and receives the mapped address 203.0.113.10, but the server is on the client's side of the firewall. With this option on the static rule, the device rewrites the address in the DNS reply to the real one, and the client reaches the server directly. The option is not available if the static rule also translates a port, or in a manual rule that specifies a destination.

<!-- section: verification | objectives: 2.5.2 -->
## Verification and troubleshooting

| Command | Shows |
| --- | --- |
| `show nat detail` | Rules by section, with the values of objects and hit counters |
| `show xlate` | Translations that are active now |
| `packet-tracer` | Which NAT rule a described packet uses; destination translation appears as an UN-NAT phase |

```text
> show nat detail
Manual NAT Policies (Section 1)
1 (inside) to (outside) source static SITE-A-NET SITE-A-NET destination static SITE-B-NET SITE-B-NET
    translate_hits = 0, untranslate_hits = 0
    Source - Origin: 10.10.1.0/24, Translated: 10.10.1.0/24
    Destination - Origin: 10.2.2.0/24, Translated: 10.2.2.0/24

Auto NAT Policies (Section 2)
1 (dmz) to (outside) source static DMZ-WEB 203.0.113.10
    translate_hits = 12, untranslate_hits = 340
    Source - Origin: 10.10.3.10/32, Translated: 203.0.113.10/32
2 (inside) to (outside) source dynamic INSIDE-NET PAT-ADDRESS
    translate_hits = 5120, untranslate_hits = 0
    Source - Origin: 10.10.0.0/16, Translated: 203.0.113.5/32
```

Read the counters with the direction in mind. `translate_hits` counts new connections in the direction of the rule, `untranslate_hits` those in the opposite direction. Here, DMZ-WEB receives connections from outside (340), as a published server should. The exemption has no hits: either no traffic was sent to site B, or it matched something else.

| Symptom | First cause to check |
| --- | --- |
| Correct rule, zero hits | An earlier rule matches, or the interface is not in the zone of the rule |
| New rule ignored by a current connection | Existing connections keep their translation: end the connection with `clear conn` |
| Published server unreachable, no `untranslate_hits` | Packets do not arrive: route or ARP for the mapped address |
| `untranslate_hits` increases, connection blocked | Access control rule written with the mapped address |
| Traffic to the VPN peer goes to the Internet | Missing exemption, or placed under a broader rule |

> **Exam tip.** Clearing translations with `clear xlate` disconnects every connection that uses them. In a question that asks for the least disruption, end only the connection concerned, with `clear conn`.

Finally, remember that a changed NAT policy must be deployed, and that the policy must be assigned to the device.

<!-- section: key-points -->
## Key points

- Static: permanent and bidirectional. Dynamic NAT: pool. Dynamic PAT: one address, many ports. Identity: no change.
- Auto NAT belongs to one object and looks at one address; manual NAT can match and translate source and destination together.
- Order: section 1 (manual, top to bottom), section 2 (auto), section 3 (manual, general rules).
- In section 2: static before dynamic, fewest addresses, lowest address, object name.
- VPN traffic needs an exemption: automatic option for policy-based site-to-site VPN, manual identity rule in section 1 otherwise, with route lookup and usually no proxy ARP.
- Access control rules use the **real** address.
- Mapped address in the interface subnet: proxy ARP. Other subnet: static route upstream.
- `show nat detail` for rules and hits, `show xlate` for active translations, `packet-tracer` for one packet.
