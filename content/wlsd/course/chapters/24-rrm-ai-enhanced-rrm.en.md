Radio Resource Management (RRM) chooses the channel, the width and the power of each radio. It can't choose where the access point hangs, how many there are, or which antenna they have. A design therefore has two parts: what you decide once, and what you leave to RRM within limits. This chapter shows where the border is, how to read the result of RRM as evidence about a design, and when AI-Enhanced RRM with Catalyst Center is the better choice. The limits set for each area, with RF profiles, are in chapter 25.

<!-- section: border | objectives: 2.3.1 -->
## What RRM decides, and what the design decides

RRM works with what the access points measure: other access points, noise, interference, and clients with a weak signal.

| Decision | Who takes it | If it is wrong |
| --- | --- | --- |
| Number and position of access points | Design | RRM can't move or add one |
| Antenna, mounting, height | Design | RRM only changes the power |
| Bands and list of allowed channels | Design | RRM shares too few channels |
| Largest channel width | Design | Many cells on the same channel |
| Lowest and highest power | Design (chapter 25) | RRM stops at the limit |
| Channel of each radio | RRM: dynamic channel assignment (DCA) | Corrected at a later run |
| Power of each radio | RRM: transmit power control (TPC) | Corrected at a later run |

TPC uses the signal that access points receive **from each other**, not the signal at the height of the users. Cisco's RRM white paper describes the result: access points may hear each other fine, while clients on the floor have problems. For access points in a corridor, the same paper prefers moving them into the rooms to raising the TPC minimum.

RRM doesn't control the power of the phones either.

> **Exam trap.** "Enable RRM" never answers a missing access point, a wrong antenna or a phone that is too weak. It is an answer when the positions are right and the channels or powers are not.

<!-- section: evidence | objectives: 2.3.1 -->
## Reading the result of RRM as evidence

After some days, the powers and channels that RRM has chosen describe the design. In this course, "level 1" is the highest power, and each following level is lower.

A clinic in the United States asks why calls are poor in two areas. The 5 GHz radios have automatic power, from 5 to 20 dBm, and channels of 80 MHz. DFS channels are forbidden.

```text
Area      APs   Power chosen       Weakest client   Neighbors heard   Channels in use
Wards      18   11 to 14 dBm       -65 dBm          4 to 5            2
Stores      3   20 dBm (maximum)   -80 dBm          0 to 1            2
Lobby      10   5 dBm (minimum)    -52 dBm          9                 2
```

- **Wards**: power in the middle of the range, good signals. Position and number are right.
- **Stores**: the radios are already at the maximum, and clients are still weak. RRM has no correction left. An access point is missing, or the shelves need another antenna.
- **Lobby**: the radios are at the minimum, and each one hears the nine others. RRM asks for less power than it is allowed to use. There are too many radios for this place.

The channels are a second problem. Without DFS, there are two channels of 80 MHz, or nine of 20 MHz:

```text
Lobby, 10 radios    80 MHz: 10 / 2 = 5 radios on each channel
                    20 MHz: 10 / 9 = 1 or 2 radios on each channel
```

RRM had no better plan with 80 MHz. The width is a design error.

| What you see | What it means for the design |
| --- | --- |
| Maximum power and weak clients | Missing access point, wrong antenna or wrong position |
| Minimum power and strong signals everywhere | Too many radios in this band: turn some off, or lower the minimum if the survey permits |
| Same channel on many neighbors | Too few channels, or too wide |
| Channels that change every hour | Unstable neighborhood, or DCA that runs too often |

A survey confirms these readings (chapter 18).

> **Exam trap.** A lobby at minimum power with a perfect signal isn't healthy. The signal hides the co-channel interference.

<!-- section: replacement | objectives: 2.3.1 -->
## Using the power to prepare a 6 GHz replacement

In 6 GHz, the cell is smaller at the same power. Cisco's best practices guide gives a rule for replacing 5 GHz access points with 6 GHz ones:

| Average 5 GHz power level today | Plan |
| --- | --- |
| 3 to 4 | Replace one for one |
| 1 to 2 | Plan 10 to 20 % more access points |

Example: a building has 60 access points, with an average level of 1.6. One for one isn't enough: the present network already uses almost all its power.

```text
60 x 1.10 = 66
60 x 1.20 = 72     -> plan 66 to 72 access points, then survey
```

If somebody fixed the power by hand at level 1, the value shows a setting, not a need. Return to automatic power, wait, then read.

<!-- section: stability | objectives: 2.3.1 -->
## Stability: when RRM may change something

A channel change disturbs clients. The design therefore says **when** RRM may act.

| Requirement | Choice | Reason |
| --- | --- | --- |
| A stable building, no surprise during the day | DCA every 4 to 6 hours, with an anchor time | The default is 10 minutes. The best practices guide advises a longer interval after the network has stabilized |
| New building or new access points | A DCA restart in a maintenance window | The startup mode lasts 100 minutes and changes many channels |
| Strong interference that appears suddenly | Event-driven RRM | It doesn't wait for the next run |
| Venue open for one event | Automatic DCA first, then a frozen channel plan | Nothing moves during the event |

If you make the DCA interval longer, check the interval of flexible radio assignment (FRA). It must be equal to or longer than that of DCA, even when FRA isn't used. DCA at 8 hours with FRA at 1 hour is a flaw; the guide's example uses 8 and 10 hours.

