An SSO pair protects against the loss of one box. It doesn't protect against the loss of the room, the building or the data center where both boxes are. N+1 answers that need: one more controller, somewhere else, takes the access points when their own controller disappears. It is cheap and flexible, but four mistakes are frequent: a backup that is too small, another configuration, another release, and a network that can't carry the traffic. This chapter treats controllers that hold access points. Anchor controllers are in chapter 44. Which access point wins a place, and in which order it tries the controllers, is in chapter 45.

<!-- section: when-n-plus-1 | objectives: 4.1.3 -->
## When N+1 is the answer

In N+1, one backup controller protects N primary controllers. Each controller is independent: its own addresses, its own configuration, its own management. Nothing is synchronized between them, neither the configuration nor the state of access points and clients.

| Question | SSO pair (chapter 42) | N+1 |
| --- | --- | --- |
| How many boxes? | Two for one service | One backup for several primaries |
| Where? | A Layer 2 link between the two | Layer 3 is enough, also across a WAN |
| Hardware and release | The same on both | May differ |
| Configuration and state | Synchronized | Never synchronized |
| Failover | Under a second for the loss of a box | About a minute, longer if an image must be downloaded |
| Clients | Clients in the RUN state stay connected | Clients on centrally switched WLANs connect and authenticate again |

Read the requirement, then choose:

| Requirement in the case | Choice |
| --- | --- |
| "Calls must not drop when a controller fails" | SSO |
| "The service must survive the loss of data center A" | N+1, with the backup in data center B |
| "Four regional controllers of different models need a cheap backup" | N+1 |
| "Calls must not drop, and the site must survive the loss of the data center" | Both: an SSO pair, backed up by N+1 |

The primary, the backup or both can be SSO pairs. N+1 then starts only if the whole pair is lost.

> **Exam trap.** N+1 is not "SSO over the WAN". An option that promises a failover without client impact, with two controllers in two cities and nothing but a routed link, breaks a fact: N+1 shares no state.

<!-- section: what-happens | objectives: 4.1.3 -->
## What happens during a failure

1. The primary controller stops. The access points notice it when their heartbeats get no answer.
2. Each access point starts the CAPWAP process again and looks for its next controller (order in chapter 45).
3. It joins the backup. If the backup runs another release, the access point downloads that image and restarts first.
4. The backup gives it a configuration, according to its tags.
5. Clients associate and authenticate again.
6. When the primary returns, the access points go back to it, if fallback is enabled (chapter 45).

Step 5 depends on the mode of the access point:

| Access point and WLAN | During the failure |
| --- | --- |
| Local mode | The client must associate and authenticate again |
| FlexConnect, central switching | The same |
| FlexConnect, local switching | The access point can keep existing clients, on conditions taught in WLSI: the backup must give it the same configuration |

So write one honest sentence for the customer: "If this controller is lost, users are disconnected for about a minute, then reconnect." If the customer refuses it, N+1 alone isn't enough.

<!-- section: capacity | objectives: 4.1.3 -->
## The capacity of the backup

First decide **how many failures at the same time** the design must survive. Usually it is one. The backup must then hold the *largest* primary, not the average one and not the sum.

Check three limits, because any of them can decide:

- the number of **access points**;
- the number of **clients**;
- the **throughput**, when traffic is switched centrally.

An example with three primaries. The candidate backups are a CW9800L (500 access points, 10,000 clients) and a CW9800M (3,000 access points, 32,000 clients).

```text
Primary   Access points   Clients at peak
WLC-A             1,400            14,000
WLC-B               900             8,000
WLC-C               600            11,000

Failure            Access points   Clients
A only                     1,400    14,000
A and B                    2,300    22,000
A and C                    2,000    25,000
A, B and C                 2,900    33,000
```

- The CW9800L falls at once. Even the smallest primary has 600 access points.
- The CW9800M holds any single primary, and any two of them.
- It doesn't hold all three. The access points fit (2,900 of 3,000), but not the clients (33,000 of 32,000).

Cisco's best practices advise loading a controller to about 80 % of its scale. For the CW9800M, this gives 2,400 access points and 25,600 clients. Two failures still fit. With 5 % more clients, A and C together pass this mark (26,250): note it in the design.

**A backup that already works.** Often there is no idle controller. Two controllers each serve half of the campus and protect each other. Then only the free places count:

```text
Capacity of each controller      3,000 access points
WLC-1 serves                     1,800
WLC-2 serves                     1,600
Free places on WLC-2             3,000 - 1,600 = 1,400
Needed if WLC-1 fails            1,800
Missing                          1,800 - 1,400 =   400
```

Each controller looks healthy, at 60 % and 53 %. Together they need 3,400 places on one box. For mutual protection, the **sum** must fit in one controller.

> **Exam trap.** "The backup is the same model as the primary" proves nothing when the backup has access points of its own, or when it protects several primaries that can fail together, for example two primaries in the same room.

<!-- section: same-configuration | objectives: 4.1.3 -->
## Two controllers, one configuration

Nothing is synchronized, so the design must say how the controllers stay equal. Cisco recommends the same configuration on the primary, secondary and tertiary controllers:

