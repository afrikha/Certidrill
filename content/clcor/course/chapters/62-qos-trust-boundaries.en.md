A voice packet that waits behind a file copy arrives too late to be heard. Quality of Service (QoS) lets the network recognize it and send it first. This only works if two conditions are met: each packet carries the right **marking**, and the network knows **whose markings to believe**. This chapter covers both, on wired and wireless networks. Chapter 14 gave the design, chapter 63 configures the queues, and chapter 61 studies the symptoms.

<!-- section: needs | objectives: 6.2.1 -->
## Signaling and media don't need the same thing

| | Audio | Interactive video | Signaling |
| --- | --- | --- | --- |
| Examples | RTP of a phone call | RTP of a room system | SIP between a phone and its call control |
| Packets | Small, regular, 50 per second with 20 ms | Large, in bursts | Few, irregular |
| Loss | Heard quickly | Seen quickly, but the bit rate can adapt | SIP sends the message again, or TCP does |
| Jitter | Very sensitive | Sensitive | Not important |
| What the user notices | Missing words | Blocks, frozen picture | Slow dial tone, slow answer, call that fails |
| Treatment | Strict priority, with a limit | Guaranteed bandwidth | A small guaranteed bandwidth |

Early drop, which discards some packets before a queue is full, suits video, whose sender slows down. RFC 4594 advises against it for audio and signaling.

Signaling uses very little bandwidth, so it is easily forgotten. If it stays in the default class of a full link, calls **in progress** remain perfect, but new calls take seconds to start.

> **Exam trap.** "Users wait several seconds after dialing, but the voice is good." The audio class works. Look at the marking and the queue of the **signaling**, not at those of the voice.

QoS doesn't create bandwidth. It decides who waits and who is dropped when a link is full.

<!-- section: markings | objectives: 6.2.1 -->
## Markings at layer 3 and layer 2

The marking of a packet can be in three places:

| Marking | Where | Values | Lives |
| --- | --- | --- | --- |
| **DSCP** | IP header | 0 to 63 | From end to end, if nobody changes it |
| **CoS** | 802.1Q tag of an Ethernet frame | 0 to 7 | On a **trunk** or in the voice VLAN; disappears with the tag |
| **UP** (user priority) | Wi-Fi frame | 0 to 7 | Between the client and the access point |

DSCP is the reference: it crosses routers, while CoS and UP live on one link only.

| Traffic | DSCP | Name |
| --- | --- | --- |
| Audio, including the audio of a video call | 46 | EF |
| Video from desk and room systems | 34 | AF41 |
| Opportunistic video | 36 | AF42 |
| Signaling | 24 | CS3 |
| Everything else | 0 | Best effort |

**CS3 or CS5 for signaling?** RFC 4594, a general guide of the IETF, recommends CS5 (40) for signaling. Cisco's collaboration products and Auto QoS use **CS3 (24)**. What matters is one value in the whole company: if the phones mark CS3 and the WAN router looks for CS5, signaling falls into the default class.

**Who writes the marking?**

- **On premises**, Unified CM tells its phones which DSCP to use for audio, video and signaling, with clusterwide service parameters. A SIP profile can hold other values for some devices, and these replace the clusterwide ones. It can also give audio and video separate UDP ports, so that a switch can tell them apart.
- **Webex Calling and the Webex App** mark audio EF and video AF41. Webex devices mark their signaling CS3, but the Webex App leaves its signaling at 0. If you want a treatment for it, the network must recognize it, by the TCP destination port 8934 for Webex Calling, and mark it.
- **Windows** is a special case: an application without administrator rights often can't mark its packets, and they leave with DSCP 0. The network classifies them by **UDP port**. For the Webex App on Windows, this requires separate source ports for audio and video, which aren't always active. For Webex Calling, Cisco's account team enables them for the organization. For meetings, an administrator enables them on each computer.

> **Exam trap.** The audio of a video call isn't marked like the picture. It is EF, like any audio, and the picture is AF41 or AF42.

<!-- section: trust-boundary | objectives: 6.3.1 -->
## The trust boundary