Put two controllers that cover the same building in the same RF group, with the same RF profile settings: the leader calculates with **its own** profile. A mobility group doesn't do this.

> **Exam trap.** An access point fixed by hand on a channel outside the DCA list leaves the RF group calculations.

<!-- section: coverage-holes | objectives: 2.3.1 -->
## Coverage hole detection: a repair, not a design method

Coverage hole detection raises the power of **one** access point when its clients are too weak. Two conditions must be true during 90 seconds: enough failed clients (3 by default) **and** a high enough percentage (25 % by default).

```text
AP   Clients   Below -80 dBm   Percentage   Correction?
A       10           3            30 %      Yes: 3 clients and 30 %
B       30           5            17 %      No: the percentage is too low
C        4           2            50 %      No: fewer than 3 clients
```

Access point B has more unhappy clients than A, and nothing happens.

| Kind of site | Choice |
| --- | --- |
| Offices, hospital, campus | Keep it, with the default values: Cisco says they suit most networks |
| Large public network, stadium | Turn it off. Cells are small and precise, and one louder cell harms the others (chapter 28) |

It never exceeds the maximum power that you have set, it can't help clients that aren't able to transmit louder, and a louder access point creates more interference.

> **Exam trap.** If coverage hole detection acts every day in the same place, the finding is a design fault. Add or move an access point.

<!-- section: ai-choice | objectives: 2.3.1 -->
## When AI-Enhanced RRM is the right choice

Standard RRM looks at the last minutes. AI-Enhanced RRM uses the history of each building, calculated in Cisco's cloud. It can wait until the evening for a change that isn't urgent.

| Requirement or constraint | Standard RRM | AI-Enhanced RRM |
| --- | --- | --- |
| No data to a cloud service | Yes | **No**: Cisco AI Analytics Cloud calculates |
| No Catalyst Center | Yes | **No**: it is required |
| Changes avoided during busy hours, for each site | Only with intervals and anchor times | Yes: busy hour and sensitivity |
| Advice on width, density or power, with a simulation | No | Yes: insights and simulator |
| Too few access points | Doesn't correct it | Doesn't correct it either, but can show it |

Conditions to check in the design:

- **Versions.** At least Catalyst Center 2.3.3.7 and IOS XE 17.7.1. Recent controllers and access points need later releases: read the table of the deployment guide.
- **One method per controller.** All the buildings of a controller must be selected together. A building left out doesn't return to standard RRM: its access points receive no RRM service and keep default values.
- **Automatic mode.** Channel and power must be in global mode, not fixed by hand.
- **Time zone of each site.** The default is UTC. A busy hour in the wrong time zone protects the night.
- **Maintenance window.** Applying or changing the profile makes the access points reconnect.

The urgent functions stay on the controller: coverage hole detection, the reaction to radar, and optimized roaming.

> **Exam trap.** A company has buildings A, B and C on one controller, and wants to test AI-Enhanced RRM in A only. That plan leaves B and C without RRM. Test with a controller that serves only the pilot building, or select all three.

<!-- section: ai-case | objectives: 2.3.1 -->
## A case: four campuses, one choice

A university has four campuses. Each one has its own Catalyst 9800 with IOS XE 17.18, and Catalyst Center manages them all. The three teaching campuses want no channel change during lectures, unless it is indispensable, and advice on the density of access points. The fourth is a research site: its data may not go to a cloud.

| Proposal | Verdict |
| --- | --- |
| AI-Enhanced RRM on the four campuses | Breaks the rule of the research site |
| Standard RRM everywhere, DCA every 10 minutes | Permits changes during lectures |
| Fixed channels and powers everywhere | No reaction to a new neighbor, and no advice |
| **AI-Enhanced RRM on three controllers, standard RRM with a long interval on the fourth** | Meets all the requirements: the border follows the controllers |

For the three campuses, the **sensitivity** during the busy hour gives the first requirement:

- **Low**: only crucial changes, such as radar, a jammer or strong persistent interference. The others wait until the end of the busy hour.
- **Medium** (default): fewer changes than high.
- **High**: a change whenever the plan can be better, as always outside the busy hour.

"Unless it is indispensable" describes **low**.

The order of the work:

1. Correct the design: positions, antennas, width and channel list.
2. Run DCA on all bands, so that the starting plan is good.
3. Create one AI RF profile for each building, with its busy hour, and set the time zone of the site.
4. Select all the buildings of the controller, and apply the profile in a maintenance window.
5. Leave about a week of learning before you judge the insights.
6. Try a proposed change in the simulator, one band at a time, then decide.

An insight is a proposal. Compare it with your own measurements before you apply it.

<!-- section: key-points -->
## Key points

- The design gives positions, antennas, bands, widths and limits. RRM optimizes channel and power inside them.
- TPC listens to access points, not to clients on the floor.
- Maximum power and weak clients: something is missing. Minimum power and strong signals: too many radios.
- Before 6 GHz: average level 3 to 4, one for one; 1 to 2, 10 to 20 % more.
- Longer DCA interval once stable, FRA interval at least equal, restarts in a maintenance window.
- Coverage holes need the number and the percentage. Off in large public networks.
- AI-Enhanced RRM needs Catalyst Center, the cloud, and all the buildings of a controller. It respects busy hours, and it doesn't add an access point.
