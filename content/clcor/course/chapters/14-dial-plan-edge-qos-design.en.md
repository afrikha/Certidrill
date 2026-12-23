A design document for a collaboration system answers three questions about every call. What does the system make of the dialed number? Which device does the call cross when it leaves the company? How does the network protect the voice when a link is full? This chapter stays at design level, on premises: chapters 31 to 35 configure call routing, 41 to 43 CUBE, 62 and 63 QoS.

<!-- section: dial-plan-goals | objectives: 1.1.7 -->
## What a dial plan has to decide

A **dial plan** is the set of rules that connects what people dial to where the call goes. Cisco's Preferred Architecture splits the work into four parts:

| Part | Question | Recommended answer |
| --- | --- | --- |
| Dialing habits | What may a user dial? | List them all first: extension, other site, outside number, emergency, address such as `ana@example.com` |
| Endpoint addressing | What is the one real number of each phone? | The full public number in **+E.164** format |
| Routing | How does a habit reach the destination? | Every habit is translated to +E.164, then routed once |
| Classes of service | Who may call what? | Partitions and calling search spaces |

**+E.164** is the international number with a leading `+` (chapter 11), for example `+19195550142`. As the directory number of a phone, it has several benefits:

- It is unique, so there is no private numbering scheme to maintain for these phones.
- The caller ID is correct inside and outside the cluster.
- A contact stored in +E.164 in the directory can be dialed as it is.
- If the WAN fails or is full, the same number works through the PSTN.

A lobby phone or a door phone often has no public number. Cisco recommends an **enterprise-specific number (ESN)** for it: an access code, a site code, then the extension. It also gives the other phones a short form for calls between sites.

A SIP URI such as `ana@example.com` can be added to a directory number as an **alias**. It suits video systems and calls between companies.

<!-- section: numbering-example | objectives: 1.1.7 -->
## A worked example: two sites, three habits, one format

A logistics company has a site in Raleigh and one in Dallas. Both use extensions 0100 to 0199, the last four digits of their public numbers.

| | Raleigh | Dallas |
| --- | --- | --- |
| Public range | +1 919 555 0100 to 0199 | +1 972 555 0100 to 0199 |
| Site code | 191 | 197 |
| ESN range (8 + site code + extension) | 8 191 0100 to 0199 | 8 197 0100 to 0199 |

A user in Raleigh reaches the phone `+19195550142` in several ways. Each habit is a **translation pattern**, an object that rewrites the number and then routes the call again (chapter 34):

```text
Dialed         Pattern                Partition       Becomes
0142           01XX                   RAL_Intra       +19195550142
81910142       819101XX               ESN             +19195550142
919195550142   9.1[2-9]XX[2-9]XXXXXX  US_to_E164      +19195550142
+19195550142   (directory number)     DN              no change
```

`X` is any digit. In the third pattern, the dot marks the end of the access code 9: everything before it is removed, and `+` is added. Three design rules are visible:

- **The short form belongs to one site.** 0142 exists in Raleigh and in Dallas, so `01XX` sits in a partition of its own per site. The ESN and the +E.164 number are unique in the whole company, so one shared partition is enough.
- **Habits must not overlap.** Here the first digit is enough to separate them: 0 for an extension, 8 for another site, 9 for outside, `+` for a number from the directory.
- **Routing sees one format only.** A new site adds its habits and changes no route.

Suppose the next site wants extensions 9100 to 9199. Extension 9115 begins with 911, the emergency number in the United States. In Cisco's validated design the emergency pattern is urgent: the call leaves after 911, without waiting for the last digit. Choose another range.

**On the way out**, the number goes back to the form that the provider wants. This happens at the gateway or trunk, not in the route pattern, because one route can use several gateways with different needs. **On the way in**, the called number is changed to +E.164 as soon as it enters the cluster. This is *globalized call routing* (chapter 34).

> **Exam trap.** A design with a new route for every pair of sites becomes unmanageable. The answer is +E.164 directory numbers, with the short habits as translation patterns on top.

<!-- section: classes-of-service-clusters | objectives: 1.1.7 -->
## Classes of service and several clusters

A **partition** is a group of numbers and patterns. A **calling search space (CSS)** is the list of partitions that a caller may reach (chapter 32). A class of service is simply a CSS that contains more or fewer partitions:

| CSS (Raleigh) | DN, ESN, RAL_Intra, US_to_E164 | Emergency | National numbers | International numbers |
| --- | --- | --- | --- | --- |
| Internal: lobby | Yes | Yes | No | No |
| National: staff | Yes | Yes | Yes | No |
| International: managers | Yes | Yes | Yes | Yes |
| Gateway: calls from the PSTN | DN only | No | No | No |

The partition of the short extensions differs at each site, so each site needs its own CSS for each class: three classes at two sites make six CSSs. Keep few classes. The last row is a security decision: a call from the PSTN finds no route back to the PSTN (toll fraud, chapter 35).

**Several clusters** are connected with a full mesh of SIP trunks. With four or more, Cisco recommends a central **Session Management Edition** cluster that holds the dial plan and the trunks. **Global Dial Plan Replication** lets each cluster advertise its +E.164 numbers, ESNs and URIs to the others.

For the same ideas in Webex Calling, see chapters 51 to 54.

<!-- section: edge-devices | objectives: 1.2.1 -->
## Three doors out of the company

An **edge device** stands between the company network and a network that the company doesn't control. There are three kinds:

| Device | Who is on the other side | What it carries |
| --- | --- | --- |
| **PSTN gateway** (IOS XE router with voice interfaces) | Telephone company, on physical circuits such as ISDN PRI | Circuit voice, converted to IP |
| **CUBE** (software function of an IOS XE router) | Telephone provider or Webex Calling, on a **SIP trunk** over IP | IP voice on both sides |
| **Expressway** (a pair of servers, C and E) | The **Internet**: remote workers, other companies | Registration and calls through the firewall |

