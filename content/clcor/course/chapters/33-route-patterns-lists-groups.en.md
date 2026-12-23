A **route pattern** is the pattern that sends a call out of Cisco Unified Communications Manager (Unified CM): to the public telephone network (PSTN), to another cluster or to another system. Behind it, a chain of objects chooses the exit and an alternative when the first exit fails: **route list**, **route group**, then **gateway or trunk**. The **local route group** then shares one set of patterns between all the sites. All of it is on-premises, on Unified CM 15.

<!-- section: routing-chain | objectives: 3.3.1 -->
## The chain from the pattern to the trunk

```text
Digits dialed -> Route pattern -> Route list -> Route group 1 -> trunk A, trunk B
                                             -> Route group 2 -> trunk C
```

| Object | Role | Rule to remember |
| --- | --- | --- |
| Route pattern | Matches the digits and says where to send the call | It is in a partition, so a calling search space (CSS) decides who can use it (chapter 32) |
| Route list | Puts route groups in order of priority | It needs at least one route group, and contains only route groups and local route groups |
| Route group | Puts gateways and trunks in order | Its members are devices |
| Gateway or trunk | Carries the call outside | A gateway or trunk that a route pattern uses directly isn't available for a route group, and the reverse |

A route pattern can also point **directly** to one gateway or trunk, but there is no second choice: if the device can't take the call, the call fails. In addition, each change of the pattern **resets** this device. That is why Cisco's validated design uses a route list even for a single trunk.

You build the chain from the end: trunk, route group, route list, route pattern.

**Case.** A company has two SIP trunks to its provider, each to a different router. Its route pattern points to the first one. The router is restarted, and nobody can call outside, although the second trunk is idle. The correction: remove the trunk from the pattern, put both trunks in a route group, the group in a route list, and point the pattern to the list.

> **Exam trap.** A route list never contains a trunk, and a route pattern never points to a route group. The order is always pattern, list, group, device.

<!-- section: traditional-patterns | objectives: 3.3.1 -->
## Traditional route patterns

In a traditional dial plan, the pattern describes what the user dials, access code included. The **access code** (often 9) is the digit that means "I want an outside line".

| Character | Meaning | Example |
| --- | --- | --- |
| `X` | One digit, 0 to 9 | `41XX`: 4100 to 4199 |
| `!` | One or more digits | `9011.!`: 9011 and any number |
| `[ ]`, `-`, `^` | One digit of a list or range; `^` excludes | `[2-9]`: 2 to 9; `[^0]`: not 0 |
| `?`, `+` | Previous digit repeated: zero or more times, one or more times | `23+`: 23, 233, 2333 |
| `.` | Cuts the pattern in two, for the removal of digits; only one per pattern | `9.1[2-9]XX[2-9]XXXXXX` |
| `@` | All the numbers of the national numbering plan | `9.@` |
| `#` | Usually the end of dialing | `9011.!#` |

The dot matches no digit. It marks where the **Discard Digits** option cuts. A user dials 912125550123: the pattern `9.1[2-9]XX[2-9]XXXXXX` matches, the 9 is discarded, and the provider receives 12125550123.

Settings of the route pattern that decide a case:

- **Route this pattern** or **Block this pattern**. A blocking pattern matches like any other, then refuses the call: useful for premium numbers.
- **Call Classification**, OnNet (internal) or OffNet (external). OffNet gives the second dial tone that tells the user that the call is leaving. Chapter 35 uses this setting against toll fraud.
- **Urgent Priority**: when this pattern is the best match, Unified CM doesn't wait for more digits (chapter 31).
- **Route filter**: removes a part of the numbers that `@` covers. For patterns that you create yourself, it applies only with `@`.

<!-- section: e164-patterns | objectives: 3.3.1 -->
## Route patterns in +E.164

**+E.164** is the international number with the `+` in front, for example `+14085550142`. Cisco's Preferred Architecture for release 15 bases the routing on this format: the directory numbers and the route patterns are written in +E.164. The dialing habits (9 for outside, four digits inside) are converted by translation patterns **before** the route pattern is searched (chapter 34).

In a pattern, `+` is a wildcard. To match the character itself, write `\+`.

| Type of call | Traditional pattern | +E.164 pattern |
| --- | --- | --- |
| National, North America | `9.1[2-9]XX[2-9]XXXXXX` | `\+1[2-9]XX[2-9]XXXXXX` |
| International | `9011.!` | `\+!` |
| International, ended with # | `9011.!#` | `\+!#`, with the # discarded |

The access code disappears from the route pattern. The same patterns serve all the sites of a country, and `\+!` all countries. A +E.164 number stored in a directory can be dialed as it is.

**Overlap.** `\+!` also matches national numbers, and has no fixed end. A user dials +12125550123. The national pattern is the best match, but `\+!` could accept more digits, and Unified CM would wait for the end of the interdigit timer. That is why the validated design sets **Urgent Priority** on the national pattern, which has a fixed length. The international pattern keeps the wait; the user can end the number with # if `\+!#` exists.

> **Exam trap.** `+1XXXXXXXXXX`, without the backslash, isn't a +E.164 pattern. The backslash turns the plus sign from a wildcard into a digit to dial.

<!-- section: selection-and-failover | objectives: 3.3.1 -->
## How the exit is chosen, and when the next one is tried

**Inside a route group**, the distribution algorithm sets the starting point:

| Algorithm | First device tried | Typical use |
| --- | --- | --- |
| **Top Down** | Always the first available member of the list | A main trunk and a backup trunk |
| **Circular** | The member after the last one used | Load shared between equal trunks |