Any computer can write EF in its packets. If the network believes everybody, a file copy marked EF enters the priority queue and damages all calls. The **trust boundary** is the point where the network stops believing the received marking and decides by itself. To **trust** means to accept the marking as it is.

Cisco's advice: put it **as close as possible to the source**, on the access switch. The core and the WAN routers then only read the DSCP and don't have to classify again.

| Device on the port | Trust? | What the access switch does |
| --- | --- | --- |
| Cisco IP phone | Yes, if it is **recognized**, or marked by the switch | Keeps the phone's markings, polices the amount |
| Computer behind the phone | No | Reclassifies or resets to 0 |
| Computer with a soft client | No | Recognizes the media by port or application, marks and polices |
| Room system managed by IT | Yes, or marked by the switch | Keeps, or writes again |
| Printer, guest, unknown device | No | DSCP 0 |
| Uplink to another switch of the company | Yes | Keeps: the work is already done. A policy made for computers would erase the markings here |
| Internet access | No | Marks again at the entry |

> **Exam trap.** The boundary isn't always at the phone or always at the switch. A **recognized** phone extends it to itself. The computer plugged into this phone should stay outside, but the phone rewrites only the **CoS** of the computer's frames, not the DSCP. The port trusts this DSCP: only an input policy on the switch can correct it.

For this reason, Cisco's Preferred Architecture doesn't use conditional trust for phones. One policy with access lists, the same on all access ports, recognizes the media by UDP port and DSCP and marks it again. The commands of conditional trust also differ between switch platforms. The architecture trusts gateways, CUBE and application servers.

If the access layer can't mark, the next device does it: an input policy on the **LAN** interface of the WAN router.

The internet has no QoS: markings may be erased or ignored there. For traffic that arrives from the internet, for example through Expressway, classify and mark again at the entry.

<!-- section: catalyst | objectives: 6.3.1 -->
## On a Catalyst access switch

On a Catalyst 9000, the starting point surprises many people: a port **trusts by default**. The DSCP that arrives is kept, unless a policy says otherwise. "Nothing is configured" therefore means "everybody is believed".

**Conditional trust** corrects this for a port with a phone:

```text
interface GigabitEthernet1/0/10
 switchport mode access
 switchport access vlan 10
 switchport voice vlan 20
 trust device cisco-phone
```

The switch learns through **CDP**, Cisco's discovery protocol, that a Cisco phone is connected. If the phone is there, its markings are accepted. If somebody unplugs the phone and connects a computer, the trust ends. By default, the phone also writes CoS 0 in the tagged frames of the computer behind it (`switchport priority extend` changes this), but it doesn't touch their DSCP. Two other consequences:

- If CDP is disabled on the port, the phone is never recognized, and its calls lose their marking.
- A phone of another manufacturer isn't recognized as a Cisco phone. Classify its traffic by VLAN, address or port.

**Auto QoS** writes the whole configuration from one command. Choose the one that describes the port:

| Command on the interface | Use |
| --- | --- |
| `auto qos voip cisco-phone` | A Cisco phone, voice only: conditional trust, then policing |
| `auto qos voip cisco-softphone` | A computer with a soft client: marks and polices |
| `auto qos voip trust` | An uplink or a port whose markings are already right |
| `auto qos classify police` | An untrusted computer: classify, mark and limit |

The policy generated for the phone port polices voice to 128 kbps and signaling to 32 kbps. More than one phone's worth of EF can't enter. The audio of a video call would fit, but the video wouldn't keep its marking: this command isn't for video phones.

**Classifying and marking by hand** follows the same idea. The policy is applied **at the input** of the port:

```text
ip access-list extended SOFT-AUDIO
 permit udp any range 8500 8599 any
ip access-list extended SOFT-VIDEO
 permit udp any range 8600 8699 any
!
class-map match-any AUDIO-IN
 match access-group name SOFT-AUDIO
class-map match-any VIDEO-IN
 match access-group name SOFT-VIDEO
!
policy-map ACCESS-IN
 class AUDIO-IN
  set dscp ef
 class VIDEO-IN
  set dscp af42
 class class-default
  set dscp default
!
interface GigabitEthernet1/0/11
 service-policy input ACCESS-IN
```

