"The phone rings, they answer, but we don't hear each other." The signaling did its work; the media did not. Sound and picture travel in their own RTP packets, on their own path, and three families of faults touch them: sound in **one direction** only, **choppy** sound, and a **damaged picture**. This chapter gives a method for each, first on premises with Cisco Unified Communications Manager (Unified CM) and CUBE, then in Control Hub. Chapter 24 explains the SDP, and chapter 62 the QoS markings.

<!-- section: method | objectives: 6.1.1, 6.1.2, 6.1.3 -->
## Two paths, and four questions

If the phone rings and answers, the signaling works. It passes through the servers. The media often goes **directly between the two endpoints**, through routers and firewalls that the signaling never meets. A ping from Unified CM to the phone proves nothing about the media.

Before any capture, ask four questions:

1. **Which direction?** Who hears what?
2. **Always, or sometimes?** A silence from the first second is a path or address fault. A sound that comes and goes is a quality fault.
3. **Which calls?** Internal, to the PSTN, between two sites, on Wi-Fi: the common point shows the zone.
4. **One person or everybody?** One person: start with the handset, the headset and the cable. A whole site: start with the network.

| The user says | Family | Usual cause |
| --- | --- | --- |
| "They hear me, I don't hear them" | One-way audio | Routing, firewall, NAT, wrong address in the SDP |
| "Nobody hears anything" | No audio | The same, on both directions, or both sides wait |
| "Words are missing", "robot voice" | Choppy audio | Loss, jitter |
| "We talk at the same time" | Delay | Long path, VPN |
| "The picture freezes" | Video artifact | Loss, bandwidth |

<!-- section: read-statistics | objectives: 6.1.1, 6.1.2 -->
## What the phone already knows

A Cisco IP phone shows the statistics of the call in progress. You need them **from both sides**.

| Statistic | Meaning |
| --- | --- |
| Sender packets | What this phone sent |
| Receiver packets | What arrived |
| **Receiver lost packets** | Never arrived. The gaps in the RTP **sequence numbers** show them |
| **Receiver discarded** | Arrived, but thrown away by the phone, for example too late |
| Avg jitter, Max jitter | How irregular the arrival is |
| **Conceal ratio** | Share of the sound that the phone invented to fill holes |
| **Severely conceal seconds** | Seconds with more than 5 % of concealed sound |
| DSCP | The marking of the packets, sent and received |

If the conceal ratio rises, the network loses or delays packets. If it stays near 0 and the sound is bad, look at the audio itself: headset, levels, echo.

After the call, Unified CM can keep these values in a **CMR** (call management record), one for each phone. This is disabled by default: enable the service parameter **Call Diagnostics Enabled**.

With 20 ms of voice in each packet, a phone sends **50 packets per second** (chapter 12). This gives a quick check:

```text
Phone A   Sender packets  1500    Receiver packets     0
Phone B   Sender packets  1500    Receiver packets  1500
1500 packets / 50 per second = 30 seconds of speech
```

Phone A sent, and B received everything: the direction A to B is good. B sent 1500 packets as well, but none reached A. The fault is **on the path from B to A**, and not in phone B.

> **Exam trap.** The person who hears nothing isn't always near the fault. Follow the packets **in the direction that fails**, from the sender to the receiver. The fault is after the last point where you still see them.

<!-- section: one-way-audio | objectives: 6.1.1 -->
## One-way audio: the causes

| Cause | How it shows | Correction |
| --- | --- | --- |
| **No return route** | One subnet reaches the other, not the reverse | Add the route |
| **Firewall or access list** | SIP allowed, UDP ports of the media blocked in one direction | Allow the RTP port range |
| **NAT** | A private address in the `c=` line of the SDP | Correct the address on the border element |
| **Wrong interface on CUBE** | The `c=` line shows an address of the other side | `bind media` on the right dial peer or tenant |
| **Bound interface changed** during calls | They become one-way when it is shut down or its address changes | Change it when no call is in progress |
| **Direction in the SDP** | `sendonly`, `recvonly` or `inactive`, often after a hold | See chapters 24 and 25 |

In order:

