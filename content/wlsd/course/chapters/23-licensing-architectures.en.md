A university has approved the radio design, the switches and the controllers. The purchasing office then asks a simple question: how many licences, and of which level? The answer isn't "one per box". It depends on the number of access points, on the way they are managed, and on the functions promised in the design. This chapter gives the principles. Names, contents of the levels and offers change often: for a real project, read Cisco's current ordering guide. Learn the logic, not a price or a reference.

<!-- section: principle | objectives: 2.2.1 -->
## What is counted

On a Catalyst 9800, the rule fits in one sentence of Cisco's ordering guide: each access point that connects to the controller requires a licence. The controller itself needs none to start and to work.

Consequences for the count:

| Element of the design | Counts? |
| --- | --- |
| Access point that serves clients | Yes |
| Access point that only listens (monitoring, location) | Yes: it is connected to the controller |
| Mesh access point without a cable | Yes: it also joins the controller |
| Second controller of a stateful switchover pair | No second set: the active controller reports the use for the pair |
| Backup controller of an N+1 design | See chapter 43 |
| Number of clients, SSIDs or radios | No |

**One exception concerns capacity.** Cisco sells an optional performance licence for the 9800-L. It raises this small model from 250 to 500 access points, and both controllers of a high-availability pair need it. It isn't a right to connect access points: it changes the limit of the box. For the other models, a design that exceeds the limit needs another model or another controller. Buying more access point licences never enlarges a controller.

> **Exam trap.** "600 access points, two controllers in stateful switchover, so 1,200 licences." No: 600 access points, 600 licences. The pair is one logical controller.

<!-- section: architectures | objectives: 2.2.1 -->
## From the architecture to the licences

| Architecture | Licences for access points | What else to plan |
| --- | --- | --- |
| **9800 on site**, local mode | One per access point | Way of reporting the use |
| **9800 on site or in a cloud, FlexConnect** branches | The same: the mode of the access point changes nothing | The same |
| **SD-Access fabric** | One per access point, at the **Advantage** level | Licences of ISE, which is part of the solution |
| **Cloud management** with the Meraki dashboard | One per access point | An active subscription is needed to **manage** the network |
| **Campus Gateway** with the dashboard | One per access point; **none** for the gateway | A licensing model that accepts it: the older per-device model doesn't |

Three points deserve attention.

**The dashboard isn't a free console.** With a 9800, the management interface is in the controller. In the cloud, the licence also gives access to the management. If a subscription ends, the documentation describes a grace period, then the loss of configuration and monitoring in the dashboard, while the access points continue to carry traffic. On site, the end also stops access to software releases and updates. The older co-termination model is harder: the devices stop serving clients after the grace period. In every case, the end date belongs to the operating plan.

**Where the subscription is managed matters.** The current subscription can cover on-site and cloud management. According to Cisco's data sheet, a subscription managed in the dashboard allows cloud management, or licences and inventory in the dashboard with devices run on site. A subscription managed in Cisco Smart Software Manager (CSSM) covers on-site deployments, without the functions of the dashboard. Co-termination licences for Wi-Fi 7 allow cloud management only. If the dashboard holds the licences of access points that a 9800 runs, set the network to on-premises management **before** you add them: otherwise they restart.

**Other products have their own licences.** ISE isn't included in the licence of an access point. Cisco Spaces exists in Essentials and Advantage versions, attached to the same two levels.

> **Exam trap.** "FlexConnect access points switch traffic locally, so they don't need a licence on the central controller." They join this controller. They count like all the others.

<!-- section: generations | objectives: 2.2.1 -->
## Old and new access points

Two families of licences exist at the same time:

| Family | For which access points | Notes |
| --- | --- | --- |
| **Cisco Networking Subscription**: Cisco Wireless Essentials or Advantage, called unified licences | **Required** for Wi-Fi 7. Also accepted for Wi-Fi 6 and 6E | On site, IOS XE 17.15.2 or later. The same licence covers on-site and cloud management. It can cover an older Meraki access point, but doesn't let a 9800 manage it |
| **DNA licences**: Essentials or Advantage | Wi-Fi 6E and older | Two parts for each access point, a network licence and a DNA licence |

A project that adds Wi-Fi 7 access points to an old network therefore has three dependencies, in this order:

1. the **release** of the controller: a site that stays on 17.12 can't use the unified licences;
2. the **licence**: the DNA licences in stock don't cover the new models;
3. the **level**, treated in the next section.

The first one is a design problem more than a purchase. If an old access point model forces the customer to stay on an old release, the new models can't join the same controller. The answers are to replace the old access points, or to put the two generations on two controllers, with the effect on roaming that this implies (chapter 31).

> **Exam trap.** The customer owns 200 unused DNA licences and orders 200 Wi-Fi 7 access points. The quantity is right and the family is wrong.

<!-- section: levels | objectives: 2.2.1 -->
## Essentials or Advantage: start from the functions

Never choose the level by the size of the company. Take the list of requirements and look for the first one that needs Advantage. According to Cisco's feature matrix for on-site management (December 2026):

| Requirement | Level |
| --- | --- |
| Stateful switchover or N+1 | Essentials |
| CleanAir, RRM | Essentials |
| Basic detection of rogue access points | Essentials |
| Health dashboards in Catalyst Center | Essentials |
| Advanced resiliency: in-service software upgrade (ISSU), rolling access point upgrades, hot patching, software maintenance upgrades (SMU) | **Advantage** |
| AI-Enhanced RRM | **Advantage** |
| SD-Access, segmentation of the campus | **Advantage** |
| Wireless intrusion prevention (aWIPS) | **Advantage** |
| Issues with guided remediation, Cisco AI Network Analytics | **Advantage** |

