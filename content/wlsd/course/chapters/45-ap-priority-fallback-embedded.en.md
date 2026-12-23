The previous chapters gave the site a second controller. This one looks at the same failure from the ceiling. An access point has lost its controller: where does it go, how fast does it decide, does it get a place, and when does it come back? Two settings with similar names answer these questions, and exam options like to exchange them. The chapter ends with embedded controllers: their limits, and why they aren't proposed for a new site.

<!-- section: two-settings | objectives: 4.2.1, 4.2.2 -->
## Two settings that look alike

| Setting | Question it answers | Values | Who uses it |
| --- | --- | --- | --- |
| **Primary, secondary, tertiary** controller | Where do I go? | Names and addresses of controllers | The access point |
| **Failover priority** | Who gets a place when there isn't room for everybody? | 1 to 4; 4 is the highest, 1 the default | The controller |

An access point with priority 4 and no secondary controller doesn't know better where to go. An access point with a perfect list of controllers and priority 1 can be refused by a full backup. A design needs both.

Don't confuse them with the priority of an anchor (chapter 44), of a chassis in an SSO pair (chapter 42) or of voice frames (chapter 26).

<!-- section: failover-priority | objectives: 4.2.1 -->
## Access point priority: who keeps a place

The priority has no effect in normal operation. It matters only when **more access points ask to join than the controller can hold**. Then those with a high priority are accepted first. According to Cisco's N+1 white paper, access points of low priority can even be pushed out.

A hospital has 620 access points on its primary controller. The backup holds 500:

```text
Area                             Access points   Priority   Running total
Emergency and operating rooms              140          4             140
Wards                                      180          3             320
Laboratories and pharmacy                  120          2             440
Offices, meeting rooms, cafeteria          180          1             620
Places on the backup                                                  500
```

After the failure, priorities 4, 3 and 2 fit: 440 access points. Of the 180 access points in offices, 500 − 440 = **60** find a place and 120 don't. Nobody chose which 60: tell the customer that the office floors will have holes.

Rules for a good plan:

- **Give the priority by area**, not by access point. A cell of priority 4 surrounded by cells that are off is an island: a nurse who walks out of it loses the call. Include the corridors and the stairs between critical areas.
- **Keep the levels scarce.** If everything has priority 4, nothing has. Leave the default where it is enough.
- **Count each level.** If priority 4 alone exceeds the capacity of the backup, the priorities can't save the design.
- **Look at the backup's own access points.** If it serves a building of its own, those access points and their priorities belong in the same count.

The first remedy for a backup that is too small is a larger backup (chapter 43). Priority decides who suffers; it doesn't add places.

> **Exam trap.** "Set the priority to 4 so that these access points return to the primary first" or "to give their clients more airtime" is wrong. The failover priority doesn't choose a controller and doesn't touch the traffic. Also check the direction: **4 is the highest**, and every access point starts at 1.

<!-- section: controller-order | objectives: 4.2.2 -->
## Primary, secondary, tertiary: where to go

When an access point loses its controller, it tries the others in this order:

| Order | Controller | Where it is set | Can the access point fall back to it? |
| --- | --- | --- | --- |
| 1 | Primary | On the access point | **Yes** |
| 2 | Secondary | On the access point | No |
| 3 | Tertiary | On the access point | No |
| 4 | Backup primary | In the AP join profile, for all its access points | No |
| 5 | Backup secondary | In the AP join profile | No |

Lines 4 and 5 are a safety net, used only when the first three don't answer. Cisco advises you to always set at least the primary and the secondary on each access point. Without them, nobody can say in advance where a building will be. An **AP priming profile**, with priming override enabled, gives the three names to a group of access points. Disable the override before an N+1 rolling upgrade: it disturbs the upgrade.

The three names are a **distribution plan**. Three controllers hold 1,500 access points each:

```text
Controller   Access points in service
WLC-1          800  (building A: 450, building B: 350)
WLC-2          900
WLC-3        1,000

If WLC-1 fails                      WLC-2    WLC-3
Everything goes to WLC-2            1,700    1,000
A goes to WLC-2, B goes to WLC-3    1,350    1,350
```

With one secondary for everybody, WLC-2 needs 1,700 places and has 1,500. With one secondary per building, both controllers stay below their limit. The tertiary gives a path after a second failure, not the places: 2,700 access points don't fit in one controller of 1,500.

Two more rules:

- **Keep a building together.** All its access points should have the same primary and the same secondary. If neighbors join different controllers, each walk becomes a roam between controllers (chapters 31 to 34).
- **Change the primary at a quiet hour.** An access point that receives a new primary restarts its CAPWAP session and joins it. Its clients can be interrupted.

> **Exam trap.** "The backup primary and backup secondary of the join profile are enough, and they make the access points return." The configuration guide says that they aren't used for fallback. To get an automatic return, set the primary **on the access point**.

<!-- section: detection | objectives: 4.2.2 -->
## How fast an access point decides

The time of an N+1 failover starts with the detection. The access point sends heartbeats to its controller. When they get no answer, it looks for another one. Shorter timers mean a faster decision, and more false alarms.

| Situation | Choice |
| --- | --- |
| Controllers on the campus, low latency, almost no loss, N+1 without SSO | The **fast heartbeat** (disabled by default) can shorten the detection |
| Access points across a WAN with loss or variable delay | Keep the normal timers. A short interruption must not move a whole branch |
| Requirement of an invisible failover | No timer gives it. SSO (chapter 42) |

