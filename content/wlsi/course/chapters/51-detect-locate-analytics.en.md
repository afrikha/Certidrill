Chapters 41 to 43 put devices on a map. This chapter uses the result. Two families of services read the same positions and answer different questions. **Detect and Locate** answers "where is this device, now or on Tuesday?". **Analytics** answers "how many people come, when, and how long do they stay?". Most errors come from using one for the other's question, or from reading a number without knowing which devices were removed before the count.

<!-- section: two-questions | objectives: 5.1.1, 5.1.2 -->
## One device or a crowd

| | Detect and Locate | Analytics |
| --- | --- | --- |
| Subject | **One** device, or the devices on a floor now | **Groups** of visitors |
| Result | X and Y on a floor, path, history | Numbers, trends, distributions, comparisons |
| Time | Now, or a day in the last 30 days | Periods: today, last week, this year, custom |
| Typical user | Operations, security, help desk | Store manager, facilities, marketing |
| On CMX | Service **Detect & Locate** | Service **Analytics** |
| In Cisco Spaces | App **Detect and Locate** | App **Location Analytics**, with neighbors described below |

Analytics comes **after** location. A device that the location service filters out is absent from both. If you exclude probing clients to clean the map, you also remove every passer-by from the visitor counts.

> **Exam trap.** "The visitor numbers fell by 70 % on the day when an administrator changed the tracking filters" isn't a commercial problem. Check *Exclude probing only clients*, the RSSI cutoff and the SSID filter of the location service before you look at the reports.

<!-- section: detect-locate-use | objectives: 5.1.1 -->
## Detect and Locate: the tasks it solves

| Requirement | On CMX | In Cisco Spaces |
| --- | --- | --- |
| Find a device from its MAC address | Search on the **Activity Map**: whole hierarchy for a MAC address, but only the **current floor** for a user name, SSID, IP address or manufacturer | **Global search**: MAC, IP address, user name, SSID, manufacturer, label |
| See where it was | **Client Playback**, one client at a time | **Client History**: timeline of 24 hours, calendar of 30 days |
| See where people gather now | **Heatmap** on the floor | Heatmap, and clusters that open when you zoom in |
| Know which access points serve or hear a client | Click on the client: blue and red lines | Details of the client |
| Check that access points report | State of the access point on the map | **Deployment Information** |
| Send positions to another application | Notifications and API | **Northbound notifications** and API |

Details that decide:

- In Cisco Spaces, the search accepts approximate values for most fields, but an **incomplete MAC address** finds nothing. The *label* must be exact.
- A search by MAC address can go on in the **location history** when the device has left.
- On the CMX map, an access point is a circle with the number of its connected clients. A **red circle with a hyphen** is an inactive access point: often no device has been heard there, for example at night, or the controller connection is down.
- The refresh rate of the CMX map (5 seconds by default, 1 to 30) changes only the screen. It doesn't make devices transmit more often, and it is lost when you leave the page.
- **Northbound notifications** have four types: *Association*, *Absence* (a client or an RFID tag undetected for more than 15 minutes), *Location Update* and *In/Out*. The receiver must use HTTP or HTTPS.

With **CMX tethering**, positions are calculated by CMX, and Cisco Spaces displays clients and tags. If a position is wrong, look for the cause **on CMX**. Cisco also says not to compare the device counts of the two products.

<!-- section: floor-elements | objectives: 5.1.1 -->
## Zones and regions: two different tools

These drawings look alike on a floor plan. Their effects don't.

| | Zone | Inclusion region | Exclusion region |
| --- | --- | --- | --- |
| Purpose | Name a part of the floor: *Cash desks*, *Emergency* | The area where devices can be | An area where tracking isn't needed: a void, a closed room |
| Changes the calculated position? | **No** | Yes | Yes |
| Used by analytics | **Yes**: counts per zone, paths | No | No: devices there are ignored |
| Number per floor | Several; they can't overlap in the CMX editor | **One**. Without one, CMX uses the size of the floor | Several, inside the inclusion region |
| Color on CMX | Chosen in the map editor | Green | Gray |
| Where it is drawn for CMX | In the zone editor of CMX | In the source of the maps | Same |

The Activity Map of CMX only displays the regions. The 11.1.1 guide contradicts itself on the rest: one page says that CMX can't modify them, another describes how to draw them under **Manage > Locations**. Drawing them in the source of the maps fits both.

A case: a shopping center has an open atrium three floors high. Clients are drawn in the middle of the void on level 2. A zone called *Atrium* would only count them. An **exclusion region** tells the engine that nobody can stand there.

The opposite case: marketing wants the number of visitors at the cash desks. No region helps. Draw a **zone**, then select it in a report. Draw it before the campaign starts.

<!-- section: vocabulary | objectives: 5.1.2 -->
## The vocabulary of the numbers

| Term | Meaning |
| --- | --- |
| **Visitor** | A unique device in the chosen period and place |
| **Visit** | One stay. A visitor who comes three times makes three visits |
| **Dwell time** | Time spent in the place |
| **New visitor** | Seen for the first time |
| **Repeat visitor** | Recognized from an earlier visit |
| **Daily average** (Cisco Spaces) | Sum of the daily counts, divided by the number of days |

A worked example over three days. A shop counts 200, 220 and 180 visitors. The daily average is (200 + 220 + 180) / 3 = **200**. The number of unique visitors over the three days isn't 600: a person who came every day is in all three daily counts, and is one visitor.