1. Read the statistics on both phones, and choose the failing direction.
2. Read the SDP: which address and port did **the person who hears nothing** announce? The other side sends there.
3. Check that this address is reachable **from the sender's network**, with a ping or a traceroute sourced from the voice VLAN.
4. Capture at each point of the path, and stop where the packets disappear.

On CUBE, `show voip rtp connections` lists the media ports of each call. `show call active voice brief` gives the counters per leg, as packets and bytes. On IOS XE, they may need `media bulk-stats` under `voice service voip`. Simplified extract:

```text
Leg to Unified CM   tx:0/0          rx:1502/240320
Leg to provider     tx:1502/240320  rx:0/0
```

The phone's packets enter and leave toward the provider. Nothing comes back **from the provider**. Next, look at the address that CUBE announced to the provider, then at the firewall outside.

> **Exam trap.** `show voip rtp connections` lists a connection, so the ports are allocated. Only the counters prove that packets flow, and `tx` proves only that CUBE sent them. If a route is missing, they can follow the default route and be lost while `tx` rises.

**Wrong source.** In a call with sound in both directions, IOS XE drops the RTP that comes from an address or a port that the signaling didn't negotiate. This check can't be turned off; for SIP, `nat force-on` makes an exception. A capture outside CUBE then shows packets that CUBE doesn't relay. Compare their source with the SDP of the sender.

**When both sides wait.** A call arrives from the provider and is forwarded back to the PSTN through the same provider. Nobody hears anything, although normal calls work. Some providers send no media before they receive some. On a normal call, the phone speaks first. Here, no phone is left in the media path, and each side waits for the other. Cisco's answer is a **software MTP** on the trunk: Unified CM's MTP can send dummy packets that start the flow (MTP: chapter 44). A hardware MTP can't, and the call must use G.711 from end to end.

<!-- section: choppy-audio | objectives: 6.1.2 -->
## Choppy audio: loss, jitter, delay

| | Loss | Jitter | Delay |
| --- | --- | --- | --- |
| What it is | Packets that never arrive | Variation of the travel time | Travel time, one way |
| What people hear | Missing syllables, metallic voice | The same, when packets arrive too late | A conversation out of step, no missing word |
| Usual cause | Full queue, errors on a link, bad Wi-Fi | Queues that fill and empty | Distance, VPN, detour |
| Target | 1 % at most | Less than 30 ms | Less than 150 ms suits most uses |

Loss and jitter targets: a Cisco troubleshooting note. Delay: ITU-T Recommendation G.114, which also sets 400 ms as the planning limit. The delay is a sum: codec, filling of the packet, links, queues and jitter buffer.

**The jitter buffer** changes the problem. The receiver keeps some milliseconds of sound in reserve and plays it at a regular rate. Small variations disappear, but the reserve adds delay. A packet that arrives after its turn is **thrown away**. For the listener, strong jitter becomes loss.

**Concealment** fills a small hole with sound calculated from the previous packets. One lost packet is hardly heard; several in a row are.

**Concrete case.** Phone B, after two minutes:

```text
Expected: 120 s x 50          6000 packets
Receiver packets              5940
Receiver lost packets           60   (60 / 6000 = 1 %)
Receiver discarded             240   (240 / 5940 = 4 %)
Max jitter                   96 ms
```

The network lost only 1 %, but the phone threw away four times more. With such a jitter, they came too late: look for a queue where voice waits behind data, not for a bad cable.

> **Exam trap.** A larger jitter buffer exchanges loss for delay. And delay alone doesn't make the sound choppy.

<!-- section: find-choppy | objectives: 6.1.2 -->
## Finding where the sound breaks

Compare the stream at the **entry** and at the **exit** of each device. Good at the entry, bad at the exit: this device is guilty. Already bad at the entry: go toward the sender.

On a Catalyst switch, a SPAN session copies the traffic of the phone's port to a computer that captures:

```text
SW1(config)# monitor session 1 source interface Gig1/0/1 both
SW1(config)# monitor session 1 destination interface Gig1/0/6 encapsulation replicate
```

Then look at the interfaces of the path:

| Observation | Probable cause |
| --- | --- |
| Input errors that increase | Cable, optics, or a duplex mismatch |
| Output drops, only at busy hours | Congestion: voice isn't in the priority queue, or its limit is too low |
| Drops in the **priority** queue | Too much traffic marked EF: too many calls, or data marked as voice |
| Audio arrives with DSCP 0 | The marking was lost on the way (chapter 62) |
| Bad only on Wi-Fi | Weak signal, interference, roaming |
| Bad on one computer only | CPU load, headset, VPN |

