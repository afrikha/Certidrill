A regional clinic group has a main hospital, eleven small clinics and many nurses who work on the road. It wants one phone system with internal numbers, outside calls, voicemail and video. This chapter first defines the words of telephony, once for the whole course. Then it uses them to compare the three families of Cisco solutions: on-premises, cloud and hybrid.

<!-- section: telephone-words | objectives: 1.1.1 -->
## The words of a telephone system

When a nurse dials 2145, the phone asks a server what to do. That server is the **call control**: it registers the phones, decides where each call goes and allows or refuses it. An older name for a private company system is **PBX** (private branch exchange).

| Term | Meaning | At the clinic |
| --- | --- | --- |
| Endpoint | Anything that can make or receive a call: desk phone, video device, application on a computer | The desk phone in room 12, the Webex App on a laptop |
| Registration | The endpoint identifies itself to call control, which then knows where to reach it | A phone that isn't registered doesn't ring |
| Directory number, or extension | The number of a line inside the company | 2145 |
| PSTN | Public switched telephone network: the world's public telephone network, fixed and mobile | A patient's mobile |
| E.164 number | A public number in the international format of ITU-T E.164: country code, then national number | 1 555 0145 |
| +E.164 | The same number with a leading +, which no one can confuse with an internal number | +1 555 0145 |
| DID | Direct inward dialing: a public number that reaches one extension without an operator | +1 555 0145 rings line 2145 |
| Trunk | A connection between two systems that carries many calls, not a connection to one phone | The link to the telephone company |
| On-net, off-net | A call that stays inside the company's system, or that leaves it | 2145 to 2160, or 2145 to a patient |
| Dial plan | All the rules that turn dialed digits into a destination and decide who may call what | 9 before an outside number, 4 digits inside |

A trunk in telephony has nothing to do with an 802.1Q trunk between switches. Also, the number that people dial and the number that the system uses can differ: Cisco's recommended design gives each line its full +E.164 number and adds rules for short dialing (chapter 14).

<!-- section: signaling-media | objectives: 1.1.1 -->
## Signaling and media: two flows for one call

Every call has two parts:

- **Signaling** sets up, changes and ends the call: who calls whom, ringing, answered, finished. The protocol of this course is **SIP** (Session Initiation Protocol, RFC 3261), made of text messages that look like HTTP.
- **Media** is the voice and the picture. It travels in **RTP** (Real-time Transport Protocol, RFC 3550), normally over UDP. RTP adds a sequence number and a timestamp to each packet, so that the receiver can put the sound back in order. It doesn't guarantee delivery. Its companion RTCP reports the quality.

A **codec** turns sound or picture into data and back. Both sides must agree on one (chapter 12). They announce their codecs, addresses and ports in a block of text called SDP, inside the SIP messages.

An internal call on Unified CM:

```text
Phone 2145              Unified CM               Phone 2160
    |---- SIP: call 2160 --->|                       |
    |                        |---- SIP: call ------->|
    |<--- SIP: ringing ------|<--- SIP: ringing -----|
    |<--- SIP: answered -----|<--- SIP: answered ----|
    |<============== RTP: voice, both ways =========>|
    |---- SIP: end --------->|---- SIP: end -------->|
```

Each phone speaks SIP with Unified CM, but the voice goes straight from phone to phone. So a call can ring, be answered and stay silent: signaling worked, but something blocks the path between the two phones.

Some devices stay in the media path on purpose, for example a session border controller. For a call without sound, first ask between which two addresses the RTP travels.

A SIP **dialog** is the relationship between two SIP devices that lasts for the call. An accepted invitation creates it, and a call identifier with two tags names it. In the drawing there are two dialogs, one on each side of Unified CM. Each half is often called a **call leg**.

<!-- section: gateways-borders | objectives: 1.1.1 -->
## Gateways, session border controllers and Expressway

A call that leaves the company crosses a device at the edge.

| Device | Joins | Typical use |
| --- | --- | --- |
| Voice gateway | The IP network and a traditional telephone line: an analog line, or a digital circuit such as ISDN PRI, which has a fixed number of voice channels | A site whose telephone company still delivers a circuit |
| Session border controller (SBC) | Two IP networks that both use SIP | A SIP trunk to the telephone company over IP |
| Cisco Expressway-C and Expressway-E | The internal network and the internet, in pairs through the firewall | Users outside without a VPN, video calls with other companies |

The Cisco SBC is **CUBE**, Cisco Unified Border Element, a function of an IOS XE router. With the right interfaces, the same router is also a voice gateway. CUBE ends the SIP dialog and the media stream on one side and starts new ones on the other side. So it can hide internal addresses, join two SIP variants and encrypt one side only. Chapters 41 to 44 configure the router.

> **Exam trap.** "Connect to the PSTN" isn't enough to choose. A PRI circuit or an analog line needs a voice gateway; a SIP trunk from the provider needs an SBC such as CUBE.

<!-- section: on-premises | objectives: 1.1.1 -->
## The on-premises offering

Cisco publishes **Preferred Architectures** (PA): tested and recommended deployment models for a type of customer. In the on-premises PA for release 15, all the services run on servers that the customer owns and manages.

| Role | Product |
| --- | --- |
| Call control | Cisco Unified Communications Manager (Unified CM), in a cluster of several servers |
| Presence and instant messaging | Unified CM IM and Presence Service |
| Voicemail | Cisco Unity Connection |
| Conferences | Cisco Meeting Server |
| Remote users and other companies | Expressway-C and Expressway-E |
| PSTN | A Cisco router as voice gateway or CUBE |
| Endpoints | Desk phones, video devices and applications, registered to Unified CM with SIP |

