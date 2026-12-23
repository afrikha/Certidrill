On a Catalyst 9800, the site tag is a design decision, not a label. It decides where client keys are shared in a branch, and which process of the controller does the work for a group of access points. A poor plan gives slow roams, or a controller that is overloaded in one process and idle in the others. This chapter explains what a site tag holds, where its borders go, and how many to create.

<!-- section: role | objectives: 3.4.1 -->
## What a site tag decides

The policy tag says which WLANs an access point offers, and the RF tag which radio settings it uses (chapter 25). The **site tag** says how it works with the controller:

| Element of the site tag | Effect |
| --- | --- |
| AP join profile | How the access point joins and is managed |
| Local site enabled, or not | Local mode, or FlexConnect |
| Flex profile, only when the site isn't local | VLANs, ACLs, local authentication of the branch |

The design question is: **which access points belong together in one tag?** The answer gives the tag two roles:

| Role | Question for the designer | Where it matters most |
| --- | --- | --- |
| **Roaming domain** | Between which access points do clients walk? | FlexConnect branches |
| **Unit of load** | How many access points and clients will one process of the controller handle? | Large sites in local mode |

A site tag isn't necessarily a site. A campus can have five tags.

> **Exam trap.** If two floors need different WLANs, change the policy tag. If they need different radio settings, change the RF tag. Both floors can keep the same site tag.

<!-- section: roaming-domain | objectives: 3.4.1 -->
## The site tag as a roaming domain

A **roaming domain** is an area in which clients move without leaving coverage. Its borders come from the radio, not from the organization. If the signal of floor 2 reaches floor 3, they are one domain. Two buildings with no coverage between them are two domains.

Cisco's advice: one roaming domain, one custom site tag, when the number of access points allows it. But a badly placed border doesn't cost the same in both modes:

| A client roams between two access points | Local mode | FlexConnect |
| --- | --- | --- |
| Same custom site tag | Fast (802.11r, OKC), inside one process | Fast: the keys are shared inside the tag |
| Two custom site tags | **Still fast**, with more work between processes | **Full authentication again** |
| Default site tag | Fast, but access points are spread over all processes | **No fast roaming**: the keys aren't distributed |

In local mode, the controller holds the keys. In FlexConnect, the access points need them, and the controller distributes them only within a custom site tag.

Rules for a branch in FlexConnect:

- **At least one custom site tag per branch**, never reused in another branch.
- At most **100 access points** per tag where fast roaming is required.
- Up to **300 access points and 3,000 802.1X clients** with the propagation of client keys (PMK propagation), which isn't enabled by default. The roaming area then needs one common Layer 2 client VLAN.
- If the branch is larger than the limit, place the border between two tags where few people walk during a call: between two buildings, never in the middle of a corridor.

> **Exam trap.** "Two site tags break fast roaming" is true in FlexConnect and false in local mode. Read the mode before you read the options.

Aggressive client load balancing has its own border: it works only between access points of the same custom site tag.

<!-- section: unit-of-load | objectives: 3.4.1 -->
## The site tag as a unit of load

The controller divides its wireless work between several processes, named **WNCD**. Each one handles a group of access points and their clients. The number depends on the model:

| Controller | WNCD processes | Maximum of access points per site tag, local mode |
| --- | --- | --- |
| 9800-80, CW9800H1, CW9800H2 | 8 | 1,600 |
| 9800-40, CW9800M | 5 | 800 |
| 9800-CL large | 7 | 1,600 |
| 9800-CL medium | 3 | 1,600 |
| 9800-L, 9800-CL small | 1 | The maximum of the controller |

**All the access points of one custom site tag go to the same process.** The first access point that joins decides which one, and the others follow. By default, a new tag goes to the process that has the **fewest site tags**. The controller counts tags, not access points.

Three rules follow:

1. **Recommended size: about 500 access points per tag.** The maximum of the table was tested, but it isn't a target. A larger tag can work with fewer roams and authentications per second.
2. **For a large single site in local mode, plan as many tags as processes:** 8 on a 9800-80, 5 on a 9800-40. If you need more, use a multiple of this number. Separate buildings of moderate size can have one tag each, even if processes stay idle.
3. **Make the tags equal in load**, as far as the roaming domains allow it. Equal in access points isn't enough: a tag with many roams needs fewer of them.

Example: a campus of 1,500 access points in local mode, on a 9800-40, with roaming everywhere.

| Plan | Access points per process | Verdict |
| --- | --- | --- |
| One site tag | 1,500 / 0 / 0 / 0 / 0 | Above the maximum of 800, four processes idle |
| Two site tags | 750 / 750 / 0 / 0 / 0 | Below the maximum, above the recommendation, three processes idle |
| **Five site tags** | 300 / 300 / 300 / 300 / 300 | Balanced. Roams between tags stay fast in local mode |

> **Exam trap.** The total capacity of the controller doesn't prove that a design is good. A 9800-40 can be far below its limit and drop access points because one process holds most of them. Ask for the number of access points **per tag**.

<!-- section: uneven-sites | objectives: 3.4.1 -->
## When sites are unequal

A headquarters and twenty branches don't make equal tags. Three answers exist:

