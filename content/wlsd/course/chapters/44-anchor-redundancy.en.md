A guest anchor is a single door. All the visitors of a campus leave through one controller, usually in the DMZ (chapter 32). If that controller stops, every access point still works, employees notice nothing, and no visitor has a connection. This chapter designs a second door: how many anchors, with which priority, in which place, and with which capacity. It also says what a guest experiences when an anchor fails.

<!-- section: what-to-protect | objectives: 4.1.3 -->
## Two roles, two redundancies

The **foreign** controller holds the access points. The **anchor** holds the exit of the guests: their VLAN and their address come from there. Each role fails in its own way.

| What fails | Employees | Guests |
| --- | --- | --- |
| The foreign controller | Move to the backup of chapters 42 or 43 | The same, if the backup can also reach the anchor |
| The only anchor | No effect: their WLAN isn't anchored | No service, on all the sites that use this anchor |
| The firewall between the two | No effect | No service: the tunnel is down (chapters 35 and 36) |
| The internet link of the DMZ | Depends on their own exit | Connected to the Wi-Fi, without internet |

> **Exam trap.** "The foreign controllers are an SSO pair, so the guest service is redundant." The pair protects one end of the tunnel. With one anchor at the other end, the design keeps a single point of failure.

The reverse mistake also exists. A backup foreign controller is added for N+1, without a tunnel to the anchors. On the day of the failure, employees work on the backup, but guests don't. Each foreign, **backup included**, must be a mobility peer of each anchor.

<!-- section: priority | objectives: 4.1.3 -->
## Priority: standby or sharing

On the foreign controller, the policy profile of the guest WLAN lists several anchors. Each one has a priority with one of three names: **primary**, **secondary**, **tertiary**. Two rules explain every design:

1. Guests go to the available anchors of the **highest** level.
2. Anchors of the **same** level receive guests in turn (round robin). Their size doesn't count: a small anchor gets as many guests as a large one.

| Anchors in the policy profile | Result |
| --- | --- |
| A primary, B secondary | A takes all the guests. B waits |
| A primary, B primary | A and B share the guests |
| A primary, B primary, C tertiary | A and B share. C serves only if both are lost |
| A primary, B secondary, C tertiary | One after the other |
| A and B, no priority chosen | Both are tertiary, the default: they share |

The last line is a favorite of design reviews. A customer wants a standby anchor and adds B without choosing a level. If A is also left at the default, both are equal and half of the guests leave through B. To obtain a standby, give two **different** levels.

| Requirement | Choice |
| --- | --- |
| "The second DMZ has a small link, for emergencies only" | Different levels |
| "Use both DMZs every day" | Same level |
| "One anchor can't carry the peak alone" | Same level, with a spare (see the capacity below) |
| "The site's own DMZ first, the other site's DMZ if it fails" | Different levels, reversed on the other site |

> **Exam trap.** The priority of an anchor, the failover priority of an access point and the role of a chassis in an SSO pair are three different things. The first one chooses an exit for guests. The second one, in chapter 45, chooses which access points keep a place on a full controller.

<!-- section: guest-experience | objectives: 4.1.3 -->
## What a guest sees when an anchor fails

Several anchors are not an SSO pair. When the primary anchor goes down, its guests are **disconnected**, and they join the secondary anchor.

- The foreign needs some time to declare an anchor down, because it relies on keepalives in the mobility tunnel. During that time, a request to export a new guest to the lost anchor fails. The foreign then selects the next anchor of its list.
- The VLAN and the address come from the new anchor. A guest who had an address in the first DMZ gets one from the second DMZ. Open sessions are lost.
- Guests on the other anchor, if the load was shared, aren't affected.

An **SSO pair of anchors** gives the other behavior: the pair looks like one anchor, and the loss of one box doesn't disconnect the guests in the RUN state (chapter 42). Set the mobility MAC address of the pair explicitly: Cisco asks for it so that the mobility tunnel stays up after a switchover.

| Requirement | Design |
| --- | --- |
| Guests must not notice the loss of one box | SSO pair of anchors |
| Guests must have service after the loss of the DMZ | A second anchor in another place |
| Both | An SSO pair in the first DMZ with the highest level, another anchor elsewhere with a lower one |

<!-- section: loss-of-dmz | objectives: 4.1.3 -->
## Losing a box, losing the DMZ

Two anchors in the same rack share everything else: the firewall, the switches, the power, the internet link. List what each failure takes away:

```text
Failure                  SSO pair     Two anchors    Two anchors,
                         in one DMZ   in one DMZ     two DMZs
One anchor controller    protected    protected      protected
Firewall of DMZ 1        lost         lost           protected
Internet link of DMZ 1   lost         lost           see below
Building of DMZ 1        lost         lost           protected
```

The internet link needs care. If the link of DMZ 1 fails and the anchor keeps running, its mobility tunnel to the foreign can stay up. The mobility keepalives test the path between the two controllers, not the internet behind the anchor. A foreign that sees a healthy anchor continues to send guests to it, and they have Wi-Fi without internet. The DMZ needs a second internet link, or routing toward another exit.

> **Exam trap.** "Two anchors, so the guests survive the loss of the internet link." The number of anchors says nothing about the links behind them. Ask what each anchor shares with the other.