A counter is useful only if it **moves**: note it, make a call, read it again. On CUBE, loss and jitter stay at 0 without `media statistics` under `voice service voip`: this 0 proves nothing.

Chapter 63 shows how to configure and read the priority queue.

<!-- section: video-artifacts | objectives: 6.1.3 -->
## Video artifacts

Video is compressed much more than sound. An encoder sends two main types of frames:

- The **I-frame** contains the whole picture. It is large.
- The **P-frame** contains only what changed. It is small, and useless without the picture to which it refers.

This explains what people see:

| What people see | Probable cause |
| --- | --- |
| Stripes or blocks where something moves | **Low** loss: some P-frames are missing |
| **Frozen** picture, which moves again suddenly | **High** loss: an I-frame is missing, and the decoder waits for the next one |
| Blurred picture, low resolution, but fluid | Not enough **bandwidth**: the sender reduced its bit rate |
| Lips and voice out of step | Different **delay** for audio and video |
| Grainy picture, for all participants and also in self-view | **Camera** or lighting, not the network |

Even 1 % of loss can be seen in a picture if nothing corrects it. The endpoints defend themselves:

| Mechanism | How it helps | Price |
| --- | --- | --- |
| Bit rate adaptation | The receiver reports the loss in RTCP (the control reports of RTP), and the sender lowers its bit rate | Less detail |
| Repair P-frame | A small frame resumes from an old picture known by both sides, instead of a new I-frame | Must be supported by both |
| **FEC** (forward error correction) | Redundant data rebuilds the lost packets | More bandwidth, no waiting |
| **Retransmission** | The lost packet is sent again | More delay: fits shared screens with few frames per second |

> **Exam trap.** A blurred picture isn't proof of loss. The endpoint may have adapted correctly to a narrow link. Compare: a **damaged** picture suggests lost packets, a **soft but clean** picture suggests bandwidth. A low resolution is also normal for a small picture, in a grid or beside shared content.

Perfect sound and a bad picture during congestion: the QoS design works as intended (chapter 14). If the picture never appears, it isn't an artifact: read the `m=video` line (chapter 24).

<!-- section: cloud | objectives: 6.1.1, 6.1.2, 6.1.3 -->
## In the cloud: Control Hub

You can't capture inside the Webex network. The **Troubleshooting** page of Control Hub gives the loss, the jitter and the latency of a call, hop by hop: from the user to the cloud, and from the cloud to the other side.

- **Webex Calling.** If no media passed, the page says which side sent nothing. "Webex isn't receiving media from the Local Gateway" sends you to your own gateway.
- **Meetings.** Loss in the **sending** direction of one participant is heard by **everybody**. Loss in the **receiving** direction of one participant bothers only that person. The **end-to-end** loss is measured after concealment, so a good value can hide a bad connection: read the two directions too.
- **Transport.** Media should use **UDP**. If the page shows **TCP**, a firewall probably blocks the UDP ports. The meeting works, but the delay increases. **Webex Calling has no such fallback**: its media never uses TCP, so with UDP blocked, the calls have no sound.
- **Several users of one site** at the same time: site network or internet access. One user on Wi-Fi: that user's connection.

> **Exam tip.** The latency of Control Hub for a Webex Calling hop is a **round trip**. The 150 ms of G.114 is **one way**. Don't compare them directly.

<!-- section: key-points -->
## Key points

- Signaling and media have different paths. Read the statistics from both sides, then follow the failing direction from its sender.
- One-way audio: route, firewall, NAT, `c=` address, `bind`, direction in the SDP.
- 50 packets per second with 20 ms. Lost: never arrived. Discarded: arrived too late.
- Jitter becomes loss when it exceeds the buffer. Delay disturbs the conversation, not the words.
- Good entry and bad exit: the fault is in that device.
- Missing P-frames: stripes and blocks. Missing I-frame: frozen picture. Low bandwidth: blurred picture.
- Webex meeting on TCP, or Webex Calling without sound: check the UDP ports of the firewall.