**Inside a route list**, the order is fixed. If a device is busy or out of service, Unified CM tries the next member of the route group, then the next group. When all are exhausted, the caller hears a busy tone. For three answers from the far end, clusterwide service parameters decide whether to try the next choice or to stop:

- **Stop Routing on Out of Bandwidth Flag**
- **Stop Routing on User Busy Flag**
- **Stop Routing on Unallocated Number Flag**

If the called person is busy, trying a second trunk only finds the same busy phone. But if one provider answers "unknown number" for a number that another provider can reach, stopping prevents the useful attempt.

**Changing the numbers on the way.** A route list can transform the calling and called numbers separately for **each** route group that it contains. These settings override those of the route pattern. A backup exit often expects another format:

| Route list member | Called number sent |
| --- | --- |
| 1. Trunk group to the other cluster | 4142 (four digits) |
| 2. PSTN route group, when the trunk is down | 14085550142 |

<!-- section: trunks | objectives: 3.3.1 -->
## The SIP trunk at the end of the chain

A **SIP trunk** is the logical link from Unified CM to another system that speaks SIP: a CUBE router towards the provider, a voice gateway, another cluster, Unity Connection. Its destination is an address or a name. Four settings matter for routing.

- **Calling search space of the trunk**: for calls that **come in** through the trunk. It doesn't limit outgoing calls.
- **Device pool**: it can adapt the numbers (chapter 34).
- **Run On All Active Unified CM Nodes**: the trunk is active on every call processing node, so the node of the calling phone sends the call itself, without signaling between nodes. The validated design recommends it on all SIP trunks.
- **SIP profile with OPTIONS ping**: Unified CM sends a SIP OPTIONS request to the destination at regular intervals and learns whether it answers.

Without OPTIONS ping, Unified CM discovers that a destination is dead during a call: it sends the request, waits for a timeout or an error, and only then tries the next member of the route group. With it, Unified CM already knows the state of the trunk, and the trunk page shows it.

**Case.** After a router failure, outside calls still work, but each one starts with a long silence: Unified CM tries the dead trunk first. OPTIONS ping removes the wait.

<!-- section: local-route-group | objectives: 3.3.3 -->
## The local route group

**The problem.** Three sites have their own connection to the PSTN: San Jose, Dallas and Denver. Without a local route group, each site needs its own copy of every pattern, in its own partition, with its own route list. With 40 sites and 5 types of calls, that makes 200 route patterns and 40 route lists.

**The solution.** The route list contains a placeholder, the **local route group**, instead of a real route group. During the call, Unified CM replaces it with the route group written in the **device pool of the calling device**. (A device pool is a set of common settings for a group of devices, usually one per site.)

```text
Route pattern   \+1[2-9]XX[2-9]XXXXXX  -> Route list RL_PSTN
Route list      RL_PSTN: 1. LRG_PSTN_1   2. LRG_PSTN_2

Device pool     LRG_PSTN_1     LRG_PSTN_2
DP_SanJose      RG_SanJose     RG_Dallas
DP_Dallas       RG_Dallas      RG_SanJose
DP_Denver       RG_Denver      RG_Dallas
```

| Caller | First exit | Second exit |
| --- | --- | --- |
| Phone in `DP_SanJose` | Trunk of San Jose | Trunk of Dallas |
| Phone in `DP_Denver` | Trunk of Denver | Trunk of Dallas |

One pattern and one route list serve the three sites. The 40 sites need 5 route patterns and one route list; what is specific to a site is in its device pool.

**Configuration.**

1. Optional: create names in addition to the default one, **Standard Local Route Group**. Here two names give a main exit and a backup.
2. Create the real route groups with the trunks of each site.
3. In each device pool, associate each local route group name with a real route group.
4. Add the local route groups to the route list.
5. Point the route patterns to this route list.

Give a value to **every** name in each device pool: a name left at None offers no exit, and calls can fail. As a safety net, the validated design ends its route lists with the Standard Local Route Group.

**Emergency calls** often have their own route list, which starts with an emergency local route group: the call leaves by the gateway of the caller's site, even if ordinary calls leave by a central trunk.

**Number formats.** With local route groups, the same route list leads to trunks of several providers, and each provider can require its own format. So the numbers can't be adapted in the route pattern or the route list: this moves to the gateway, the trunk or its device pool, with transformation patterns (chapter 34).

> **Exam trap.** The local route group is taken from the device pool of the **calling** device, not from the trunk, the called phone or the route pattern. If a phone leaves by the wrong city, read the phone's device pool first.

<!-- section: diagnosis | objectives: 3.3.1, 3.3.3 -->
## From the symptom to the setting

| Symptom | Likely cause |
| --- | --- |
| Outside calls fail for everybody when one trunk is down, although another exists | The pattern points to one device, or the route list has a single exit |
| One site leaves by the gateway of another site | Wrong local route group in the site's device pool, or phones in the wrong device pool |
| Only the phones of a new site can't call outside | No route group is associated with the local route group in the new device pool |
| The provider receives the number with a 9 in front | The access code isn't discarded |
| National calls start after a wait | `\+!` overlaps, and the national pattern isn't urgent |
| Calls are refused only on the backup exit | It receives a number in the wrong format |

<!-- section: key-points -->
## Key points

- Route pattern, route list, route group, device: the chain gives an order and a backup. A pattern that points to one trunk has neither.
- A device used directly by a route pattern isn't available for a route group.
- The dot says where to cut; **Discard Digits** cuts.
- `\+` matches the plus sign. +E.164 patterns contain no access code.
- Transformations of the route list, set per route group, override those of the route pattern.
- A local route group is replaced, during the call, by the route group of the calling device's device pool: one set of patterns for all the sites.