Do the access points of a branch change controller several times a day, although no controller has stopped? Suspect timers that are too short for the link, or the link itself.

Two other timers of the join profile have their own role:

- **Primary discovery timeout**: how often an access point on another controller looks for its primary.
- **Primed join timeout**: the time during which an access point tries only its primary, secondary and tertiary controllers.

Detection isn't the whole failover. The capacity of a controller counts access points that have joined, not those that can join at once: they may arrive in several waves.

<!-- section: fallback | objectives: 4.2.2 -->
## Fallback: when to come back

**Fallback** is enabled by default. An access point on its secondary or tertiary controller keeps looking for its primary and joins it as soon as it answers. It applies to the **primary only**. An access point on the tertiary doesn't move because the secondary has returned.

The return is a second interruption. In local mode, clients must connect again, as in the failure itself. This makes fallback a design choice:

| Site | Choice | Consequence |
| --- | --- | --- |
| Offices, empty at night, backup used by several sites | Keep fallback | The backup is free again for the next failure |
| A plant or hospital that works 24 hours a day | Disable it, return in a planned window | Somebody must move the access points, soon |
| A primary that restarts again and again | Disable it until the cause is known | Otherwise each restart interrupts everybody twice |

If fallback is disabled, write the return into the operating procedure. A backup that stays full is no longer a backup. The order of the controllers doesn't change: if the backup itself stops, the access points try their primary first.

Read this state, two days after a repair. Fallback is enabled, and WLC-1 has worked since Monday:

```text
Access points     Joined to   Primary   Secondary   Tertiary
Building A, 210   WLC-1       WLC-1     WLC-2       WLC-3
Building B, 160   WLC-2       (none)    (none)      (none)
Building C, 95    WLC-3       WLC-2     WLC-1       WLC-3
```

- **Building A** did what it should.
- **Building B** has no primary. Probably the join profile brought it to WLC-2. Fallback has no target, so it stays. The correction is a primary on each access point, not the fallback box.
- **Building C** is on its tertiary, although its primary, WLC-2, works: building B is joined to it. So look at what stops the return: no path from building C to WLC-2, a wrong name or address, or no free place on WLC-2. WLC-1, its secondary, is available, but fallback ignores it.

<!-- section: embedded-controllers | objectives: 4.2.3 -->
## Embedded wireless controllers

An **Embedded Wireless Controller** (EWC) is Catalyst 9800 software that runs inside another device. There are two forms, with opposite futures:

| Form | Status |
| --- | --- |
| On Catalyst 9100 access points (Wi-Fi 6) | **End of sale since November 29, 2024.** Last release: IOS XE 17.15.x. Last day of support: November 30, 2029. No direct replacement |
| On Catalyst 9000 switches in an SD-Access fabric | Still supported, on Catalyst 9300, 9400 and 9500. Fabric SSIDs only, no remote LAN ports (RLAN). Cisco recommends it only for small branches |

**The principle on access points.** One access point is the active controller and serves clients at the same time. It chooses a **standby** among the access points able to run a controller. If the active one fails, the standby takes over in less than ten seconds, and a new standby is chosen. This isn't SSO: the state isn't kept. Clients of the other access points aren't affected, because the traffic is switched locally, as in FlexConnect.

**Its limits explain when it was right**, and when a site outgrows it:

- All the access points are in the same Layer 2 broadcast domain.
- 50 access points and 1,000 clients (IOS XE 17.12.1 and later).
- 802.11ac Wave 2 models and the C9105AXW can join, but can't be active or standby. Wi-Fi 6E models can't join.
- Layer 2 roaming only, without mobility group.
- No guest anchor and no guest foreign. This also applies to the form on switches.

**For a new site, it is never the answer**, even a small one: on access points, it can't be ordered any more. A virtual or small Catalyst 9800, a remote controller with FlexConnect, or cloud management meets that need.

**For an existing site**, the question is when to leave. A clinic has 38 access points with an embedded controller. It plans a second building with 30 more, a guest anchor and Wi-Fi 7.

| Fact | Consequence |
| --- | --- |
| 38 + 30 = 68 access points | More than 50 |
| Guest anchor | Not supported |
| Wi-Fi 7 access points | They can't replace the active and the standby: the embedded controller was never offered on them |

Each line is sufficient. The access points aren't lost: Cisco advises converting them to CAPWAP mode and joining them to a Catalyst 9800, physical or virtual. If nothing changes at the site, the network may stay until the support ends.

> **Exam trap.** "Ten access points, no room for a controller, controller redundancy required" seems to describe an embedded controller. Accept it only if the case says that the equipment is already installed.

<!-- section: key-points -->
## Key points

- Primary, secondary and tertiary say **where** an access point goes. The failover priority says **who** gets a place on a full controller.
- Priority goes from 1 (default) to 4 (highest), and does nothing while there is room. Give it by area, and count each level.
- Order: primary, secondary, tertiary, backup primary, backup secondary. The last two are in the join profile and never cause a return.
- Different secondaries per building spread the load of a failure. Neighbors stay together.
- Fast heartbeat: only on a clean, low-latency LAN.
- Fallback is enabled by default and goes to the primary only. The return interrupts clients again; a site that works day and night may prefer a planned return.
- Embedded controller on access points: end of sale, 50 access points, no anchor, never for a new site. On switches, it remains for small SD-Access sites.
