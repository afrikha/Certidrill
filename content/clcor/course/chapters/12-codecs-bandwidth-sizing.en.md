A company opens a branch with 60 users. Three questions arrive before the first phone: which codec will the calls use, how much of the WAN link will they take, and how many lines and servers does the whole system need? The codec fixes the size of one call, the call size fixes the link, and the traffic in the busiest hour fixes the rest. The exam gives the figures: you have to do the calculation correctly.

<!-- section: audio-codecs | objectives: 1.1.4 -->
## Audio codecs: what separates them

A **codec** (coder-decoder) turns sound into data and back. Four features separate the audio codecs:

- the **audio band**: narrowband, the classic telephone sound, or wideband, which keeps more high frequencies, so that voices sound more natural;
- the **bit rate**, before the packet headers;
- the behavior when packets are lost;
- **who supports it**: a call needs a codec that both sides know.

| Codec | Sound | Bit rate | Remember |
| --- | --- | --- | --- |
| G.711 | Narrowband | 64 kbps | The universal codec, the usual choice for the PSTN; two variants, mu-law and A-law |
| G.722 | Wideband (7 kHz) | 64 kbps here | Better sound than G.711 for the same bandwidth |
| G.729 | Narrowband | 8 kbps | Saves bandwidth at the price of compression |
| iLBC | Narrowband | 13.33 or 15.2 kbps | Designed for networks that lose packets |
| Opus | From narrowband to fullband | Variable, 6 to 510 kbps | Adapts, and resists loss |

With **in-band forward error correction** (FEC), Opus encodes the important parts of the speech a second time at a lower bit rate and places this copy in a later packet. If one packet is lost, the receiver can use the copy. With **discontinuous transmission** (DTX), it sends far fewer packets during silence. Packet loss concealment is different: the receiver fills the hole by itself, without extra data.

In the cloud, Webex Calling uses Opus where it can, for example between two Webex Apps. Calls to the PSTN normally use G.711, because most telephone companies don't support Opus. G.729 alone isn't enough for Webex Calling: the offer must also contain G.711.

> **Exam trap.** G.711 and G.722 need the same bandwidth. G.722 improves the sound only. To save bandwidth, change to a codec with a lower bit rate.

If two sides have no codec in common, a **transcoder** must sit between them and convert (chapter 44).

<!-- section: video-codecs | objectives: 1.1.4 -->
## Video codecs

| | H.264 (AVC) | H.265 (HEVC) |
| --- | --- | --- |
| Age and support | Older; the video codec of the Webex App | Newer, both sides must support it |
| Efficiency | Reference | Better coding efficiency: less bandwidth for a similar picture |

Voice sends small packets of about the same size. Video sends much more, in bursts, because a moving scene changes more than a still one: its bit rate is an average. Cisco's figures for the Webex App are about 1.5 Mbps for a 720p call and 700 kbps for 360p.

Video endpoints also adapt: in congestion, they lower the bit rate, and therefore the resolution, then raise it again. The on-premises Preferred Architecture builds on this behavior: audio is always protected first, and a class of video uses the bandwidth that is free (chapter 62).

<!-- section: regions | objectives: 1.1.4, 1.1.3 -->
## Regions: how Unified CM limits one call

On Unified CM, a **region** is a group of devices. The administrator sets, inside a region and between two regions, the maximum audio bit rate, the maximum bit rate of a video call and a list of codecs in order of preference. A device receives its region through its **device pool**, a set of common settings.

Unified CM chooses in this order:

1. It keeps the codecs that both devices support.
2. It removes those above the maximum audio bit rate between the two regions.
3. It takes the first one that remains in the preference list.

| Call | Maximum audio bit rate | Common codecs, in order | Result |
| --- | --- | --- | --- |
| Head office to head office | 64 kbps | G.722, G.711, G.729 | G.722 |
| Head office to branch | 8 kbps | G.722, G.711, G.729 | G.729 |
| Head office to a device with G.711 only, in the branch region | 8 kbps | G.711 | None left: the call needs a transcoder |

> **Exam trap.** The preference list doesn't beat the maximum bit rate.

<!-- section: call-bandwidth | objectives: 1.1.3 -->
## The bandwidth of one call

The bit rate of the codec is only the voice, called the payload. Each packet also carries headers.

```text
Packet size (bytes)    = payload + 40 (IP 20 + UDP 8 + RTP 12) + Layer 2 header
Packets per second     = 1000 / packet interval in ms
Bandwidth (kbps)       = packet size x 8 x packets per second / 1000

G.711, 20 ms:  payload = 64000 x 0.020 / 8 = 160 bytes, 50 packets per second
Layer 3:       (160 + 40) x 8 x 50 / 1000      = 80.0 kbps
Ethernet:      (160 + 40 + 18) x 8 x 50 / 1000 = 87.2 kbps
```

| Codec and interval | Payload | Packets per second | Layer 3 | With Ethernet (18 bytes) |
| --- | --- | --- | --- | --- |
| G.711 or G.722, 20 ms | 160 bytes | 50 | 80 kbps | 87.2 kbps |
| G.729, 20 ms | 20 bytes | 50 | 24 kbps | 31.2 kbps |
| G.729, 40 ms | 40 bytes | 25 | 16 kbps | 19.6 kbps |

Four details change the result:

- **Packet interval.** Longer packets mean fewer headers, so less bandwidth. But they add delay, and each lost packet takes more speech with it.
- **Direction.** The figure is for one direction. A call uses it once each way. On a full-duplex link, compare it with the speed of one direction.
- **Encryption.** SRTP can add an authentication tag to each packet. With the common suite AES_CM_128_HMAC_SHA1_80 the tag has 10 bytes: 4 kbps more at 50 packets per second.
- **Silence.** Voice activity detection stops sending during silence, but Cisco tells designers not to count on it: for example, music on hold cancels the gain.