**CUBE**, the Cisco Unified Border Element, is Cisco's **session border controller**. It ends the SIP session and the media on one side and starts new ones on the other. This mode, *media flow-through*, is recommended for connections outside the company. Inside, with *media flow-around*, the media can go directly between the endpoints. CUBE brings:

- **Demarcation**: a clear border between the company and the provider.
- **Interworking**: two different sets of SIP habits, DTMF methods (the keypad tones), codecs, encrypted media inside and plain media outside, or two networks with overlapping addresses.
- **Topology hiding**: the provider sees the address of CUBE, not those of the phones.

Its protections against fraud are a **trusted IP address list** and explicit inbound and outbound dial peers (chapter 41). Cisco also recommends access lists and protection against telephony denial of service. CUBE stands in the **DMZ**, the network zone between the inside and the Internet, and works as an active/standby pair when redundancy is required.

> **Exam trap.** Physical circuits need a voice gateway; a SIP trunk to a provider needs CUBE. One router can do both jobs.

<!-- section: expressway | objectives: 1.2.1 -->
## Expressway: how a phone at home registers without a VPN

Expressway works as a pair, because a company firewall normally refuses connections that start on the Internet.

| | Expressway-C (control) | Expressway-E (edge) |
| --- | --- | --- |
| Place | Inside the network | DMZ, reachable from the Internet |
| Traversal role | **Client**: connects outward to Expressway-E | **Server**: waits for Expressway-C |
| Talks to | Unified CM, IM and Presence, Unity Connection | Remote devices, other companies, public DNS |
| Certificate | Trusted by Expressway-E and Unified CM | Signed by a **public CA** |

The connection between them is the **traversal zone**. Expressway-C opens it from the inside, and requests from the Internet come back through it, so the internal firewall needs no inbound port. For remote devices the zone type is **Unified Communications traversal**: SIP over TLS, certificate check on, media encryption forced.

**Mobile and remote access (MRA)** uses this path. A phone or Webex App on the Internet looks up the DNS service record `_collab-edge._tls.example.com`, connects to Expressway-E, and registers to **Unified CM**. Up to Expressway, TLS protects the SIP signaling, the configuration (HTTPS) and the messages, and SRTP protects voice and video.

Points that decide a question:

- Expressway is **not** the call control. The phone is in Unified CM, with its directory number and its CSS, like a phone in the office.
- Media also crosses Expressway, unless ICE finds a direct path between the devices. It is always encrypted between the device and Expressway-C. The link from Expressway-C to Unified CM can be secure or not.
- The devices need no VPN. Cisco doesn't support a VPN link between Expressway-C and Unified CM, or one NAT address shared by Expressway-C and Expressway-E.

The second use is **business-to-business calling**: a user dials `reception@example.net`, and Expressway-E finds the other company in public DNS. Cisco advises separate pairs for MRA and for business-to-business calls, or one cluster for both when the load allows it. Expressway-E also receives fraudulent call attempts from the Internet: rules in **Call Processing Language** reject them.

> **Exam trap.** Remote phones need access to Unified CM without VPN: Expressway, not CUBE. A provider delivers PSTN calls over IP: CUBE, not Expressway.

<!-- section: qos-design | objectives: 1.1.9 -->
## The QoS design in one table

Voice needs little bandwidth, but it can't wait. The design has four phases: **identify and mark** traffic, **queue** it, **limit** what enters the network, then **monitor**. The markings of Cisco's design guides:

| Traffic | Marking (DSCP) | Treatment on a WAN link |
| --- | --- | --- |
| **All audio** | EF (46) | Strict priority queue with a limit |
| Video from desk and room systems | AF41 (34) | Queue with guaranteed bandwidth |
| **Opportunistic** video: soft clients, MRA, edge | AF42 (36) | Same queue, dropped earlier |
| Call signaling | CS3 (24) | Small guaranteed bandwidth |

Three choices behind this table:

- **Audio is protected first**, also the audio of a video call: a blurred image is acceptable for a few seconds, missing words aren't.
- **Two video classes share one queue.** When the link is full, the queue drops AF42 before AF41. Soft clients lower their bit rate, and rooms keep their quality. If a provider can't support AF42, all video can use AF41, but this advantage is lost.
- **Mark at the edge.** The access switch marks the traffic, because a computer can put any value in its own packets (chapter 62).

If a priority queue has room for ten calls, the eleventh harms all eleven. **Call admission control** refuses it before it starts. On Unified CM, *Enhanced Locations* describes sites and the links between them, with one amount of bandwidth for audio and one for video. A refused call can take the PSTN with its +E.164 number.

**The Internet has no QoS.** For remote workers, the design counts on media that resists loss and adapts its bit rate.

> **Exam trap.** Audio in the office is bad whenever many video calls run, and both have the same marking. More bandwidth hides the fault for a time. The design answer is to separate them: audio in EF, video in AF41 or AF42.

<!-- section: key-points -->
## Key points

- Directory numbers in +E.164; every other dialing habit is a translation pattern that leads to this format. No public number: ESN.
- Dialing habits must not overlap, above all with the emergency number.
- Class of service = CSS. Number of CSSs = sites × classes. Calls from the PSTN reach directory numbers only.
- Physical circuits: voice gateway. SIP trunk to a provider: CUBE, with demarcation, interworking and topology hiding. Internet: Expressway.
- Expressway-C is inside and is the traversal client; Expressway-E is in the DMZ and is the traversal server. MRA phones register to Unified CM, without VPN.
- Audio EF, room and desk video AF41, opportunistic video AF42, signaling CS3. Queues protect calls; admission control limits their number.
