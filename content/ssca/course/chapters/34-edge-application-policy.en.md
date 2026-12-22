Application policy used to live in one place, the data center firewall. Today the same intention can be enforced in the security service edge (SSE), on a Secure Firewall Threat Defense device, on a Meraki MX or on a Catalyst SD-WAN router. Topic 3.6 asks you to **determine** the policy: choose the enforcement point, then write rules that give the expected result with the order and the default action of that platform. This chapter teaches the rule logic of Cisco Secure Access; the web, DLP, CASB and zero trust chapters (42, 43, 44, 49) apply it.

<!-- section: enforcement-point | objectives: 3.6.1, 3.6.2 -->
## Choosing the enforcement point

A rule only sees the traffic that crosses its enforcement point. Follow the path first:

| Traffic | Enforcement point | Reason |
| --- | --- | --- |
| Remote user to SaaS or the internet | Secure Access, internet access rule | No branch device is on the path |
| Remote user to a private application | Secure Access, private access rule | Identity and posture are checked |
| Branch user to the internet, sent through a tunnel to Secure Access | Secure Access, internet access rule | One policy for users in and out of the office |
| Branch user to trusted SaaS by direct internet access | Branch device (Threat Defense, MX or Catalyst) | The traffic never reaches the cloud |
| Branch to branch or to a data center over the SD-WAN fabric | SD-WAN devices | The traffic stays in the fabric |
| VLAN to VLAN inside a branch | Branch device | Local traffic |
| Server to server in the same subnet | None of them: Secure Workload (chapter 35) | No firewall is on the path |

Meraki documents the point for its Secure Access integration. In an organization with only hubs, hub-to-hub traffic stays on AutoVPN and **does not route through Secure Access**: MX firewall rules must secure it. With spokes connected to the cloud, spoke-to-spoke traffic takes the cloud path and is inspected there. A **hybrid** spoke, which uses both fabrics, reaches an MX hub of its hub list directly: this traffic bypasses the cloud firewall.

If several points are possible, choose the SSE for identity, posture, DLP and one policy that follows the user; choose the branch device for local traffic and network context (VLAN, zone, WAN link).

> **Exam trap.** "Users are blocked at home but not in the branch" often means that the branch sends this traffic directly to the internet. The Secure Access rule is never evaluated: steer the traffic into the tunnel or write the rule on the branch device.

<!-- section: secure-access-policy | objectives: 3.6.1 -->
## The Secure Access policy: types, order, defaults

Secure Access has **one** access policy, with two types of rule in the same list, and two default rules at the bottom:

| Property | Internet access rule | Private access rule |
| --- | --- | --- |
| Destination | Internet and SaaS: destination lists, application lists, content categories, network and service objects | Private resources and groups, network and service objects |
| Actions | **Allow**, **Block**, **Warn**, **Isolate** | **Allow**, **Block** |
| Default rule | **Allow** | **Block** |
| Editing the default rule | Action fixed; logging and security controls can change | Action and logging fixed; no security controls |

**Order.** Rules are read from top to bottom, and the **first** rule that matches handles the traffic. Rules below it have no effect on this traffic, even if they are more precise. So:

1. Put essential rules for everybody first.
2. Put specific rules above general ones: the exception above the rule it corrects.
3. The rest goes to the default rule.

The action of a saved rule cannot be changed: create another rule. A rule that contains an **empty** private resource group is dropped entirely.

**Match, then control.** A rule matches on its source, its destination and, for private access, its posture profile. A device that fails posture does not match, and evaluation continues with the next rule. Security controls (IPS profile, security profile, tenant controls) come after the match: an **Allow** rule still blocks traffic that fails them, and the next rule is **not** tried.

**Limits by type of source.** Posture is not evaluated for branch connections. A private rule that names users or groups needs SAML authentication for access from a branch. The IPS and security profiles of a private rule are not compatible with ZTA-enrolled devices as its source. For internet access, posture profiles are applied globally, not per rule.

```text
Access policy (first match)
Order  Type      Action  Source              Destination              Posture
1      Internet  Block   Any                 Prohibited sites (list)  -
2      Internet  Allow   Marketing group     Social media (category)  -
3      Internet  Block   Any                 Social media (category)  -
4      Private   Allow   Finance group       Payroll                  Encrypted disk
5      Private   Allow   Contractors group   Ticketing                -
Default internet access: Allow          Default private access: Block
```

| Connection | Result |
| --- | --- |
| Marketing user to social media | Rule 2, allowed; rule 3 is not read |
| Finance user to social media | Rule 3, blocked |
| Finance user, disk not encrypted, to Payroll | Rule 4 does not match; default private rule blocks |
| Contractor to Payroll | No match; default private rule blocks |
| Contractor to a news website | No match; default internet rule allows |

