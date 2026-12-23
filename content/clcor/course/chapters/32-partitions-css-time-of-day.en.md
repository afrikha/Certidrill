Chapter 31 explained how Cisco Unified Communications Manager (Unified CM) compares the dialed digits with its patterns. This chapter explains which patterns it is allowed to compare. Two objects decide: the **partition**, a group in which you put patterns, and the **calling search space** (CSS), the list of partitions that a caller may search. A third object, the **time schedule**, opens and closes a partition at certain hours. All of it is on-premises, on Unified CM 15.

<!-- section: partition-and-css | objectives: 3.3.5 -->
## A partition is a lock, a CSS is a key ring

Every number that can be called is a pattern: a directory number (the number of a phone line), a route pattern (a door to the outside, chapter 33), a translation pattern (chapter 34) or a hunt pilot (a number that rings a group of phones).

| Object | What it contains | Placed on | Question it answers |
| --- | --- | --- | --- |
| Partition | Patterns that should have the same reachability | The called side: directory numbers, route patterns, translation patterns, hunt pilots, URIs | Who needs a key to reach this number? |
| Calling search space | An ordered list of partitions | The calling side: a line, a phone, a gateway, a trunk | Which numbers may this caller try? |

A call can match a pattern only if the partition of the **pattern** is in the CSS of the **caller**. The partition of the caller plays no part in this check.

**Case.** A lobby phone must not call the director. The director's line is in the partition `PT_Executives`. The assistant's CSS contains `PT_Internal` and `PT_Executives`; the lobby phone's CSS contains `PT_Internal` only. The assistant reaches the director. From the lobby phone, no pattern matches, and the caller hears the reorder tone (a fast busy tone).

**The partition called None.** A pattern without a partition is in the null partition, displayed as `<None>`. Any device can reach what is left there, even a device whose CSS doesn't mention it. Cisco recommends leaving no dial plan entry in it.

> **Exam trap.** Moving a line to another partition changes who can call **it**, not whom it can call. To change what a phone may dial, change its CSS, or the partitions that the CSS contains.

<!-- section: search-order | objectives: 3.3.5 -->
## Best match first, order second

A CSS is an ordered list, but the order is not a "first partition that matches wins" rule. Unified CM works in this sequence:

1. It keeps only the partitions of the caller's CSS, and adds the null partition at the end.
2. In each partition, it looks for the pattern that best matches the dialed digits.
3. Among these results, it takes the **best match** (chapter 31: the pattern that covers the fewest numbers).
4. Only if two partitions give **equal** matches does it take the partition listed first.

Exhibit: the caller's CSS is `PT_Site`, then `PT_Sales`.

```text
Pattern    Partition    Destination
41XX       PT_Site      Phones of the site
410X       PT_Sales     Sales hunt pilot
4105       PT_Lab       Test phone
4188       PT_Site      Help desk
4188       PT_Sales     Sales manager
```

| Digits dialed | Candidates | Result | Reason |
| --- | --- | --- | --- |
| 4142 | `41XX` | Phones of the site | Only match |
| 4105 | `41XX`, `410X` | Sales hunt pilot | `410X` covers 10 numbers and `41XX` covers 100; the order isn't used |
| 4188 | `41XX`, `4188` twice | Help desk | The two `4188` are equal, and `PT_Site` is listed first |

The pattern `4105` in `PT_Lab` would be the best match, but its partition isn't in the CSS.

Equal patterns in two partitions of one CSS make a dial plan hard to predict. Avoid them, except when the order is the purpose, as in the time-of-day designs below.

> **Exam trap.** "The partition is listed first" is a wrong reason as long as another partition holds a closer match. Compare the patterns first; look at the order only when they are equal.

<!-- section: line-and-device-css | objectives: 3.3.5 -->
## Line CSS and device CSS

An IP phone has two places for a CSS: the **device** (the phone) and the **line** (the directory number on the phone). When both are set, Unified CM joins them into one list, and the line CSS comes **before** the device CSS.

- The phone can reach the partitions of **both** lists. A restrictive line CSS removes nothing from the device CSS.
- For equal patterns, the line wins, because its partitions are listed first.

The second point allows a classic design. The device CSS opens the calls that the site offers. The line CSS contains a pattern, set to **Block this pattern**, for what this user may not dial.

```text
Line CSS     PT_Block_Intl     9011.!      Block this pattern
Device CSS   PT_Internal       41XX        Phones of the site
             PT_PSTN           9011.!      Route list RL_PSTN
             PT_PSTN           9.1[2-9]XX[2-9]XXXXXX   Route list RL_PSTN
```

For 9011 and a foreign number, the two `9011.!` patterns are equal, the line partition is first, and the call is blocked. National calls still work.

The weak point: somebody adds `901144!` to `PT_PSTN` for one country. For its numbers, this pattern is a closer match than `9011.!`, so it wins although it is in the device CSS, and the call leaves. A block must be at least as precise as the pattern that it must stop.

Cisco's validated design does it another way: the **line CSS alone** defines what the user may call, with one CSS per site and class. The device CSS keeps only what everybody needs, such as the emergency numbers. This also suits Extension Mobility (signing in on a shared phone): the line CSS follows the user, and the device CSS, with the local emergency numbers, stays with the phone.

> **Exam tip.** To solve a CSS question, write one list: the line partitions, the device partitions, then the null partition. Cross out the partitions that are closed at that hour. Then look for the best match.

<!-- section: class-of-service | objectives: 3.3.5 -->
## Building classes of service

A **class of service** is a level of calling rights: internal only, national, international. You build it in three steps: one partition per type of destination, one CSS per class, then the CSS on the lines.