| Object | If it differs on the backup |
| --- | --- |
| WLANs and their security | Clients can fail to reconnect after the failover |
| Policy, RF and site tags, and the profiles behind them | The access point works with other settings |
| Mapping between access points and tags | The access point receives the default tags |
| Mobility group | Cisco calls the same group essential for a rolling upgrade; it also matters for fast roaming (chapter 34) |
| Software release | An image download makes the failover longer |

Tags are the classic fault. There are two good ways:

- **The backup knows the mapping**: static, by location or with a filter on the name.
- **The access point carries its tags**, saved on it, and tags with the same names exist on the backup.

A tag with the right name isn't sufficient. The access point always applies the content found on the controller that it has joined.

The backup also has its **own identity**. Its management address is different. Everything that knows the primary must know the backup too: the RADIUS servers, the firewalls between access points and controllers, and the mobility peers, guest anchors included.

A review table shows such a flaw:

```text
Item                       WLC-1 (primary)      WLC-2 (backup)
Release                    17.18                17.18
WLANs, security            STAFF, VOICE         STAFF, VOICE
Policy tag, site tag       HOSP-POL, HOSP-SITE  HOSP-POL, HOSP-SITE
Mapping of access points   Filter ^HOSP-        none
Tags saved on the APs      no                   no
RADIUS client on ISE       yes                  yes
```

The tags exist on WLC-2, but nothing gives them to the access points. All of them get the default tags. The correction is the same filter on WLC-2, or tags saved on the access points.

<!-- section: software-release | objectives: 4.1.3 -->
## The release: allowed to differ, better the same

N+1 accepts different releases. That is useful during a rolling upgrade (WLCOR). As a permanent state, it costs time: after the failure, hundreds of access points download an image and restart, perhaps through the same WAN link. The failover becomes longer than the usual minute.

The release of the backup must also support **every model** of access point that it protects. Think of an old controller kept as a backup for newer access points.

<!-- section: place-and-network | objectives: 4.1.3 -->
## Where to put the backup, and what the network must carry

A backup in the same room as the primaries survives the failure of a box, not a fire or a power cut in that room. Place it where it shares as little as possible.

Then follow the traffic. With central switching, the clients' traffic enters the wired network at the controller. If the controller moves, the traffic moves:

```text
Central traffic of site A at peak     2.4 Gb/s
WAN link from site A to the backup    1 Gb/s
```

Every access point joins the backup, but the link carries less than half of the need. Three answers exist: a larger link, FlexConnect with local switching for the bulky WLANs, or a backup on site.

Clients also need VLANs and addresses at the new place. If the backup is in another data center, its client subnets are usually different, with their own DHCP scopes. A scope sized for the clients that live there isn't enough on the day of the failure.

> **Exam trap.** A question may give the right capacity and the right tags, then a WAN link that is too small. Compare the central traffic with the link before you accept the design.

<!-- section: licences | objectives: 4.1.3 -->
## Licences of the backup

Licences follow the access points, not the controllers (chapter 23). For N+1 this means:

- The network needs as many licences as it has **access points**, wherever they are joined.
- If the controllers report online to CSSM, a failover needs no second set: the same access points are reported by another controller.
- With an **offline reservation** (SLR), Cisco's FAQ for releases before 17.3.2 asks for a second set, unless the backup is kept only for failover.
- There is no special "high availability" licence for a Catalyst 9800.
- N+1 belongs to the Essentials level.

With 2,900 access points, three primaries and one backup that report online, the customer needs 2,900 licences, not 5,800.

<!-- section: case-n-plus-1 | objectives: 4.1.3 -->
## Worked case: a logistics company

The requirements: three warehouses, each with its own controller and 700, 450 and 400 access points in local mode. Scanners must work again within five minutes after the loss of a controller. The loss of one warehouse's equipment room must not stop its Wi-Fi. There is budget for **one** new controller. The headquarters has a data center with 10 Gb/s links to each warehouse, and the central traffic never exceeds 1 Gb/s per site.

| Proposal | Verdict |
| --- | --- |
| An SSO partner in the largest warehouse | Protects one site of three, and not against the loss of its room |
| A CW9800L at headquarters | 500 access points: too small for the site with 700 |
| A CW9800M at headquarters, N+1, same release | One failure fits (700 of 3,000), even all three (1,550). About a minute is within the five allowed |
| The same, on an older release "because N+1 allows it" | Allowed, but the image download puts the five minutes at risk |

The third proposal wins. It still needs the tags, RADIUS entries, client VLANs, scopes and firewall rules.

**Validation.** Stop a primary during a maintenance window. Measure the time until a scanner works again. Then read on the backup: number of access points joined, their tags, number of clients, load of the WAN link. Restart the primary and check that the access points return.

<!-- section: key-points -->
## Key points

- N+1: one backup for several independent controllers. Layer 3 is enough; model and release may differ; nothing is synchronized.
- About a minute, with clients that connect again. If calls must survive, use SSO. To survive the loss of a site as well, combine both.
- Size the backup for the largest primary, or for the primaries that can fail together. Check access points, clients and throughput.
- For mutual backup, the sum of both loads must fit in one controller.
- Same WLANs, profiles, tags, mapping and mobility group on all controllers. No mapping means default tags.
- A different release makes the failover longer, and the release must support every model of access point.
- Put the backup in another failure zone, then check the WAN link, VLANs, DHCP scopes, RADIUS and firewalls.
- One licence per access point in the network. With online reporting, no second set and no special licence for the failover.