The recommended model is **centralized**: one Unified CM cluster in the main site also controls the phones of the remote sites, across the WAN. A small clinic needs no server.

A company adds a second cluster for a very large size, for separate administration of two parts of the organization, or for a distance that makes registration too slow, for example phones in Asia on a cluster in the United States. SIP trunks join the clusters. With four or more, the PA adds a central one, Session Management Edition, that holds the common dial plan and avoids a full mesh of trunks.

On-premises doesn't mean isolated. The PA still accepts cloud services such as **Cloud-Connected UC**, which watches and manages on-premises clusters from the Webex cloud. The calls stay on the customer's servers.

<!-- section: cloud | objectives: 1.1.1 -->
## The cloud offerings: Webex Calling and Dedicated Instance

In a cloud deployment, Cisco runs the call control in its data centers. The administrator works in a web portal, **Control Hub**. There are two offerings.

| | Webex Calling (multi-tenant) | Dedicated Instance |
| --- | --- | --- |
| What it is | A cloud service that many customers share, each with its own configuration | An option of Webex Calling: a private Unified CM system for one customer, in the Cisco cloud |
| Applications | One service, managed in Control Hub | Unified CM, Unity Connection, Expressway; others are optional |
| Servers and virtual machines | Invisible for the customer | Owned and managed by Cisco |
| Dial plan and phones | Configured in Control Hub | Configured by the customer or a partner in Unified CM, as on-premises |
| Fits | A company that accepts the features of the service and wants no servers | A company with integrations, older supported phones or habits that need Unified CM |

Used alone, "Webex Calling" means the multi-tenant service. The two offerings can live together and call each other, but features don't mix. For example, a Webex Calling user can't be a member of a hunt group (a group of lines that ring for one number) on the Dedicated Instance.

Webex Calling uses SIP over TLS for signaling and SRTP, the encrypted form of RTP, for media.

A cloud service still needs a way to the PSTN. On Webex Calling, each site, called a location, uses one of three options:

| PSTN option | Who supplies the lines | Equipment on site |
| --- | --- | --- |
| Cisco PSTN (Cisco Calling Plan) | Cisco | None |
| Cloud Connected PSTN | A provider that Cisco has connected to Webex; the customer has a contract with it | None |
| Premises-based PSTN | The customer's present telephone company | A **Local Gateway**: CUBE, a Cisco voice gateway or another supported SBC |

Dedicated Instance reaches the PSTN through a Local Gateway, at the customer's or the partner's site, or through Cloud Connected PSTN.

> **Exam tip.** "Keep the current provider and its contract" points to premises-based PSTN with a Local Gateway. "No hardware on site" excludes it.

<!-- section: hybrid | objectives: 1.1.1 -->
## Hybrid: a part here, a part there

A hybrid deployment keeps some services on-premises and takes others from the cloud. It can be a step in a migration or a permanent choice. The word covers several situations:

- **Call control in both worlds.** Some users are on Unified CM, others on Webex Calling. A Local Gateway joins the two systems with SIP trunks, and each side needs routing rules for the numbers of the other side.
- **Cloud meetings and messaging, on-premises calling.** The Webex App can use Unified CM for its calls (chapter 22).
- **Webex Hybrid Services.** Software on site links existing systems to Webex, such as the company directory or the calendar (chapter 59).

> **Exam trap.** A Local Gateway for the PSTN doesn't make call control hybrid. The users are still on Webex Calling, and only the telephone lines stay on site. Call control is hybrid when users are registered on both systems.

<!-- section: choosing | objectives: 1.1.1 -->
## Choosing for a requirement

| Requirement in the stem | Best fit | Why |
| --- | --- | --- |
| Calls and data must stay on the company's own servers | On-premises | All services run on the customer's servers |
| No servers to maintain, many small sites with good internet | Webex Calling | Cisco runs the service; a site needs phones and a connection |
| Leave the data center, but keep Unified CM and its integrations | Dedicated Instance | Same applications, hosted by Cisco |
| Move site by site, with calls between moved and unmoved users | Hybrid with a Local Gateway | Both systems work together during the migration |
| Keep Unified CM, but watch it from the cloud | On-premises with Cloud-Connected UC | Only the monitoring and management data goes to the cloud |

The clinic group has no server team, no special integration, and a contract with its telephone company for three more years. Webex Calling with a Local Gateway fits. If a stem added "the nurse call system depends on Unified CM", the answer would become Dedicated Instance, or an on-premises cluster if the servers must stay in the hospital.

<!-- section: key-points -->
## Key points

- Call control registers endpoints and routes calls; a trunk joins two systems and carries many calls.
- The PSTN is the public telephone network; E.164 is its number format; a DID number reaches one extension directly.
- Signaling (SIP) and media (RTP) are two flows and can take two paths: a call can ring and be silent.
- A voice gateway joins IP to telephone lines; an SBC such as CUBE joins two SIP networks; Expressway lets the internet in safely.
- On-premises: the customer runs Unified CM, Unity Connection and the edge. Cloud: Cisco runs the call control.
- Webex Calling is a shared service in Control Hub; Dedicated Instance is a private Unified CM in the Cisco cloud.
- Webex Calling reaches the PSTN through Cisco PSTN, Cloud Connected PSTN or a Local Gateway, one choice per location.