| Method | Principle | Choose it when |
| --- | --- | --- |
| **Well-sized site tags** | You draw equal groups, as many as processes | One large site, a new design |
| **Load value** per site tag | You give the controller an estimate of the weight of each tag | More tags than processes, with different sizes |
| **RF-based automatic load balancing** (from 17.12) | The controller groups access points from their radio neighbors, and spreads the groups | Site tags can't be drawn sensibly, or an existing network is badly balanced and nobody can redesign it |

**The load value** is an estimate, not a limit. Rules:

- Give a value to **every** site tag, not only to the large ones.
- Start from the number of access points, and raise it for busy places. A conference center with 10 access points can count as 20.
- Restart the controller once all the tags are active. It then places the tags from the heaviest to the lightest.

**RF-based balancing** replaces the balancing by site tag. It needs a stable network, where the access points know their neighbors. The result applies after a restart, or when the access points concerned reconnect. For a **new** network, Cisco still prefers well-designed site tags. If an unbalanced controller has no CPU problem, change nothing.

For a large campus with many small branches, Cisco suggests two controllers, one for each part.

Example: a 9800-40 (five processes) serves a headquarters of 420 access points and six branches of 90, 80, 70, 40, 20 and 10. That makes seven tags, so some must share a process. Without load values, the order of the joins decides. If the branch of 90 comes sixth, it can land on the process of the headquarters: 510 access points there, while another process has 10. With load values, the heaviest tags are placed first, and only the small ones share.

> **Exam trap.** "Add a load value to limit a site tag to 500 access points" is wrong. The value guides the distribution at the start. It never blocks a join.

<!-- section: default-tag | objectives: 3.4.1 -->
## The default site tag

An access point without an assignment receives the default site tag. Its access points don't stay together: they are spread **in turn over all the processes**.

Neighbors land in different processes, and roams between processes cost work. In FlexConnect, it is worse: the keys aren't distributed.

| Site | Is the default site tag acceptable? |
| --- | --- |
| Small network in local mode, controller lightly loaded, no fast roaming need | Yes |
| Hospital in local mode with voice | No. Use custom tags that follow the roaming domains |
| Any FlexConnect branch with voice or 802.1X scanners | **No**, in all cases |

**Changing a tag isn't free.** An access point that receives another site tag leaves the controller and joins again, and its clients lose the service for a moment. Decide the plan before the installation.

> **Exam trap.** One custom tag for the whole company isn't better. It puts every access point on one process, and mixes branches that share no roaming.

<!-- section: design-case | objectives: 3.4.1 -->
## Worked case: a hospital group

A hospital group installs one 9800-40. The facts:

```text
Main hospital     1,000 access points, local mode, wireless phones, corridors link all wings
Clinic A          60 access points, FlexConnect, wireless phones in the whole building
Clinic B          160 access points, FlexConnect, two buildings of 80, no coverage between them
Office            12 access points, FlexConnect, laptops only
```

**Step 1: the limits.** Five processes; about 500 per tag in local mode; 100 in FlexConnect with fast roaming.

**Step 2: the branches.** Clinic A: one tag of 60. Clinic B: 160 exceeds 100, but nobody roams between the two buildings, so two tags of 80 cost nothing. Key propagation isn't needed. The office: one tag of 12, because a tag is never shared between sites. That makes four tags and 60 + 160 + 12 = 232 access points.

**Step 3: the hospital.** One tag of 1,000 exceeds the maximum of 800. Two tags of 500 respect the recommendation. Four tags of 250 spread the load better, and roaming between wings stays fast in local mode. Draw the borders between wings, where people walk least.

**Step 4: the balance.** The plan has 4 + 4 = 8 tags for five processes, with unequal sizes. Give a load value to all eight. Placed from the heaviest, the four hospital tags should take four processes, and the small tags (80, 80, 60 and 12, total 232) share the fifth.

```text
Process           0      1      2      3      4
Access points     250    250    250    250    232     = 1,232
```

Now test the other proposals:

| Proposal | What it breaks |
| --- | --- |
| One tag for the whole hospital group | Two modes can't share a tag, and 1,232 exceeds the maximum of 800 |
| Clinic A in two tags, one per floor | Fast roaming between floors |
| Default site tag for the branches | No fast roaming for the phones of clinics A and B |
| Four hospital tags, two for clinic B, one for each other site, with load values | **Meets every requirement** |

**Step 5: validation.** `show wireless loadbalance tag affinity` lists each tag, its number of access points, its load value and its process. Don't use this output when RF-based balancing is active. On site, walk during a call across each border between two tags, and between the floors of clinic A.

<!-- section: key-points -->
## Key points

- A site tag holds the join profile, the mode and the flex profile. For the designer, it is a roaming domain and a unit of load.
- Local mode: fast roaming works across site tags. FlexConnect: only inside one custom tag.
- FlexConnect limits: 100 access points per tag, 300 with key propagation. One tag per branch, never reused.
- All the access points of a custom tag go to one WNCD process: 8 on a 9800-80, 5 on a 9800-40, 1 on a 9800-L.
- About 500 access points per tag. On a large site, as many tags as processes, or a multiple.
- Unequal tags: a load value on every one, then a restart. It is an estimate, not a limit.
- The default site tag spreads neighbors over all processes, and shares no keys in FlexConnect.