| Partition | Content | CSS Internal | CSS National | CSS International |
| --- | --- | --- | --- | --- |
| `PT_Internal` | Directory numbers | yes | yes | yes |
| `PT_Emergency` | Emergency route patterns | yes | yes | yes |
| `PT_PSTN_National` | National route patterns | | yes | yes |
| `PT_PSTN_Intl` | International route patterns | | | yes |

If national and international patterns shared one partition, no CSS could separate them.

Other objects have a CSS too:

- **Gateway or trunk**: its CSS applies to calls that **arrive** through it. It should reach the internal numbers, not the outside patterns (chapter 35).
- **Translation pattern**: its own CSS is used for the second search (chapter 34).
- **Call forwarding**: each type of forwarding has its own CSS. A user can dial a mobile number, and the forwarding to the same number fails.

A **pickup group** lets its members answer the ringing phone of a colleague. If the group number is in a partition, each member's CSS must contain this partition.

<!-- section: time-of-day | objectives: 3.3.4 -->
## Time-of-day routing: periods, schedules, partitions

Time-of-day routing decides when a partition can receive calls. Three objects are linked in this order:

1. A **time period** has a start time, an end time and a repetition: days of the week, or a date in the year.
2. A **time schedule** groups one or more time periods. A period can be used in several schedules.
3. The **partition** receives the schedule in its **Time Schedule** field.

While the schedule is active, the partition is searched normally. Outside it, the partition is left out of the search, as if it weren't in the CSS. With **None**, the partition is always active. Two consequences:

- for calls to a hunt pilot, only the schedule of the pilot's partition counts, not those of the member lines;
- if a phone is forwarded to a number whose partition is now closed, the caller hears a fast busy tone.

The end time of a period must be later than its start time, so a period can't cross midnight. A night from 22:00 to 06:00, Monday to Friday evenings, needs two periods: 22:00 to 24:00 from Monday to Friday, and 00:00 to 06:00 from **Tuesday to Saturday**, because the night that starts on Friday ends on Saturday.

**Time zone.** The partition also says which clock is compared with the schedule:

| Setting | Clock used | Good for |
| --- | --- | --- |
| **Originating Device** | The time zone of the calling device | A rule about the caller: no international calls after office hours, at every site |
| **Specific Time Zone** | The zone that you select | A rule about the destination: a help desk in one city |

**Case.** A help desk in Chicago opens at 08:00, Chicago time. A colleague in New York calls at 08:30, New York time; it is 07:30 in Chicago. With **Originating Device**, the partition is open for this caller, and the phone rings in an empty room. With **Specific Time Zone** set to Chicago, the partition is closed, and the caller gets the night answer.

> **Exam trap.** The schedule is attached to the **partition**, never to the CSS, the route pattern or the phone. To limit one route pattern by the hour, put it in its own partition.

<!-- section: time-of-day-design | objectives: 3.3.4 -->
## Two designs for a day and night number

A support number, 4100, must ring the agents from 08:00 to 18:00, Monday to Friday, and go to voicemail the rest of the time. In both designs, the number exists twice, in two partitions of the callers' CSS.

**Design 1: two opposite schedules.** Every hour of the week must belong to one of them.

| Partition | Destination of 4100 | Periods of the schedule | Hours per week |
| --- | --- | --- | --- |
| `PT_Open` | Agents | 08:00 to 18:00, Monday to Friday | 50 |
| `PT_Closed` | Voicemail | 00:00 to 08:00 and 18:00 to 24:00, Monday to Friday; 00:00 to 24:00, Saturday and Sunday | 118 |

50 and 118 make 168, the number of hours in a week. If the weekend is forgotten, both partitions are closed on Saturday: 4100 matches nothing, and callers hear the reorder tone.

**Design 2: a schedule and a permanent fallback.** `PT_Open` has the schedule and is listed **first** in the CSS. `PT_Always`, with the schedule **None**, is listed second and sends 4100 to voicemail. During office hours, the two matches are equal and the first partition wins. At any other time, only the second is searched. No hour can be forgotten, but the order matters: if the two partitions are reversed, all calls go to voicemail.

For public holidays, add a partition `PT_Holiday`, open only on these dates, at the top of the CSS.

The same tool limits outgoing calls: international route patterns in a partition that is open during office hours can't be used at night from an unattended phone.

<!-- section: diagnosis | objectives: 3.3.5, 3.3.4 -->
## From the symptom to the setting

| Symptom | Likely cause | What to check |
| --- | --- | --- |
| Reorder tone for one destination, for one group of users | The partition of the pattern is missing from their CSS | Line CSS and device CSS of a phone of the group |
| Everybody can call a number that should be protected | The number is in the null partition | Partition of the pattern |
| A restricted user still makes international calls | The device CSS contains the international partition, or a closer pattern beats the block | Both lists together |
| The call works in the morning and fails in the evening | The partition has a time schedule | Schedule, periods, time zone |
| Direct dialing works, forwarding to the same number fails | The CSS of the forwarding | Forwarding settings of the line |

In the call trace of Unified CM, the field `pss` of the digit analysis line lists the partitions that were searched, and `NoPotentialMatchesExist` says that no pattern can match. Dialed Number Analyzer (chapter 36) needs no call.

<!-- section: key-points -->
## Key points

- The partition is on the called side, the CSS on the calling side. A call matches only if the pattern's partition is in the caller's CSS.
- Any device can reach the null partition; it is always searched last.
- Best match first; the order of partitions only breaks ties.
- Line CSS and device CSS are added together, line first. A restrictive line CSS doesn't cancel the device CSS.
- Time period, then time schedule, then partition. **None** means always active.
- A period can't cross midnight. At an hour that no schedule covers, the number matches nothing.
- **Originating Device** follows the caller's clock, **Specific Time Zone** a fixed one.