> **Exam tip.** Read which layer the question wants. "At Layer 3" or "without Layer 2 overhead" gives 80 and 24 kbps. If a Layer 2 header is given in bytes, add it to every packet before you multiply.

<!-- section: link-admission | objectives: 1.1.3 -->
## The bandwidth of a link, and the calls that it accepts

The branch must carry 25 calls at the same time over an Ethernet WAN with an 18-byte header, without encryption:

```text
G.711:  25 x 87.2 = 2180 kbps in each direction
G.729:  25 x 31.2 =  780 kbps in each direction
```

If the company chooses G.711 with only 1 Mbps for voice, the link holds 1000 / 87.2 = 11 calls. The twelfth damages the eleven others too. So the calls must be counted: this is **call admission control** (CAC). Unified CM does it with **locations**. A location represents a LAN, and a link between two locations has a bandwidth for audio, one for desktop video and one for immersive video. For each new call, Unified CM subtracts the bandwidth on every link of the path. If one of them doesn't have enough, the call is refused with a busy signal. If several paths exist, Unified CM uses the one with the lowest total **weight**, a value set on each link.

This count uses Layer 3 values, 80 kbps for G.711: an audio link of 160 kbps accepts two calls. The priority queue of the router also carries the Layer 2 header: the 25 calls take 2,000 kbps for Unified CM, but 2,180 kbps on Ethernet.

| Object | Question that it answers | Effect |
| --- | --- | --- |
| Region | How large may this call be? | Chooses the codec or the video bit rate |
| Location | Is there still room for this call? | Accepts or refuses the call |

Two defaults to know. Bandwidth inside a location is unlimited. The audio part of a video call is subtracted from the video bandwidth, unless a service parameter moves it to the audio pool.

> **Exam trap.** CAC counts, it doesn't reserve or mark anything on the routers. Without QoS on the WAN, an accepted call can still be bad (chapter 63).

For **Webex Calling**, compute the internet access of the site. If both phones of a call are in the site and the media goes through the cloud, the call crosses the access twice. Example with 80 kbps per leg: 10 such calls need 2 x 10 x 80 = 1600 kbps in each direction. If the two devices find a direct path, their voice stays inside the site.

<!-- section: traffic-lines | objectives: 1.1.2 -->
## Sizing the lines: busy hour and erlangs

How many calls happen at the same time? Start from the **busy hour**, the hour with the most traffic of the day.

- **BHCA** (busy hour call attempts): the number of calls tried during that hour.
- **Average hold time**: the average duration of a call.
- **Erlang**: the unit of traffic. One erlang is one line busy for a full hour, or on average one call in progress.

```text
Erlangs = calls in the busy hour x average minutes / 60
Branch:   300 external calls x 3 minutes / 60 = 15 erlangs
```

Fifteen erlangs need more than fifteen lines: calls arrive at random, and at some moments there are more than the average. The **Erlang B** model gives the lines needed for an accepted **blocking probability**, the share of calls that find every line busy.

| Traffic | 1 % blocked | 2 % blocked | 5 % blocked |
| --- | --- | --- | --- |
| 10 erlangs | 18 lines | 17 lines | 15 lines |
| 15 erlangs | 24 lines | 23 lines | 20 lines |
| 20 erlangs | 30 lines | 28 lines | 26 lines |

With 1 % accepted, the branch needs 24 lines, so 24 simultaneous calls on the SIP trunk. A lower blocking rate needs more lines. If callers wait in a queue for an agent, as in a contact center, use **Erlang C** instead.

> **Exam trap.** One internal call between two users counts twice as user BHCA, once for each user, but only once as system BHCA.

<!-- section: sizing-servers | objectives: 1.1.2 -->
## Sizing the servers

Registered devices and the dial plan use memory even when nobody calls. Call attempts use processor time. Calls in progress use memory. Shared lines, transfers, encryption and applications that control phones add to it. Cisco's method is therefore the same for each product:

1. Count devices, not only people. A user with a desk phone and the Webex App has two.
2. Estimate BHCA and hold time per user, with growth.
3. Choose the size of the virtual machine from Cisco's templates, then the number of nodes that can carry the load.
4. Add the nodes for redundancy after that.
5. Check with the current sizing guide or Cisco's sizing tool.

A worked case. A stem gives these rules: up to 5,000 devices need one pair of call processing nodes, up to 10,000 need two pairs, and every cluster also has one publisher and two TFTP servers (chapter 13 explains these roles). The company has 4,000 users with two devices each.

```text
Devices:  4000 x 2 = 8000  ->  two pairs of call processing nodes
Nodes:    1 publisher + 2 TFTP + (2 x 2) = 7
```

Counting only the 4,000 users gives five nodes, and the wrong answer.

The edge follows the same logic. Suppose that one Expressway node carries 150 video calls and that the company wants to survive the loss of one node. A cluster of three nodes must be planned for 300 calls, not 450.

<!-- section: key-points -->
## Key points

- G.711 and G.722 use 64 kbps, G.729 uses 8 kbps, Opus varies; G.722 improves the sound, not the bandwidth.
- Unified CM removes the codecs above the regional maximum first, then follows the preference list.
- G.711 at 20 ms costs 80 kbps at Layer 3 and 87.2 kbps on Ethernet, G.729 costs 24 and 31.2 kbps, in each direction.
- Regions limit one call, locations limit the total and refuse a call when there is no room.
- Erlangs = calls x minutes / 60; Erlang B gives the lines for a blocking rate, Erlang C is for queues.
- Size a cluster on devices and busy hour traffic, then add redundancy.