Swapping rules 2 and 3 blocks Marketing too.

> **Exam trap.** The two defaults are opposite. "Contractors must reach the ticketing application only" needs **one** private Allow rule for the private side, because everything else private is blocked already, but also an internet **Block** rule: without it, they can browse the internet.

<!-- section: secure-access-conditions | objectives: 3.6.1 -->
## Conditions that change the match

- **OR and AND.** Several sources, or several destinations, are combined with OR. AND exists for some combinations, for example a user **and** a registered network, or a destination **and** a service object.
- **Composite entries.** IP addresses, ranges, ports and protocols can be typed directly in a rule. In an internet access rule they support only Allow and Block, a rule accepts at most 10 composite sources and 10 composite destinations, and they cannot be reused in another rule: prefer configured components. In a private access rule, destinations typed this way are not decrypted (chapter 32).
- **Rule defaults and global settings.** New rules start with the IPS profile, security profile and tenant controls of the **rule defaults**, which can be changed in each rule. **Global settings** apply to every rule and cannot be changed per rule.
- **Decryption and order.** Some conditions are visible only after decryption. Put the rule that depends on them on top, and a broader rule with decryption enabled below it: the broader rule causes decryption, then the traffic is evaluated again from the top (chapter 42).
- **Names.** Destination lists that contain domain names work only if DNS lookups go through Secure Access.
- **Geolocation.** Only in internet **Block** rules without any other destination, at the top of the list, with the exceptions above. The public IP address gives the country: a domain with addresses in several countries may still be reached.
- **Encrypted files** are blocked by default in downloads, because they cannot be inspected. Allow them in a specific rule for a trusted destination.
- **Schedule.** A rule can be limited to a period.

**Zero trust access** adds a step before the rules. In the default enforcement mode, **Most Specific Match**, Secure Access first selects the single most specific private resource for the request; only rules with this resource can match.

```text
Resource A: 10.10.10.0/24     Resource B: 10.10.10.10
Rule 1  Allow   Support group   Resource A
Rule 2  Block   Any             Resource B
Request from a Support user to 10.10.10.10, zero trust access
  Most Specific Match:   Resource B is selected, rule 1 cannot match, rule 2 blocks
  Multi-App Match:       both resources are candidates, rule 1 is first and allows
```

The mode is changed by Cisco support, not in the rule. Avoid duplicate resources: if two are identical, one is picked arbitrarily.

| Symptom | Check |
| --- | --- |
| The rule has no hits in the last seven days | A higher rule matches first; the rule is disabled; the resource overlaps another; the traffic is not steered |
| A blocked site must be opened for one team | Allow rule for this team **above** the Block rule |

<!-- section: threat-defense | objectives: 3.6.2 -->
## Secure Firewall Threat Defense

On Threat Defense, the **access control policy** decides, with rules read top-down and a **default action** chosen by the administrator (block all, trust all, intrusion prevention or network discovery).

| Requirement | Element |
| --- | --- |
| Allow an application on any port | Access control rule with an **application** condition, action Allow |
| Allow it and look for exploits and malware | Allow rule with an **intrusion policy** and a **file policy**, plus a decryption policy for TLS traffic |
| Send SaaS directly to the internet and the rest to Secure Access | **Policy-based routing** with application criteria, plus an IPsec tunnel |

Threat Defense differs from Secure Access in two ways: the default action is yours to choose, and **Monitor** rules force the logging of a connection without ending the evaluation: the next matching rule decides, or the default action if none matches. An application is recognized after a few packets, so an application rule lets the start of the session through.

**Routing is not permission.** Policy-based routing selects the exit interface: rules are read top-down, the first match wins, and normal routing is the fallback. The access control policy must still allow the connection. The criteria can include applications and user groups. To recognize an application, the device reads the answers of its **trusted DNS servers**: clients that use another resolver do not match.

**Conditions of one rule are combined with AND.** A rule with a URL category and an application matches only traffic that meets both: write separate rules.

> **Exam trap.** An Allow rule without an intrusion policy and a file policy lets exploits and malware pass.

<!-- section: meraki-mx | objectives: 3.6.2 -->
## Meraki MX

| Rule set | Scope | Default |
| --- | --- | --- |
| **Outbound Layer 3 rules** | Traffic from local networks to the internet and between VLANs | **Allow** any; rules are read top-down |
| **Layer 7 rules** | Applications, categories, hostnames, countries: they **deny** | Evaluated after Layer 3 |
| **Site-to-site outbound rules** | VPN traffic of **all** MX networks in the organization's VPN | Separate from the Layer 3 rules |
| Inbound connections (routed mode) | Internet to local networks | **Denied**; a NAT mapping alone does not open them |