The engine recognizes a *device*, not a person. A phone that changes its MAC address becomes a new visitor. A person with a phone and a laptop can be two.

<!-- section: dwell-filter | objectives: 5.1.2 -->
## Dwell time filters: why two reports disagree

Both products remove some stays before they count, but not the same ones:

| | CMX Analytics (default) | Cisco Spaces: Location Analytics |
| --- | --- | --- |
| Too short, removed | Less than **5 minutes** | Less than **5 minutes** |
| Too long, removed | More than **8 hours** | More than **1,440 minutes** (24 hours) |
| Reason | Passers-by, and devices that never leave | Same |
| Change it | **Dwell Threshold** in the report | — |

Six devices were heard in a shop on one day:

| Device | Stay | CMX default | Cisco Spaces |
| --- | --- | --- | --- |
| Passer-by | 3 min | Removed | Removed |
| Visitor 1 | 12 min | Counted | Counted |
| Visitor 2 | 25 min | Counted | Counted |
| Visitor 3 | 40 min | Counted | Counted |
| Visitor 4 | 90 min | Counted | Counted |
| Security guard | 610 min | **Removed** (more than 480) | **Counted** |

CMX reports 4 visitors and an average of (12 + 25 + 40 + 90) / 4 = **42 minutes**. Cisco Spaces reports 5 and (167 + 610) / 5 = **155 minutes**. Both are right. One employee is enough to move the average, so look at the **distribution**, not only at the average.

On CMX, the widget **Dwell Time Breakdown** isn't affected by the dwell filter. It would show all six devices in its fixed ranges: 0–5, 5–20, 20–60, 60–120 and more than 120 minutes. It gives 1, 1, 2, 1 and 1.

> **Exam trap.** Two widgets of one CMX report with different totals aren't a bug. The dwell threshold applies to *Visitors* and *Average Dwell Time*, not to *Dwell Time Breakdown*.

To remove employees properly, don't play with durations. Exclude the **SSID** of the staff in the analytics settings. An SSID excluded in the *location* service leaves the reports too, but its clients also leave the map.

<!-- section: cmx-analytics | objectives: 5.1.2 -->
## Building a report on CMX

A customized report needs three choices: a **focus area** (campus, building, floor, zone or zone tag), a **period**, and up to **nine widgets**.

| Widget | Question |
| --- | --- |
| **Visitors** | How many, and what share of new and repeat visitors? |
| **Average Dwell Time** | How long do they stay? |
| **Dwell Time Breakdown** | How many stay 5, 20 or 60 minutes? |
| **Wi-Fi Adoption** | How many **connect**, and how many only probe? |

A device is *associated* when it connected at least once during the period of the report, even for a short part of its stay. Each widget can also be limited to associated or to probing devices. The **Realtime** report is separate: its focus area is one floor, with up to three widgets. The analytics **Heatmap** shows a chosen date, and can replay it: red is a high concentration, blue a low one.

If one report covers several zones, a visitor who crosses two of them can be counted **twice**. Cisco's solution: give these zones the same **tag** and report on the tag.

Raw analytics data is kept for **365 days** by default, and client history for 30 days. So "how many visitors last November?" can be answered in the summer. "Where was this phone last November?" can't.

<!-- section: spaces-analytics | objectives: 5.1.2 -->
## Location Analytics and its neighbors in Cisco Spaces

**Location Analytics** opens on an overview: visitors, visits, average dwell time and their trends, for all locations and SSIDs, over the last **365 days**. Change the period before you quote a number. Then:

- **Compare** two locations, two periods or two SSIDs side by side;
- build **custom reports** with several widgets, viewed by day, hour of day, week or day of week;
- use the **Path** report to see from which floor or zone visitors go to the next one.

Some filters (floor, zone, SSID) and the Path report depend on the subscription.

Choose the app from the question:

| Question | App |
| --- | --- |
| How many people are in the building **right now**? Warn me above a density | **Live Occupancy** (formerly Right Now), with density rules |
| How many visits last month, per floor and hour? | **Location Analytics** |
| Do visitors go from the entrance to the café? | **Location Analytics**, Path report |
| How do we compare with our industry? | **Visitor Trends** (formerly Behavior Metrics) |
| Did the new entrance change anything? | **Impact Analysis**: before and after |
| Where is this device? | **Detect and Locate** |

> **Exam trap.** Detect and Locate can count the devices on a floor, so it looks like an occupancy tool. A requirement with a *threshold and a notification about density* is Live Occupancy.

Don't compare a report of Cisco Spaces with the client count of the controller. The controller counts associated clients. Location Analytics removes the shortest and the longest stays. The guide of Detect and Locate gives the same warning for its own counts: Cisco Spaces needs a probe at least every five minutes, the controller doesn't.

<!-- section: key-points -->
## Key points

- Detect and Locate: one device, now or in the last 30 days. Analytics: groups, over periods.
- Analytics counts only what the location service kept: filters change both.
- A zone names and counts; an exclusion region changes positions.
- With CMX tethering, a wrong position is troubleshot on CMX.
- A visitor is a unique device, a visit is a stay.
- CMX removes stays under 5 minutes and over 8 hours by default; Cisco Spaces under 5 minutes and over 24 hours.
- Dwell Time Breakdown ignores the dwell filter.
- Several zones in one CMX report can count a visitor twice: use a zone tag.
- Live Occupancy for now, Visitor Trends against the industry, Impact Analysis for before and after.