In cloud management, the matrix places mesh, Air Marshal and AutoRF in both levels, and AI-Enhanced RRM, adaptive policy and automatic location of access points in Advantage. In the dashboard, the level is a setting of each network, usually Essentials after the subscription is claimed: raise it where Advantage is needed.

Remember the logic of the matrix: **the network works, stays available and is monitored** with Essentials. **Updates without interruption, automation by policy, analysis by AI, segmentation and advanced security** ask for Advantage.

**One controller, one level.** Cisco's licensing FAQ for the 9800 says that all the access points connected to a controller must have the same level, and that a change of level needs a restart. It covers the releases before 17.3.2: for a current project, have the rule confirmed. A single requirement in one building can then decide for the whole campus:

```text
Controller A   430 access points, no Advantage function required
               One building of 40 access points now needs AI-Enhanced RRM

Option 1   Advantage for all            430 at the higher level
Option 2   Second controller            390 Essentials + 40 Advantage
           for this building            one more controller to buy and operate,
                                        a border for roaming
Option 3   Remove the requirement       430 Essentials
```

The stem decides. If users walk between this building and the others with a phone, option 2 creates a mobility problem to save on licences. If the building is an isolated laboratory, it is reasonable. "Forty Advantage licences on the same controller" isn't in the list: it breaks the rule.

> **Exam trap.** Don't sell Advantage for high availability alone. Stateful switchover and N+1 are in Essentials. ISSU, rolling upgrades and hot patching are the availability functions that need Advantage.

<!-- section: reporting | objectives: 2.2.1 -->
## Reporting the use: a design choice too

Since IOS XE 17.3.2a, the 9800 uses **Smart Licensing Using Policy**. The controller needs no registration and no authorization code before use: the licences of the wireless controllers are *unenforced*. The access points join, and the controller **reports** the licences in use. The reports go to CSSM, the Cisco portal that holds the account of the customer.

"Unenforced" isn't "free". An access point without a licence is out of compliance, even if it works.

The security rules of the site choose the path of the reports:

| Constraint of the site | Path |
| --- | --- |
| The controller may reach the internet | Directly to CSSM |
| The controller may not; a small utility on another machine may | Through CSLU, Cisco's licensing utility |
| Catalyst Center manages the network | Through Catalyst Center. In Cisco's list, "connected through a controller" means this one, not a wireless controller |
| Many devices, licence data kept on site | SSM On-Prem, a licence server on site |
| No connection to the outside at all | Report saved in a file, carried to CSSM; the acknowledgment comes back the same way |

A closed military or industrial network can therefore use a 9800. It needs a procedure, and a person who carries the file at the expected date.

> **Exam trap.** "The site has no internet access, so the controller can't be licensed" is false. So is the opposite: "nothing is enforced, so there is nothing to plan".

<!-- section: case | objectives: 2.2.1 -->
## Counting for the university

```text
Main campus, 9800 pair (stateful switchover), IOS XE 17.18
  Wi-Fi 6E access points that serve clients            250
  Wi-Fi 7 access points that serve clients             160
  Wi-Fi 6E access points in monitor mode, for location  14
  Mesh access points in the car parks, Wi-Fi 6           6
Guest anchor controller in the DMZ, no access point      0
12 small sites, 4 Wi-Fi 7 each, Meraki dashboard        48

Functions   Main campus: AI-Enhanced RRM, stateful switchover
            Small sites: standard Wi-Fi, no IT staff
Constraint  The controllers have no route to the internet;
            Catalyst Center may reach Cisco's cloud
```

- **Campus count**: 250 + 160 + 14 + 6 = **430**. The second controller adds nothing, and the anchor holds no access point.
- **Small sites**: 12 x 4 = **48**. Total: 478.
- **Family**: unified licences are required for 160 + 48 = 208 access points. For the 270 others, unified licences are possible, and DNA licences too if the customer owns some.
- **Level**: AI-Enhanced RRM asks for Advantage, so the 430 of the campus take Advantage. The small sites need only Essentials. One subscription may contain both levels, since they aren't on the same controller.
- **Release**: 17.18 is later than 17.15.2. Correct.
- **Reports**: no direct path to CSSM. CSLU, SSM On-Prem, Catalyst Center or files remain. AI-Enhanced RRM already requires Catalyst Center (chapter 24), which has the only way out: it is the natural path.

What information would change the result? Growth during the term, access points that will be replaced, a function added later, and a plan to move the campus to the cloud. Ask before the order.

<!-- section: key-points -->
## Key points

- One licence per access point that joins: serving clients, listening, FlexConnect or mesh. The controller needs none to work.
- A stateful switchover pair doesn't double the count.
- The performance licence of the 9800-L raises a capacity. It is another subject.
- Wi-Fi 7: unified licences, IOS XE 17.15.2 or later. DNA licences: Wi-Fi 6E and older.
- The level follows the functions. High availability is in Essentials; AI-Enhanced RRM, SD-Access, ISSU and hot patching need Advantage.
- One controller, one level: one requirement can raise all its access points.
- Campus Gateway: licences for the access points only. Cloud management needs an active subscription.
- No authorization before use, but reports: directly, through CSLU, Catalyst Center or SSM On-Prem, or by file.