The order on an MX:

1. Layer 3 rules, top-down. A Layer 3 **deny** ends the evaluation.
2. If Layer 3 allows, Layer 7 rules are read. A Layer 7 deny **still blocks** the traffic.
3. Nothing denied it: allowed.

Three consequences: an allow-list needs a final Layer 3 deny rule, since the default allows; a Layer 3 allow is not an exception to a Layer 7 deny on an MX (on MR access points, a custom Layer 3 allow bypasses Layer 7); and VPN traffic ignores the outbound Layer 3 rules, while Layer 7 rules still apply to it.

| Case | Behavior |
| --- | --- |
| Spoke that uses a hub as its default route | Its traffic is evaluated against the outbound Layer 3 rules of the **hub**; content filtering and IPS blocking must run on the spoke, because the exit hub does not apply them |
| Exception for one VLAN | A **group policy** on the VLAN, with its own rules; it becomes the default for the other policies of these clients |
| Rule with an FQDN | The MX learns the address from DNS answers that cross it; it cannot read encrypted DNS |
| Cellular failover rules | Evaluated separately, after the Layer 3 rules have allowed the traffic |
| Content filtering and QUIC | QUIC cannot be inspected: deny UDP 80 and 443 to force TCP |

> **Exam trap.** A Layer 3 deny rule from the branch VLAN to the data center subnet has no effect on AutoVPN traffic. Use a **site-to-site outbound firewall** rule. It applies to every MX network in the VPN, so restrict its source, and it filters outbound traffic only: the MX cannot block sessions that an IPsec VPN peer starts.

<!-- section: catalyst-sdwan | objectives: 3.6.2 -->
## Catalyst SD-WAN

The enterprise firewall of IOS XE Catalyst SD-WAN devices is **zone-based**. A **zone** groups one or more VPNs, a VPN belongs to only one zone, and a policy is attached to a **zone pair** (source, destination). Without a policy, traffic between two zones is denied; inside a policy, flows that match no rule are dropped.

| Action | Effect | Return traffic |
| --- | --- | --- |
| **Inspect** | Allows and creates a session | Automatic |
| **Pass** | Forwards without a session | Needs its own policy in the other direction |
| **Drop** | Blocks, can log | - |

A **unified security policy** combines the firewall with IPS, URL filtering, Advanced Malware Protection and TLS decryption in an **advanced inspection profile**. It is attached to a rule or to the device; the rule's profile is preferred, and only rules with the **Inspect** action use one. The **self zone** is the device itself: a Drop between the self zone and VPN 0, the default action included, can cut its control connections, BFD and the IPsec tunnels of the overlay. Allow this traffic explicitly. Rules for **IPv6** have no geolocation, FQDN or identity condition: use prefixes.

**With Secure Access.** The devices build tunnels automatically and send internet traffic with an SSE default route, or selected applications with a data policy. With context sharing, Secure Access receives the **service VPN ID**, usable as a source in internet access rules. Branches that share the same VPN ID get the same policy: the VPN ID cannot tell them apart.

```text
Requirement: guest Wi-Fi (VPN 20) reaches the internet with web filtering, never the corporate VPN 10
Zone GUEST = VPN 20    Zone CORP = VPN 10
Zone pair GUEST to CORP       no policy: denied
Internet traffic of VPN 20    SSE default route to Secure Access
Secure Access internet rule   Source: service VPN ID 20    Destination: forbidden categories    Block
```

> **Exam trap.** "The server receives the request but the client never gets the answer" on a Catalyst SD-WAN zone pair points to **Pass** in one direction only. Change the action to Inspect, or add the opposite policy.

<!-- section: key-points -->
## Key points

- Path first: direct internet access, SD-WAN fabric and local VLAN traffic never reach SSE rules.
- Secure Access: one policy, first match, default internet rule allows, default private rule blocks.
- Posture belongs to the match; IPS and security profiles act after it, and a failed control blocks without trying the next rule.
- Most Specific Match selects one private resource before rule order applies.
- Threat Defense: top-down rules, default action you choose, inspection policies on Allow rules, policy-based routing only selects the path.
- Meraki MX: Layer 3, then Layer 7, default allow; site-to-site rules are separate and organization-wide.
- Catalyst SD-WAN: zones group VPNs, no policy between zones means deny, Inspect allows the return traffic, Pass does not.