<!-- section: capacity-sharing | objectives: 4.1.3 -->
## Capacity: compute with one anchor less

An anchor in a DMZ typically has no access points of its own. Its limits are the number of **clients** and the **throughput**. Both must be checked after the failure, not in normal service.

A trade fair center expects 12,000 guests and 6 Gb/s of guest traffic. The model proposed for the anchors holds 10,000 clients and 10 Gb/s.

| Design | Normal service, per anchor | After the loss of one anchor |
| --- | --- | --- |
| Two anchors, same level | 6,000 clients, 3 Gb/s | 12,000 clients: **too many** for one |
| Primary and secondary | 12,000 on the primary: **too many** | 12,000 on the secondary: too many |
| Three anchors, same level | 4,000 clients, 2 Gb/s | 6,000 clients, 3 Gb/s: fits |

Round robin gives these shares only approximately, so keep a margin. The rule is simple: with n anchors that share, the peak must fit in n − 1 of them. Here the throughput never decides, since 6 Gb/s fits in one anchor. The clients decide. Always compute both.

The same reasoning applies to the **DHCP scope** of each anchor. In the design with three anchors, each guest network needs addresses for 6,000 clients, not for 4,000. Add those that are still reserved for guests who have left, because a lease can last longer than a visit.

<!-- section: one-list | objectives: 4.1.3 -->
## One SSID, one list of anchors

A designer wants to balance the guests of a large building: the policy profile of floors 1 to 3 points to anchor A, and the one of floors 4 to 6 points to anchor B. The load is balanced, but a guest who takes the stairs changes anchor. Cisco doesn't support seamless roaming between policy profiles with different anchor points. The guest can lose the connection at the third floor.

Use one policy profile with both anchors at the same level. The load is shared, and all the floors follow the same rule.

Two **WLANs** can have different lists, because each policy profile has its own. A small second anchor can then protect the contractors only, and not the visitors.

Between sites, where nobody roams, different lists are good practice:

| Foreign controller | Anchor in Lyon | Anchor in Lille |
| --- | --- | --- |
| Lyon | Primary | Secondary |
| Lille | Secondary | Primary |

Each DMZ is the emergency exit of the other. Every anchor must hold the guests of **both** sites on the bad day.

<!-- section: prerequisites | objectives: 4.1.3 -->
## What must be ready before the failure

An anchor that nobody uses hides its faults. Check each foreign and anchor pair, not only the pair that works today:

| Item | Requirement |
| --- | --- |
| Mobility peers | Every foreign with every anchor, in both directions |
| Firewall | UDP 16666 and 16667 between each pair (chapters 35 and 36) |
| Encryption of the data path | Same choice at both ends |
| WLAN, security, policy profile | Same names and settings on foreign and anchor. The VLAN may differ |
| Mobility group name | May differ for a guest anchor |
| VLAN, addresses, DHCP, DNS | Present at each anchor, with the size for the bad day |
| Web portal | Reachable from **each** guest network, through each firewall |

The number of tunnels grows quickly. Six foreign controllers and two anchors need 6 × 2 = 12 tunnels. If one backup foreign is added, it becomes 7 × 2 = 14.

An embedded wireless controller can't be the anchor or the foreign in this design (chapter 45). Also keep the anchor for its role: it doesn't broadcast an anchored SSID on access points of its own, so guests can't roam from the foreign to it.

<!-- section: case-anchors | objectives: 4.1.3 -->
## Worked case: a university

A university has two campuses, each with a foreign SSO pair. One anchor stands in the DMZ of campus North. Requirements: guest Wi-Fi must survive the loss of either DMZ; in normal service, guest traffic must not cross the 1 Gb/s link between the campuses; the peak is 3,000 guests in the North and 2,000 in the South. Each anchor model considered holds 10,000 clients. The traffic of all the guests never exceeds 500 Mb/s.

| Proposal | Verdict |
| --- | --- |
| Turn the North anchor into an SSO pair | Protects the box, not the DMZ. South guests still cross the link |
| Second anchor in the South, both at the default level | Survives a failure, but each campus sends about half of its guests to the other one |
| Second anchor in the South, North primary for all | South guests cross the link every day |
| Second anchor in the South, each campus with its own anchor as primary and the other as secondary | Meets everything: 5,000 guests fit on one anchor, and the link is used only after a failure |

**Validation.** Test each direction in a maintenance window. Stop the North anchor, count the guests that return, look at their address (it must come from the South), open the portal, then measure the link. Repeat for the South. A tunnel that is "up" in a table proves that the controllers talk to each other. It doesn't prove that a guest reaches the internet.

<!-- section: key-points -->
## Key points

- Redundancy of the foreign doesn't protect the anchor, and the reverse is also true.
- Three levels: primary, secondary, tertiary. The highest available level serves; equal levels share in round robin. The default is tertiary.
- Standby needs two different levels. Two anchors left at the default share the load.
- When an anchor fails, its guests are disconnected and join the next one, with an address from there.
- SSO protects from the loss of a box. Only an anchor in another place protects from the loss of the DMZ. The internet link needs its own redundancy.
- Compute clients, throughput and DHCP scopes with one anchor less.
- One list of anchors per SSID inside a roaming area; crossed lists between sites.
- Every foreign, backup included, needs its tunnel to every anchor.