The ports are those of the Webex App when audio and video have separate ranges. Three points to read:

- The **first** class that matches wins: put the precise classes first.
- `class-default` with `set dscp default` removes any marking that the computer invented.
- The switch **marks** here. It doesn't give any priority yet: queues work at the output (chapter 63).

> **Exam trap.** Marking isn't priority. A packet marked EF on a link without a priority queue waits like the others.

<!-- section: wireless | objectives: 6.2.1, 6.3.1 -->
## On a wireless network

On Wi-Fi, all devices share the air, and nobody sends at the same time. **WMM** (Wi-Fi Multimedia) gives four access categories. The higher the category, the shorter the average wait before sending. It is a better chance, not a reservation.

RFC 8325 gives the correspondence between DSCP and UP:

| Traffic | DSCP | UP | Category |
| --- | --- | --- | --- |
| Audio | EF (46) | 6 | Voice |
| Video | AF41, AF42 | 4 | Video |
| Signaling | CS3 (24) | 4 | Video |
| Other | 0 | 0 | Best effort |

**The classic fault.** Many devices build the UP from the first three bits of the DSCP. For EF, `101110` begins with `101`, thus UP 5: the **video** category. The voice is correctly marked in DSCP and loses its place in the air. The correct mapping gives UP 6. In the same way, CS3 becomes UP 3, best effort: the signaling also loses its place.

**The two directions are different:**

- **Downstream** (to the client), the access point chooses the category from the DSCP that arrives from the network. If the wired side erased the marking, Wi-Fi sends voice as best effort.
- **Upstream** (from the client), the operating system chooses. The access point can only decide what to do with the packet **after** it has crossed the air.

The wireless edge is also a trust boundary. The network can keep the DSCP of the client's packet, or derive one from the UP, which loses precision: UP 4 doesn't say whether it was AF41, AF42 or CS3. Many access points multiply the UP by 8, so voice leaves with 48 instead of 46. On a network with unknown clients, recognize the application, then mark.

On the cable, the switch should trust the **DSCP** toward the controller and the access points, not the CoS: a frame in the native VLAN has no tag, therefore no CoS.

**Admission control** on the radio protects voice from voice: when a cell has no bandwidth left, a new call is refused. A small reserve can be kept for the phones that arrive from another cell (roaming).

> **Exam tip.** Voice good on cable and bad on Wi-Fi, in one direction only? Toward the client: DSCP received by the access point. From the client: marking by the device itself.

<!-- section: verify | objectives: 6.2.1, 6.3.1 -->
## Following a marking along the path

**Concrete case.** The Lille office of a transport company complains about the voice at busy hours. A capture at four points gives the DSCP of the same call:

```text
1  Phone port, input            46
2  Access switch, uplink         0
3  WAN router, input             0
4  WAN router, default queue     0   drops increase
```

The WAN router does its work: it receives 0, so it uses the default queue. The marking disappears **inside the access switch**. The port has an old policy with only `class-default` and `set dscp default`. Correct this port, not the WAN.

| Symptom | Look at | Probable cause |
| --- | --- | --- |
| Voice at 0 after the access switch | Input policy, conditional trust, CDP | Phone not recognized, or marking reset |
| Too much EF on the WAN | Ports of the computers | Trust given to a computer |
| Soft client always at 0 | Computer, input policy | The system doesn't mark, no classification by port |
| Slow calls, good voice | Signaling class | CS3 not matched |
| Marking right in the company, lost after the provider | WAN contract | The provider resets or uses other classes |

<!-- section: key-points -->
## Key points

- Audio EF (46), video AF41 or AF42, signaling CS3 (24) at Cisco; RFC 4594 says CS5 for signaling.
- DSCP goes from end to end; CoS and UP live on one link.
- Trust boundary: as close as possible to the source. Phone yes when recognized by CDP, computer no: its DSCP needs an input policy, because the phone rewrites only the CoS.
- A Catalyst 9000 port keeps the received DSCP until a policy says otherwise.
- Classify and mark at the input, queue at the output.
- Wi-Fi: EF must become UP 6; UP 5 is the video category.
- Look for the first point where the DSCP changes: the fault is there.
